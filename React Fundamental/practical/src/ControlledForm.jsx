import { useState } from "react";

function ControlledForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    alert(
      `Name: ${form.name}\nEmail: ${form.email}\nPassword: ${form.password}`
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>User Form</h3>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
      /><br/><br/>

      <input
        type="text"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      /><br/><br/>

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      /><br/><br/>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}

export default ControlledForm;
