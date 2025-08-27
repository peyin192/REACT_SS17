import { useState } from "react";

export default function Ex01() {
  const [name] = useState("Noblesse");

  return (
    <div style={{ fontFamily: "Arial", fontSize: "20px", padding: "10px" }}>
      <h2>Xin chào, mình là {name} </h2>
    </div>
  );
}
