import { useEffect, useState } from "react"

function Users() {

  const [users, setUsers] = useState([])

  useEffect(() => {

    fetch("http://localhost:5000/api/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Error:", err))

  }, [])

  return (

    <div style={{ padding: "20px" }}>

      <h2>Users</h2>

      {users.length === 0 ? (

        <p>No users found.</p>

      ) : (

        <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>

            {users.map(u => (

              <tr key={u._id}>

                <td>{u.name}</td>

                <td>{u.email}</td>

                <td>{u.role}</td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>

  )

}

export default Users