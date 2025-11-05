export default function Signup() {
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-800 shadow rounded p-6">
      <h2 className="text-2xl font-bold mb-4">Create an account</h2>
      <form className="space-y-3">
        <input className="w-full px-3 py-2 border rounded bg-transparent" placeholder="Full name" />
        <input className="w-full px-3 py-2 border rounded bg-transparent" placeholder="Email address" />
        <input className="w-full px-3 py-2 border rounded bg-transparent" placeholder="Password" type="password" />
        <div className="flex justify-end">
          <button className="px-4 py-2 rounded bg-brand-500 text-white">Sign Up</button>
        </div>
      </form>
    </div>
  )
}
