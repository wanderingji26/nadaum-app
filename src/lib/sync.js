import { supabase } from './supabase.js'
import { VALUES } from '../data/values.js'

// 서버(Supabase)와 기기 사본(localStorage)을 맞추는 곳.
// - 저장할 때: storage.js가 enqueue()로 '올릴 목록'에 적고 바로 flush()로 올린다
// - 인터넷이 끊겨 못 올린 건 목록에 남아 있다가 다음에 다시 올린다
// - 앱을 열 때: pull()로 서버 기록을 받아 기기 사본에 합친다 (같은 기록이면 나중에 고친 쪽)
const LOCAL_KEY = 'nadaum'
const OUTBOX_KEY = 'nadaum-outbox'
const SYNCED_KEY = 'nadaum-synced-user' // 이 기기에서 처음 맞추기를 끝낸 사용자 id

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback
  } catch {
    return fallback
  }
}
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
const EMPTY = { values: {}, cog: {}, proust: {}, tools: {}, daily: {} }
const readLocal = () => ({ ...EMPTY, ...read(LOCAL_KEY, {}) })

// ---------- 날짜 바꾸기 ('12/09' ↔ '2026-12-09') ----------
const pad = (n) => String(n).padStart(2, '0')
function shortToIso(short) {
  const m = /^(\d{1,2})\/(\d{1,2})$/.exec(short || '')
  const now = new Date()
  if (!m) return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  // 올해 날짜로 보되, 아직 오지 않은 달이면 작년
  const year = Number(m[1]) > now.getMonth() + 1 ? now.getFullYear() - 1 : now.getFullYear()
  return `${year}-${pad(m[1])}-${pad(m[2])}`
}
const isoToShort = (iso) => (iso ? `${iso.slice(5, 7)}/${iso.slice(8, 10)}` : '')

// 처음 데이터(values.js)에 들어 있는 '지나온 길' 개수 — 서버에는 그 뒤에 더해진 것만 올린다
const seedHistoryCount = (id) => (VALUES.find((v) => v.id === id)?.history || []).length

// ---------- 기기 사본 한 칸 → 서버 한 줄 ----------
const rowFor = {
  values: (id, r) => ({
    table: 'values',
    onConflict: 'user_id,value_id',
    row: { value_id: id, desire: r.score ?? null, practice: r.practice ?? null, reason: r.reason ?? null, counter: r.counter ?? null },
  }),
  cog: (id, r) => ({
    table: 'cognitive',
    onConflict: 'user_id,area_id',
    row: { area_id: id, selected_type: r.selected ?? null, certainty: r.cert ?? null, evidence: r.evidence ?? null, history: r.history || [] },
  }),
  daily: (date, r) => ({
    table: 'daily_checks',
    onConflict: 'user_id,date',
    row: {
      date,
      agency: r.agency ?? null,
      agency_note: r.agencyNote ?? null,
      eudemonia: r.eudemonia ?? null,
      eud_note: r.eudNote ?? null,
      question: r.question ?? null,
      answer: r.daily ?? null,
    },
  }),
  proust: (i, r) => ({
    table: 'tool_answers',
    onConflict: 'user_id,tool_id,question_index',
    row: {
      tool_id: 'proust',
      question_index: Number(i),
      answer: r.answer ?? null,
      follow_up: r.followUp ?? null,
      follow_answer: r.followAnswer ?? null,
      reflection: r.reflection ?? null,
      detail: { date: r.date ?? null, clues: r.clues || [] },
    },
  }),
  tools: (id, r) => ({
    table: 'tool_answers',
    onConflict: 'user_id,tool_id,question_index',
    row: { tool_id: id, question_index: 0, detail: r },
  }),
}

// ---------- 올릴 목록 ----------
// 같은 칸을 여러 번 고치면 마지막 것만 남긴다 (history는 쌓이는 것이라 따로)
export function enqueue(kind, id, record, newHistory = []) {
  const outbox = read(OUTBOX_KEY, [])
  const key = `${kind}:${id}`
  const next = outbox.filter((op) => op.key !== key || op.type === 'history')
  next.push({ key, type: 'upsert', ...rowFor[kind](id, record) })
  for (const h of newHistory) {
    next.push({
      key,
      type: 'history',
      table: 'value_history',
      row: { value_id: id, desire: h.score ?? null, practice: h.practice ?? null, note: h.note ?? null, date: shortToIso(h.date) },
    })
  }
  write(OUTBOX_KEY, next)
  flush()
}

let flushing = null
export function flush() {
  if (!flushing) flushing = doFlush().finally(() => (flushing = null))
  return flushing
}

async function doFlush() {
  if (!supabase || !navigator.onLine) return
  const { data } = await supabase.auth.getSession()
  const userId = data.session?.user?.id
  if (!userId) return
  for (;;) {
    const outbox = read(OUTBOX_KEY, [])
    const op = outbox[0]
    if (!op) return
    const row = { ...op.row, user_id: userId }
    const { error } =
      op.type === 'history'
        ? await supabase.from(op.table).insert(row)
        : await supabase.from(op.table).upsert(row, { onConflict: op.onConflict })
    // 인터넷 문제면 멈추고 다음에 다시. 서버가 '이건 안 돼'라고 하면 그 하나는 건너뛴다(목록이 막히지 않게)
    if (error && !error.code) return
    if (error) console.warn('[sync] 올리지 못한 기록을 건너뜀', op.key, error.message)
    write(OUTBOX_KEY, read(OUTBOX_KEY, []).slice(1))
  }
}

// ---------- 서버 → 기기 사본 ----------
// 바뀐 게 있으면 true (화면을 새로 그리도록)
export async function pull() {
  if (!supabase || !navigator.onLine) return false
  const tables = ['values', 'value_history', 'cognitive', 'daily_checks', 'tool_answers']
  const results = await Promise.all(tables.map((t) => supabase.from(t).select('*')))
  if (results.some((r) => r.error)) return false
  const [values, history, cognitive, daily, tools] = results.map((r) => r.data)

  // 아직 못 올린 칸은 기기 쪽이 더 최신이니 덮어쓰지 않는다
  const pending = new Set(read(OUTBOX_KEY, []).map((op) => op.key))
  const local = readLocal()
  const before = JSON.stringify(local)

  for (const v of values) {
    if (pending.has(`values:${v.value_id}`)) continue
    const seed = VALUES.find((x) => x.id === v.value_id)?.history || []
    const extra = history
      .filter((h) => h.value_id === v.value_id)
      .sort((a, b) => (a.date + a.created_at).localeCompare(b.date + b.created_at))
      .map((h) => ({ score: h.desire, practice: h.practice, note: h.note, date: isoToShort(h.date) }))
    local.values[v.value_id] = {
      ...local.values[v.value_id],
      score: v.desire,
      practice: v.practice,
      reason: v.reason,
      counter: v.counter,
      history: [...seed, ...extra],
    }
  }
  for (const c of cognitive) {
    if (pending.has(`cog:${c.area_id}`)) continue
    local.cog[c.area_id] = { selected: c.selected_type, cert: c.certainty, evidence: c.evidence, history: c.history || [] }
  }
  for (const d of daily) {
    if (pending.has(`daily:${d.date}`)) continue
    local.daily[d.date] = {
      agency: d.agency,
      agencyNote: d.agency_note || '',
      eudemonia: d.eudemonia,
      eudNote: d.eud_note || '',
      question: d.question,
      daily: d.answer || '',
    }
  }
  for (const t of tools) {
    if (t.tool_id === 'proust') {
      if (pending.has(`proust:${t.question_index}`)) continue
      const { date = null, clues = [] } = t.detail || {}
      local.proust[t.question_index] = {
        ...local.proust[t.question_index],
        answer: t.answer || '',
        reflection: t.reflection || '',
        followUp: t.follow_up,
        followAnswer: t.follow_answer,
        date,
        clues,
      }
    } else {
      if (pending.has(`tools:${t.tool_id}`)) continue
      local.tools[t.tool_id] = t.detail
    }
  }

  if (JSON.stringify(local) === before) return false
  write(LOCAL_KEY, local)
  return true
}

// ---------- 처음 한 번: 이 기기에 있던 기록 ----------
export function localRecordCount() {
  const l = readLocal()
  return ['values', 'cog', 'proust', 'tools', 'daily'].reduce((n, k) => n + Object.keys(l[k] || {}).length, 0)
}

export const isFirstSync = (userId) => read(SYNCED_KEY, null) !== userId
export const markSynced = (userId) => write(SYNCED_KEY, userId)

// [올리기] 기기 기록을 모두 올릴 목록에 넣는다
export function queueAllLocal() {
  const l = readLocal()
  for (const [id, r] of Object.entries(l.values)) {
    const extra = (r.history || []).slice(seedHistoryCount(id))
    enqueue('values', id, r, extra)
  }
  for (const [id, r] of Object.entries(l.cog)) enqueue('cog', id, r)
  for (const [date, r] of Object.entries(l.daily)) enqueue('daily', date, r)
  for (const [i, r] of Object.entries(l.proust)) enqueue('proust', i, r)
  for (const [id, r] of Object.entries(l.tools)) enqueue('tools', id, r)
}

// [올리지 않기] 기기 기록을 지우지 않고 옆 칸(nadaum-backup-날짜)으로 옮겨 둔 뒤 비운다
export function setAsideLocal() {
  const stamp = new Date().toISOString().slice(0, 10)
  write(`nadaum-backup-${stamp}`, readLocal())
  write(LOCAL_KEY, EMPTY)
  write(OUTBOX_KEY, [])
}
