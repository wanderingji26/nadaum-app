import { VALUES } from '../data/values.js'
import { COGNITIVE } from '../data/cognitive.js'
import { PROUST, PROUST_INIT } from '../data/proust.js'

// 저장 — 1주차는 브라우저 localStorage, 2주차에 Supabase로 바꿀 때 이 파일만 고친다.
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
  return saveAll(data)
}

// ---------- 가치관 ----------
// 처음 값은 src/data/values.js, 내가 고친 값은 values[id] = { score, practice, reason, counter, history }

export function getValues() {
  const saved = loadAll().values
  return VALUES.map((v) => ({ ...v, ...(saved[v.id] || {}) }))
}

export function saveValue(id, patch) {
  const data = loadAll()
  data.values = { ...data.values, [id]: { ...(data.values[id] || {}), ...patch } }
  return saveAll(data)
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
  return saveAll(data)
}

// ---------- 도구 ----------
// 외부 검사 기록은 tools[id] = { result, date, yes, no }
export function getToolRecords() {
  return loadAll().tools
}

export function saveToolRecord(id, record) {
  const data = loadAll()
  data.tools = { ...data.tools, [id]: record }
  return saveAll(data)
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
  return saveAll(data)
}
