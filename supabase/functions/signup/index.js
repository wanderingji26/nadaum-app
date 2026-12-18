// 회원가입 서버 함수 (Supabase Edge Function)
// 앱의 가입 화면이 { email, password, code }를 보내면:
// 1) 초대 코드가 맞는지 확인한다 (코드는 Supabase 비밀값 INVITE_CODE에 있다. 앱 코드에는 없다)
// 2) 메일 확인을 마친 계정으로 바로 만든다 → 앱이 곧바로 그 이메일·비밀번호로 로그인한다
// 3) 새 계정에는 fresh_start 표시를 붙인다 → 앱이 '빈 기록'으로 시작한다 (내 계정에는 없음)
import { createClient } from 'npm:@supabase/supabase-js@2'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const answer = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  if (req.method !== 'POST') return answer(405, { error: 'method' })

  let body
  try {
    body = await req.json()
  } catch {
    return answer(400, { error: 'bad_request' })
  }
  const email = String(body?.email || '').trim().toLowerCase()
  const password = String(body?.password || '')
  const code = String(body?.code || '').trim()

  const invite = (Deno.env.get('INVITE_CODE') || '').trim()
  if (!invite) return answer(503, { error: 'not_configured' })
  if (code.toUpperCase() !== invite.toUpperCase()) return answer(403, { error: 'bad_code' })
  if (!/^\S+@\S+\.\S+$/.test(email)) return answer(400, { error: 'bad_email' })
  if (password.length < 6) return answer(400, { error: 'weak_password' })

  const admin = createClient(Deno.env.get('SUPABASE_URL'), Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  const { error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { fresh_start: true },
  })
  if (!error) return answer(200, { ok: true })
  if (error.code === 'email_exists' || /already/i.test(error.message)) return answer(409, { error: 'exists' })
  if (error.code === 'weak_password') return answer(400, { error: 'weak_password' })
  console.error('[signup]', error.code, error.message)
  return answer(500, { error: 'server' })
})
