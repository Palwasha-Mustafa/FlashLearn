import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Admin() {
  const { users, signup, toggleCategory } = useAuth();
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPass, setNewPass] = useState("");

  const handleAddUser = () => {
    signup(newEmail, newPass, "user");
    setNewEmail("");
    setNewPass("");
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Admin Panel</h2>

      {/* Create New User */}
      <div className="bg-white shadow-md p-6 rounded-lg mb-8">
        <h3 className="font-semibold mb-4">Create New User</h3>
        <div className="flex gap-4">
          <input
            type="email"
            placeholder="Email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="border px-3 py-2 rounded w-1/3"
          />
          <input
            type="password"
            placeholder="Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            className="border px-3 py-2 rounded w-1/3"
          />
          <button
            onClick={handleAddUser}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg"
          >
            Add User
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white shadow-md p-6 rounded-lg mb-8">
        <h3 className="font-semibold mb-4">Users</h3>
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">Email</th>
              <th className="border px-4 py-2 text-left">Role</th>
              <th className="border px-4 py-2 text-left">Categories</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.email}>
                <td className="border px-4 py-2">{user.email}</td>
                <td className="border px-4 py-2">{user.role}</td>
                <td className="border px-4 py-2">
                  {user.purchasedCategories.join(", ") || "None"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Activate Categories */}
      <div className="bg-white shadow-md p-6 rounded-lg">
        <h3 className="font-semibold mb-4">Activate Categories</h3>
        <div className="flex gap-4 mb-4">
          <select
            className="border px-3 py-2 rounded w-1/3"
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            <option value="">Select User</option>
            {users.map((u) => (
              <option key={u.email} value={u.email}>
                {u.email}
              </option>
            ))}
          </select>

          <select
            className="border px-3 py-2 rounded w-1/3"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Verbs">Verbs</option>
            <option value="Nouns">Nouns</option>
            <option value="Adjectives">Adjectives</option>
          </select>

          <button
            onClick={() => toggleCategory(selectedCategory, selectedUser)}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg"
          >
            Activate Category
          </button>
        </div>
      </div>
    </div>
  );
}
