import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const addUser = () => {
    fetch("/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    })
    .then(res => res.json())
    .then(user => setUsers([...users, user]));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚀 MERN App</h1>
      <input 
        type="text"
        value={name}
        placeholder="Enter name"
        onChange={e => setName(e.target.value)}
      />
      <button onClick={addUser}>Add User</button>
      <ul>
        {users.map((u, i) => <li key={i}>{u.name}</li>)}
      </ul>
    </div>
  );
}

export default App;

