import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import RecordSheet from '../components/RecordSheet.jsx'
import { TOOL_GROUPS, ALL_TOOLS } from '../data/tools.js'
import { PROUST } from '../data/proust.js'
import { getToolRecords, saveToolRecord, countProustAnswered } from '../lib/storage.js'
import { supabase } from '../lib/supabase.js'
import './Tools.css'

// 오른쪽 꼬리표: [글자, 모양 이름]
function toolState(tool, records, proustDone) {
  if (tool.mode === 'app') {
    if (proustDone >= PROUST.length) return ['다 했어요', 'done']
    return [proustDone ? '이어서' : '시작', 'go']
  }
  if (tool.mode === 'ext') return records[tool.id] ? ['기록됨', 'done'] : ['기록', 'rec']
  return ['노션 작성 대기', 'off']
}

// 맨 아래: 누구로 로그인했는지 + 로그아웃 (기기 안 기록은 지우지 않음)
function AccountLine() {
  const [email, setEmail] = useState('')
  useEffect(() => {
    supabase?.auth.getSession().then(({ data }) => setEmail(data.session?.user?.email || ''))
  }, [])
  if (!supabase) return null
  return (
    <p className="sub tools-account">
      {email ? `${email}(으)로 로그인 중` : '로그인 중'}
      <button type="button" className="tools-logout" onClick={() => supabase.auth.signOut({ scope: 'local' })}>
        로그아웃
      </button>
      <span className="tools-version">버전 {__BUILD__}</span>
    </p>
  )
}

// 시작한 도구 개수를 보여 주는 고리 (테라코타 = 진행)
function Ring({ started, total }) {
  const length = 2 * Math.PI * 16
  return (
    <svg className="tools-ring" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16" style={{ fill: 'none', stroke: 'var(--line)', strokeWidth: 5 }} />
      <circle
        cx="20"
        cy="20"
        r="16"
        transform="rotate(-90 20 20)"
        strokeDasharray={`${(started / total) * length} ${length}`}
        style={{ fill: 'none', stroke: 'var(--terracotta)', strokeWidth: 5, strokeLinecap: 'round' }}
      />
    </svg>
  )
}

export default function Tools() {
  const navigate = useNavigate()
  const [records, setRecords] = useState(() => getToolRecords())
  const [recording, setRecording] = useState(null) // 기록 중인 도구
  const [toast, setToast] = useState('')
  const proustDone = countProustAnswered()
  const started = ALL_TOOLS.filter((t) => (t.id === 'proust' ? proustDone > 0 : records[t.id])).length

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1800)
    return () => clearTimeout(t)
  }, [toast])

  function handleTool(tool) {
    if (tool.mode === 'app') navigate('/tools/proust')
    else if (tool.mode === 'ext') setRecording(tool)
    else setToast('노션에 이 도구의 단계를 적으면 열려요')
  }

  function handleSave(rec) {
    const ok = saveToolRecord(recording.id, rec)
    setRecords(getToolRecords())
    setRecording(null)
    setToast(ok ? '기록했어요' : '저장이 잘 안 됐어요. 한 번 더 눌러 주세요.')
  }

  return (
    <main className="page">
      <h1>나를 더 알아가는 도구</h1>
      <p className="sub">하나씩 해 볼수록 자화상이 또렷해져요</p>

      <div className="card tools-card">
        <Ring started={started} total={ALL_TOOLS.length} />
        <span className="tools-card-text">
          <b>
            {ALL_TOOLS.length}개 중 {started}개를 시작했어요
          </b>
          <span className="sub">
            프루스트 설문 {proustDone}/{PROUST.length} 답함
          </span>
        </span>
      </div>

      <Link to="/tools/glossary" className="card tools-card tools-link">
        <Icon name="book" />
        <span className="tools-card-text">
          <b>용어 사전</b>
          <span className="sub">가치관 15 · 인지 영역 8 · 나침반 4의 뜻</span>
        </span>
        <Icon name="right" />
      </Link>

      {TOOL_GROUPS.map((g) => (
        <section key={g.name}>
          <div className="sec">
            <Icon name={g.icon} />
            <h2>
              {g.name} · {g.question}
            </h2>
          </div>
          <div className="card tgroup">
            {g.tools.map((t) => {
              const [label, kind] = toolState(t, records, proustDone)
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`trow${t.mode === 'wait' ? ' wait' : ''}`}
                  onClick={() => handleTool(t)}
                >
                  <Icon name={t.icon} />
                  <span className="trow-name">
                    <span className={t.mode === 'app' ? 'strong' : ''}>{t.name}</span>
                    {/* 출처가 없는 도구(가치관 다리)는 아랫줄을 비운다 */}
                    {(t.source || t.mode === 'app') && (
                      <small>
                        {t.source || '앱에서 진행'}
                        {t.mode === 'app' && ` · ${proustDone}/${PROUST.length} 답함`}
                      </small>
                    )}
                  </span>
                  <span className={`tpill ${kind}`}>
                    {kind === 'done' && '✓ '}
                    {label}
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      ))}

      <p className="sub tools-note">'노션 작성 대기' 도구는 노션 페이지에 단계와 질문을 적어 주시면 열려요.</p>

      <AccountLine />

      {recording && (
        <RecordSheet
          tool={recording}
          saved={records[recording.id]}
          onClose={() => setRecording(null)}
          onSave={handleSave}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </main>
  )
}
