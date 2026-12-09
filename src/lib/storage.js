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
