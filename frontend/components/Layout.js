export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 bg-white shadow">
        <div className="max-w-4xl mx-auto">Fullstack App</div>
      </header>
      <main className="flex-1 max-w-4xl mx-auto w-full p-4">{children}</main>
      <footer className="p-4 text-center text-sm text-slate-500">Made with ❤️</footer>
    </div>
  )
}
