import axios from "axios";
import { useEffect, useState } from "react";

export default function Admin() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/all")
      .then(res => setData(res.data));
  }, []);

  const update = async (id) => {
    await axios.put(`http://localhost:5000/api/update/${id}`, {
      status: "Resolved"
    });
    alert("Updated");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 to-pink-200 p-6">
      <h2 className="text-3xl font-bold mb-4 text-red-600">Admin Panel</h2>

      {data.map(c => (
        <div key={c._id} className="bg-white p-4 rounded-xl shadow-lg mb-4">
          <h3 className="font-bold text-lg text-red-500">{c.title}</h3>
          <p>{c.description}</p>
          <p className="mb-2">Status: {c.status}</p>

          <button
            onClick={() => update(c._id)}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Resolve
          </button>
        </div>
      ))}
    </div>
  );
}