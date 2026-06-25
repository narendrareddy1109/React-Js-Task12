import React, { useEffect, useState } from "react";
import { fetchUsers } from "./services/userService";
import UserTable from "./components/UserTable";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="container">
      <h1>Task 12 - API Integration with Exception Handling</h1>

      {loading && <p className="loading">Loading users...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && <UserTable users={users} />}
    </div>
  );
}

export default App;