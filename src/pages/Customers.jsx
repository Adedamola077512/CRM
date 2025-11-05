import { Link } from 'react-router-dom'

const mock = [
  {id:1, name:'Ada Okoye', email:'ada@example.com', company:'Homely Hub', status:'Active'},
  {id:2, name:'Emeka Ibe', email:'emeka@example.com', company:'KitchenPro', status:'Inactive'},
  {id:3, name:'Molly Ade', email:'molly@example.com', company:'DesignCo', status:'Active'},
]

export default function Customers() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Customers</h1>
        <div className="flex items-center gap-2">
          <input placeholder="Search" className="px-3 py-2 border rounded" />
          <button className="px-3 py-2 rounded bg-brand-500 text-white">Add</button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 shadow rounded overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="border-b">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mock.map(c => (
              <tr key={c.id} className="border-b hover:bg-gray-50 dark:hover:bg-slate-700">
                <td className="px-4 py-3">{c.name}</td>
                <td className="px-4 py-3">{c.email}</td>
                <td className="px-4 py-3">{c.company}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-sm ${c.status==='Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{c.status}</span>
                </td>
                <td className="px-4 py-3">
                  <Link to={`/customers/${c.id}`} className="text-sm text-blue-600 dark:text-sky-400">View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
