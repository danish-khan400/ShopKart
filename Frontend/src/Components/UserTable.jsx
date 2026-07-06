import React from 'react'

const UserTable = () => {
  return (
    <div><div className="bg-white rounded-xl shadow border p-5 mt-6">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-lg font-semibold">Recent Users</h2>
    <button className="text-blue-600 text-sm">View All</button>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full">
      <thead>
        <tr className="border-b">
          <th className="text-left py-3">User</th>
          <th className="text-left py-3">Email</th>
          <th className="text-left py-3">Role</th>
          <th className="text-left py-3">Status</th>
        </tr>
      </thead>

      <tbody>
        <tr className="border-b">
          <td className="py-3">John Doe</td>
          <td>john@example.com</td>
          <td>Admin</td>
          <td>
            <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
              Active
            </span>
          </td>
        </tr>

        <tr className="border-b">
          <td className="py-3">Sarah Smith</td>
          <td>sarah@example.com</td>
          <td>Manager</td>
          <td>
            <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
              Active
            </span>
          </td>
        </tr>

        <tr className="border-b">
          <td className="py-3">Mike Johnson</td>
          <td>mike@example.com</td>
          <td>Customer</td>
          <td>
            <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs">
              Inactive
            </span>
          </td>
        </tr>

        <tr>
          <td className="py-3">Emma Wilson</td>
          <td>emma@example.com</td>
          <td>Customer</td>
          <td>
            <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
              Active
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div></div>
  )
}

export default UserTable