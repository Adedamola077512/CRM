import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function ThemeToggle() {
  const [theme, setTheme] = useState("light");
  // const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  // useEffect(() => {
  //   const root = document.documentElement
  //   root.classList.remove('light','dark')
  //   root.classList.add(theme)
  //   localStorage.setItem('theme', theme)
  // }, [theme])

  return (
    <div className={`${theme}  flex  transition-colors duration-500`}>
      <button
        onClick={() => setTheme(t => t === 'light' ? 'bg-[#192235]' : 'light')}
        className=" py-1  rounded border text-white"
      >
        {theme === "light" ? "🌞 Light" : "🌙 Dark"}
      </button>
    </div>
  )
}

export default function Topbar({ onToggle }) {
  const loc = useLocation()
  return (
    <header className="bg-white/60 dark:bg-slate-900/60 backdrop-blur sticky top-0 z-10 border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={onToggle} className="md:hidden px-2 py-1 border rounded">☰</button>
          <h2 className="text-lg font-semibold">{loc.pathname === '/' ? 'Dashboard' : loc.pathname.replace('/','').toUpperCase()}</h2>
        </div>
        <div className="flex items-center gap-4">
          <nav className="hidden sm:flex gap-3">
            <Link to="/customers" className="text-sm border px-4 font-semibold bg-blue-800 py-2">Customers</Link>
            <Link to="/settings" className="text-sm">Settings</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
