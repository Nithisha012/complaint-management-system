import axios from "axios";
import { useState } from "react";

export default function AddComplaint() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = async () => {
    await axios.post("http://localhost:5000/api/add", {
      title,
      description
    });
    alert("Complaint Added");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 to-blue-200 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4 text-green-600">Add Complaint</h2>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={submit}
          className="bg-green-500 text-white px-4 py-2 rounded w-full hover:bg-green-600"
        >
          Submit
        </button>
      </div>
    </div>
  );
}