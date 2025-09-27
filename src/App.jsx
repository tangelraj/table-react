import React, { useState } from 'react';

// Example users — each has a unique `id` (used as the key)
const initialUsers = [
  { id: 'u1', name: 'Kala', age: 28, email: 'kala@gmail.com' },
  { id: 'u2', name: 'Mala',    age: 34, email: 'mala@gmail.com' },
  { id: 'u3', name: 'Raja',   age: 22, email: 'raja@gmail.com' },
];

export default function App() {
  const [users] = useState(initialUsers);

  return (
    <div className="container">
      <h1>User Table</h1>

      <table className="user-table" role="table" aria-label="Users">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            // Using React.Fragment with a unique key so we can return
            // multiple <tr> siblings for each user (main row + detail row).
            <React.Fragment key={user.id}>
              {/* main row: name and age columns */}
              <tr>
                <td>{user.name}</td>
                <td>{user.age}</td>
              </tr>

              {/* detail row: spans both columns (optional) */}
              <tr className="detail-row" aria-hidden="true">
                <td colSpan="2">Email: {user.email}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
