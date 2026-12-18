import Icon from '../components/Icon.jsx'
import './Login.css'

// 이 기기에서 처음 로그인했을 때 한 번만: 기기에 적어 둔 기록을 서버에 올릴지 묻는다
export default function FirstSync({ count, onAnswer }) {
  return (
    <main className="page login">
      <div className="login-mark" aria-hidden="true">
        <Icon name="leaf" />
      </div>
      <p className="login-brand">Nadaum</p>

      <h1 className="first-sync-title">이 기기에 적어 둔 기록 {count}개를 서버에 올릴까요?</h1>
      <p className="sub">
        올리면 아이폰·아이패드·Mac 어디서 열어도 같은 기록이 보여요. 이미 서버에 있는 기록과 겹치면 이 기기 것이 남아요.
      </p>
      <p className="sub">
        시험 삼아 적은 기록이라면 올리지 않아도 돼요. 그럼 서버 기록만 보이고, 이 기기 기록은 지우지 않고 따로 보관해 둘게요.
      </p>

      <div className="first-sync-actions">
        <button type="button" className="btn" onClick={() => onAnswer(true)}>
          올리기
        </button>
        <button type="button" className="btn btn-line" onClick={() => onAnswer(false)}>
          올리지 않기
        </button>
      </div>
    </main>
  )
}
