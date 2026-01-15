
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";

export default function IssueList() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    return onSnapshot(collection(db, "issues"), (snap) => {
      setIssues(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, []);

  const changeStatus = async (issue, status) => {
    if (issue.status === "Open" && status === "Done") {
      alert("Issue must go through In Progress first");
      return;
    }
    await updateDoc(doc(db, "issues", issue.id), { status });
  };

  return (
    <div>
      <h3>Issues</h3>
      {issues.map((i) => (
        <div key={i.id} style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}>
          <b>{i.title}</b> | {i.priority} | {i.status}
          <br />
          <button onClick={() => changeStatus(i, "In Progress")}>
            In Progress
          </button>
          <button onClick={() => changeStatus(i, "Done")}>Done</button>
        </div>
      ))}
    </div>
  );
}
