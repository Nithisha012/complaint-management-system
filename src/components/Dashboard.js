import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/all")
      .then(res => setData(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-200 p-6">
      <h2 className="text-3xl font-bold mb-4 text-purple-700">Dashboard</h2>

      <Link
        to="/add"
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4 inline-block hover:bg-blue-700"
      >
        + Add Complaint
      </Link>

      <div className="grid gap-4">
        {data.map(c => (
          <div key={c._id} className="bg-white p-4 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg text-blue-600">{c.title}</h3>
            <p className="text-gray-700">{c.description}</p>

            <span className={`px-3 py-1 rounded text-white mt-2 inline-block ${
              c.status === "Resolved" ? "bg-green-500" : "bg-red-500"
            }`}>
              {c.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}