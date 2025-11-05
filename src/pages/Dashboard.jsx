import { Link } from 'react-router-dom'
export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-slate-500">Overview of your business</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded bg-brand-500 text-white cursor-pointer"> <Link to="UpdateStudent" >New Customer</Link></button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          ['Total Customers', '1,024'],
          ['Pipeline Value', '$128k'],
          ['Open Tickets', '24'],
          ['Avg. CSAT', '4.6/5']
        ].map(([t,v]) => (
          <div key={t} className="bg-white dark:bg-slate-800 shadow rounded p-4">
            <p className="text-sm text-slate-500 dark:text-slate-300">{t}</p>
            <div className="text-2xl font-bold mt-2">{v}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 shadow rounded p-4">
          <h3 className="font-semibold mb-2">Recent Activity</h3>
          <div className="text-slate-500">Activity feed placeholder</div>
        </div>
        <div className="bg-white dark:bg-slate-800 shadow rounded p-4">
          <h3 className="font-semibold mb-2">Team Tasks</h3>
          <div className="text-slate-500">Tasks placeholder</div>
        </div>
      </div>
    </div>
  )
}
