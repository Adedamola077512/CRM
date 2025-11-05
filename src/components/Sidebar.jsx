import { Link } from 'react-router-dom'

export default function Sidebar({ open, onClose }) {
  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-slate-800 to-slate-900 text-white hidden md:flex flex-col p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">CRM</h1>
        <p className="text-sm text-slate-300 mt-1">Sales · Marketing · Service</p>
      </div>
      <nav className="flex-1">
        <Link to="/" className="block py-2 px-3 rounded hover:bg-slate-700">Dashboard</Link>
        <Link to="/customers" className="block py-2 px-3 rounded hover:bg-slate-700">Customers</Link>
        <Link to="/signup" className="block py-2 px-3 rounded hover:bg-slate-700">Sign Up</Link>
        <Link to="/settings" className="block py-2 px-3 rounded hover:bg-slate-700">Settings</Link>
      </nav>
      <div className="text-sm text-slate-300 mt-4">v1.0</div>
    </aside>
  )
}
