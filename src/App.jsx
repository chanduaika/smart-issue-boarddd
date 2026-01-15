import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import Auth from "./components/Auth";
import CreateIssue from "./components/CreateIssue";
import IssueList from "./components/IssueList";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  if (!user) return <Auth />;

  return (
    <div className="container">
      <h2>Smart Issue Board</h2>

      <p>
        Logged in as: <strong>{user.email}</strong>
      </p>

      <button onClick={() => signOut(auth)}>Logout</button>

      <CreateIssue />
      <IssueList />
    </div>
  );
}
