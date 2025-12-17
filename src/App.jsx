import React from "react";
import DynamicFields from "./components/DynamicFields.jsx";
import ResetForm from "./components/ResetForm.jsx";
import AutoFocusForm from "./components/AutoFocusForm.jsx";

function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Day 14 Task(11-13)</h1>

      <hr />
      <DynamicFields />

      <hr />
      <ResetForm />

      <hr />
      <AutoFocusForm />
    </div>
  );
}

export default App;
