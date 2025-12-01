import { Link } from 'react-router-dom'
import logo from '../assets/unnamed.png'

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#1E1B4B] from-slate-800 to-slate-900 text-white hidden  md:flex flex-col py-0 px-5">
      <div className="mb-8">
        <Link to={"/"} ><img src={logo} className="relative top-[-40px] object-full right-[20px]" alt="" /></Link>
        <p className="text-sm text-slate-300">Sales · Marketing · Service</p>
      </div>
      <nav className="flex-1">
        <Link to="" className="block py-2 px-3 rounded hover:bg-slate-700">Dashboard</Link>
        <Link to="/dashboard/customers" className="block py-2 px-3 rounded hover:bg-slate-700">Customers</Link>
        <Link to="/dashboard/signup" className="block py-2 px-3 rounded hover:bg-slate-700">Sign Up</Link>

        <Link to="/" className="block py-2 px-3 rounded hover:bg-slate-700">Log Out</Link>
      </nav>
      <div className="text-sm text-slate-300 mt-4">v1.0</div>
    </aside>
  )
}
