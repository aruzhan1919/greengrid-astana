import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="page">
      <h1 className="page__title">Страница не найдена</h1>
      <Link className="btn" to="/">На главную</Link>
    </div>
  );
}
