import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Brand } from '@app/layout/Brand';
import { useAppDispatch, useAppSelector } from '@app/model/hooks';
import { selectRole, setSession } from '@app/model/authSlice';
import { authenticate, demoPassword, roleLabels, roles, sessionKey } from '@shared/config/access';
import { cityPath } from '@shared/config/constants';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const role = useAppSelector(selectRole);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const from: unknown = useLocation().state?.from;
  const destination = typeof from === 'string' && from.startsWith('/') && !from.startsWith('//') && !from.includes('\\') ? from : cityPath('/');
  if (role) return <Navigate to={destination} replace />;

  function login(event: FormEvent) {
    event.preventDefault();
    const account = authenticate(name, password);
    if (!account) return setError(true);
    sessionStorage.setItem(sessionKey, account);
    dispatch(setSession(account));
  }

  return <main className="welcome">
    <section className="landscape">
      <Brand />
      <div>
        <h1>Где городу<br />нужна зелень?</h1>
        <p>Изучайте качество воздуха, выбирайте участки и оценивайте эффект озеленения.</p>
      </div>
      <svg viewBox="0 0 560 240" aria-hidden="true">
        <circle cx="400" cy="91" r="74" fill="#f6d988" />
        <path fill="#98c7a6" d="M0 135 92 74 136 113 225 44 335 135 418 99 500 145 560 88V240H0Z"/>
        <path fill="#438f72" d="M0 160h67V93h46v67h32V73h42v87h41V99h54v61h20V44h48v116h45v-25h65V90h46v70h54v80H0Z"/>
        <path fill="none" stroke="#cde5bb" strokeWidth="5" strokeDasharray="7 9" d="M159 89v70m13-70v70m145-99v109m16-109v109m-90-51v46m17-46v46"/>
        <path fill="#216751" d="M0 132Q120 114 300 186T560 142V240H0Z"/>
        <path fill="#aace72" d="M0 218Q210 213 360 166T560 160V240H0Z"/>
        {[55,100,215,387,430,520].map((x,i) => <g key={x} transform={`translate(${x},${i % 2 ? 182 : 207})`}>
          <ellipse cy="-54" rx="24" ry={i % 2 ? 38 : 50} fill={i % 2 ? '#76b667' : '#164c40'}/>
          <path d="M0 0v-78M0-33l14-14M0-54l-12-12" fill="none" stroke="#e7f3b4" strokeWidth="3"/>
        </g>)}
      </svg>
    </section>
    <section className="sign-in">
      <h2>Вход в Jasyl Qala</h2>
      <p className="muted">Выберите учебный аккаунт для автозаполнения.</p>
      <div className="accounts">
        {roles.map(r => <button key={r} type="button" aria-pressed={r === name}
          onClick={() => { setName(r); setPassword(demoPassword); setError(false); }}>
          <strong>{roleLabels[r]}</strong><code>{r}</code>
        </button>)}
      </div>
      <form className="form" onSubmit={login}>
        <label className="field">Логин
          <input className="input" required autoComplete="username" value={name}
            onChange={e => setName(e.target.value)} />
        </label>
        <label className="field">Пароль
          <input className="input" type="password" required autoComplete="current-password"
            value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        {error && <span role="alert" className="field__error">Неверный логин или пароль</span>}
        <button className="btn btn--primary">Войти</button>
      </form>
      <small className="muted">Общий демопароль — <code>{demoPassword}</code>. Данные синтетические.</small>
    </section>
  </main>;
}
