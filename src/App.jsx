import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard'
import Signup from './pages/Signup'
import Customers from './pages/Customers'
import CustomerDetails from './pages/CustomerDetails'
import Settings from './pages/Settings'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import UpdateStudent from './pages/UpdateStudent'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div className="min-h-screen flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Topbar onToggle={() => setSidebarOpen(s => !s)} />
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/UpdateStudent" element={<UpdateStudent />} />
            <Route path="/customers/:id" element={<CustomerDetails />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
