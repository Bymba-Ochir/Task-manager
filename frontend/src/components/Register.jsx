// frontend/src/components/Register.jsx
import { useState } from 'react';
import { authApi } from '../api';

export default function Register({ onAuth, switchToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.register(email, password);
      onAuth(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h2>Бүртгүүлэх</h2>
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
          placeholder="Нууц үг (дор хаяж 6 тэмдэгт)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Уншиж байна...' : 'Бүртгүүлэх'}
        </button>
      </form>
      <p>
        Бүртгэлтэй юу?{' '}
        <button className="link-btn" onClick={switchToLogin}>
          Нэвтрэх
        </button>
      </p>
    </div>
  );
}
