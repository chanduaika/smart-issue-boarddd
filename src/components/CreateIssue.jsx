
import { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection, getDocs } from "firebase/firestore";

export default function CreateIssue() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");

  const createIssue = async () => {
    const snap = await getDocs(collection(db, "issues"));
    const similar = snap.docs.find(
      (d) => d.data().title.toLowerCase() === title.toLowerCase()
    );

    if (similar && !confirm("Similar issue exists. Create anyway?")) return;

    await addDoc(collection(db, "issues"), {
      title,
      priority,
      status: "Open",
      assignedTo: auth.currentUser.email,
      createdBy: auth.currentUser.email,
      createdAt: new Date(),
    });

    setTitle("");
  };

  return (
    <div>
      <h3>Create Issue</h3>
      <input
        placeholder="Issue title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button onClick={createIssue}>Add</button>
    </div>
  );
}
