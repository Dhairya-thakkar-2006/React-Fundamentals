function UserCard(props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", width: "250px" }}>
      <h3>User Details</h3>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Location: {props.location}</p>
    </div>
  );
}

export default UserCard;
