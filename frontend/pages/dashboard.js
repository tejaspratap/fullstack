import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import NoteCard from '../components/NoteCard';
import axios from 'axios';
import Cookies from 'js-cookie';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [err, setErr] = useState('');

  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

  function authHeaders() {
    const token = Cookies.get('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async function loadNotes() {
    try {
      const res = await axios.get(`${API}/notes`, { headers: authHeaders() });
      setNotes(res.data);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) window.location.href = '/';
      setErr('Failed to fetch notes');
    }
  }

  useEffect(() => { loadNotes(); }, []);

  async function createNote(e) {
    e.preventDefault();
    try {
      const res = await axios.post(`${API}/notes`, { title, content }, { headers: authHeaders() });
      setNotes(prev => [res.data, ...prev]);
      setTitle(''); setContent('');
    } catch (error) {
      setErr('Could not create note');
    }
  }

  async function deleteNote(id) {
    try {
      await axios.delete(`${API}/notes/${id}`, { headers: authHeaders() });
      setNotes(prev => prev.filter(n => n._id !== id));
    } catch (error) {
      setErr('Could not delete note');
    }
  }

  function logout() {
    Cookies.remove('token');
    window.location.href = '/';
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Dashboard</h2>
        <div>
          <button onClick={logout} className="px-3 py-1 bg-slate-200 rounded">Logout</button>
        </div>
      </div>

      <div className="mb-4">
        <form onSubmit={createNote} className="grid grid-cols-1 gap-2">
          <input required placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="p-2 border rounded" />
          <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} className="p-2 border rounded" />
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Create Note</button>
        </form>
      </div>

      {err && <div className="text-red-600 mb-2">{err}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notes.map(n => <NoteCard key={n._id} note={n} onDelete={deleteNote} />)}
      </div>
    </Layout>
  );
}
