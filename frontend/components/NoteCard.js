export default function NoteCard({ note, onDelete }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between">
        <h3 className="font-semibold">{note.title}</h3>
        <div className="text-sm text-slate-400">{new Date(note.createdAt).toLocaleString()}</div>
      </div>
      <p className="mt-2 text-sm text-slate-600">{note.content}</p>
      <div className="mt-3 flex gap-2">
        <button className="px-3 py-1 text-sm bg-red-500 text-white rounded" onClick={() => onDelete(note._id)}>Delete</button>
      </div>
    </div>
  )
}
