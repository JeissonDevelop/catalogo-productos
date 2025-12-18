import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Buscar por ID o nombre"
      />
      <button onClick={() => onSearch(text)}>Buscar</button>
    </div>
  );
}
