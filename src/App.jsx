import React from "react";
import { users as data } from "./data/data";
import { useState } from "react";

function App() {
  let [users, setUsers] = useState(data);

  function deletebtn(id) {
    setUsers(users.filter((user) => user.id !== id));
  }

  return (
    <div className="wrapper">
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Role</th>
            <th>Holati</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.isActive ? "faol" : "nofaol"}</td>
                <td className="btns">
                  <button>Tahrirlash</button>

                  <button
                    onClick={() => {
                      deletebtn(user.id);
                    }}
                  >
                    O'chirish
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
