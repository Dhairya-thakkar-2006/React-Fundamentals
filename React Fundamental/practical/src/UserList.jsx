function UserList() {
  const users = [
    { id: 101, name: "Aman" },
    { id: 102, name: "Rahul" },
    { id: 103, name: "Neha" },
    { id: 104, name: "Priya" },
  ];

  return (
    <div>
      <h3>User List</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.id} - {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
