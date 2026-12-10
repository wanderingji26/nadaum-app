import { VALUES } from '../data/values.js'
import { COGNITIVE } from '../data/cognitive.js'
import { PROUST, PROUST_INIT } from '../data/proust.js'
import { enqueue } from './sync.js'

// 저장 — 화면은 이 파일의 함수만 쓴다.
// 2주차부터: 기기 안 사본(localStorage)에 바로 저장하고, 같은 내용을 서버(Supabase)에도 올린다 (sync.js).
// 그래서 화면은 지금처럼 바로 뜨고, 비행기 모드에서도 열리며, 다른 기기와 기록이 맞춰진다.
// 모양: localStorage['nadaum'] = { values, cog, proust, tools, daily }
const KEY = 'nadaum'
const EMPTY = { values: {}, cog: {}, proust: {}, tools: {}, daily: {} }

export function loadAll() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
    return { ...EMPTY, ...(saved || {}) }
  } catch {
    // 저장된 내용이 깨져 있으면 빈 상태로 시작 (원본은 지우지 않음)
    return { ...EMPTY }
  }
}

function saveAll(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

// ---------- 오늘 기록 ----------
// daily['2026-12-09'] = { agency, agencyNote, eudemonia, eudNote, question, daily }
// agency·eudemonia 값: 'yes'(있었어) | 'some'(조금) | 'not'(아직이야) | null

export function getDailyAll() {
  return loadAll().daily
}

export function getDaily(key) {
  return loadAll().daily[key] || null
}

export function saveDaily(key, record) {
  const data = loadAll()
  data.daily = { ...data.daily, [key]: record }
  const ok = saveAll(data)
  enqueue('daily', key, record)
  return ok
}

// ---------- 가치관 ----------
// 처음 값은 src/data/values.js, 내가 고친 값은 values[id] = { score, practice, reason, counter, history }

export function getValues() {
  const saved = loadAll().values
  return VALUES.map((v) => ({ ...v, ...(saved[v.id] || {}) }))
}

export function saveValue(id, patch) {
  const data = loadAll()
  const before = data.values[id]?.history || VALUES.find((v) => v.id === id)?.history || []
  const next = { ...(data.values[id] || {}), ...patch }
  data.values = { ...data.values, [id]: next }
  const ok = saveAll(data)
  // '마음이 지나온 길'은 새로 더해진 것만 서버에 한 줄씩 쌓는다
  const added = patch.history ? patch.history.slice(before.length) : []
  enqueue('values', id, next, added)
  return ok
}

// ---------- 인지 영역 ----------
// 내가 고친 값은 cog[id] = { selected, cert, evidence, history }
export function getCognitive() {
  const saved = loadAll().cog
  return COGNITIVE.map((c) => ({ ...c, ...(saved[c.id] || {}) }))
}

export function saveCognitive(id, patch) {
  const data = loadAll()
  data.cog = { ...data.cog, [id]: { ...(data.cog[id] || {}), ...patch } }
  const ok = saveAll(data)
  enqueue('cog', id, data.cog[id])
  return ok
}

// ---------- 도구 ----------
// 외부 검사 기록은 tools[id] = { result, date, yes, no }
export function getToolRecords() {
  return loadAll().tools
}

export function saveToolRecord(id, record) {
  const data = loadAll()
  data.tools = { ...data.tools, [id]: record }
  const ok = saveAll(data)
  enqueue('tools', id, record)
  return ok
}

// 프루스트 설문: 문항 i의 답 = 처음 데이터 + 내가 고친 값 (proust[i] = { answer, reflection, clues })
export function getProustAnswer(i) {
  return { answer: '', reflection: '', clues: [], ...(PROUST_INIT[i] || {}), ...(loadAll().proust[i] || {}) }
}

export function countProustAnswered() {
  return PROUST.filter((_, i) => getProustAnswer(i).answer.trim()).length
}

// 프루스트 답 저장: proust[i] = { answer, date, ... } (3주차에 followUp·reflection·clues가 더해짐)
export function saveProustAnswer(i, patch) {
  const data = loadAll()
  data.proust = { ...data.proust, [i]: { ...(data.proust[i] || {}), ...patch } }
  const ok = saveAll(data)
  enqueue('proust', i, { ...(PROUST_INIT[i] || {}), ...data.proust[i] })
  return ok
}
