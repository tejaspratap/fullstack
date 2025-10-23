import { useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import { setAuthToken } from '../lib/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'}/auth/login`, { email, password });
      setAuthToken(res.data.token);
      window.location.href = '/dashboard';
    } catch (error) {
      setErr(error.response?.data?.message || 'Login failed');
    }
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        {err && <div className="mb-2 text-red-600">{err}</div>}
        <form onSubmit={submit} className="space-y-3">
          <input required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
          <input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border rounded" />
          <div className="flex items-center justify-between">
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
            <a className="text-sm text-blue-600" href="/register">Register</a>
          </div>
        </form>
      </div>
    </Layout>
  );
}
