import { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
  });

  const [users, setUsers] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setUsers([...users, formData]);

    setFormData({
      name: "",
      age: "",
      email: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center mb-6">
          Student Registration
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={formData.age}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Add Student
          </button>
        </form>

        <div className="mt-6">
          <h2 className="text-xl font-bold mb-3">Student List</h2>

          {users.length === 0 ? (
            <p>No Students Added</p>
          ) : (
            users.map((user, index) => (
              <div
                key={index}
                className="border rounded p-3 mb-3 bg-gray-50"
              >
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Age:</strong> {user.age}</p>
                <p><strong>Email:</strong> {user.email}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}