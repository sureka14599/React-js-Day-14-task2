import React, { useEffect, useRef, useState } from "react";

function AutoFocusForm() {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, []); 

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Auto-focus form:", { username, age });
  };

  return (
    <section>
      <h2>13. Form with useEffect (Auto Focus)</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Username:{" "}
            <input
              type="text"
              ref={firstInputRef}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Age:{" "}
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </label>
        </div>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default AutoFocusForm;
