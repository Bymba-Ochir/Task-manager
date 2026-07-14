// frontend/src/components/Login.jsx
import { useState } from 'react';
import { authApi } from '../api';

export default function Login({ onAuth, switchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.login(email, password);
      onAuth(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h2>Нэвтрэх</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Нууц үг"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Уншиж байна...' : 'Нэвтрэх'}
        </button>
      </form>
      <p>
        Бүртгэлгүй юу?{' '}
        <button className="link-btn" onClick={switchToRegister}>
          Бүртгүүлэх
        </button>
      </p>
    </div>
  );
}
