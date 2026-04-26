import { useRef, useState } from "react";

function UseRefDemo() {
  const renderCount = useRef(0);
  const [text, setText] = useState("");

  renderCount.current++;

  return (
    <div>
      <input onChange={(e) => setText(e.target.value)} />
      <p>Typed: {text}</p>
      <p>Component Rendered: {renderCount.current} times</p>
    </div>
  );
}

export default UseRefDemo;
