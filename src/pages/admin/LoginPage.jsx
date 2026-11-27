import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './LoginPage.css';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (login(username.trim(), password)) {
      navigate(location.state?.from || '/admin', { replace: true });
    } else {
      setError('Username or password is incorrect.');
    }
  };

  return (
    <div className="login">
      <div className="card login__card">
        <h1>Admin login</h1>
        <p className="text-muted">Demo credentials: admin / nexus123</p>
        <form className="login__form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
          </div>
          {error && <p className="error-text" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary">Log in</button>
        </form>
      </div>
    </div>
  );
}
