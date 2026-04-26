import { useState } from "react";

function ClickStatus() {
  const [status, setStatus] = useState("Not Clicked");

  return (
    <div>
      <h3>{status}</h3>
      <button onClick={() => setStatus("Clicked!")}>Click Me</button>
    </div>
  );
}

export default ClickStatus;
