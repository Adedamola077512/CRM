import { useParams, Link } from 'react-router-dom'

export default function CustomerDetails() {
  const { id } = useParams()
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 shadow rounded p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold">Customer #{id}</h2>
          <p className="text-slate-500">Ada Okoye — ada@example.com</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 border rounded">Edit</button>
          <button className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 space-y-3">
          <section className="bg-white dark:bg-slate-700 p-4 rounded shadow">
            <h3 className="font-semibold">Overview</h3>
            <p className="text-sm text-slate-500">Company: Homely Hub</p>
            <p className="text-sm text-slate-500">Phone: +234 801 234 5678</p>
          </section>

          <section className="bg-white dark:bg-slate-700 p-4 rounded shadow">
            <h3 className="font-semibold">Activity Timeline</h3>
            <div className="text-sm text-slate-500">No recent activity (placeholder)</div>
          </section>
        </div>

        <aside className="space-y-3">
          <section className="bg-white dark:bg-slate-700 p-4 rounded shadow">
            <h4 className="font-medium">Status</h4>
            <div className="text-sm text-slate-500">Active</div>
          </section>
          <section className="bg-white dark:bg-slate-700 p-4 rounded shadow">
            <h4 className="font-medium">Notes</h4>
            <div className="text-sm text-slate-500">VIP customer</div>
          </section>
        </aside>
      </div>

      <div className="mt-6">
        <Link to="/dashboard/customers" className="text-sm text-slate-600 dark:text-slate-300">← Back to customers</Link>
      </div>
    </div>
  )
}
