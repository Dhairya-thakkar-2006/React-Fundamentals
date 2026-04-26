import { useState } from "react";

function LiveInput() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Type here..."
        onChange={(e) => setText(e.target.value)}
      />
      <h4>You typed: {text}</h4>
    </div>
  );
}

export default LiveInput;
