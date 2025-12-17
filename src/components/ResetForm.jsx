import React, { useState } from "react";

function ResetForm() {
  const initialState = {
    name: "",
    email: "",
    message: "",
  };

  const [formValues, setFormValues] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setFormValues(initialState); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formValues);
  };

  return (
    <section>
      <h2>12. Reset Form Fields</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Name:{" "}
            <input
              type="text"
              name="name"
              value={formValues.name}
              onChange={handleChange}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Email:{" "}
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Message:{" "}
            <textarea
              name="message"
              value={formValues.message}
              onChange={handleChange}
            />
          </label>
        </div>

        <button type="submit">Submit</button>
        <button
          type="button"
          onClick={handleReset}
          style={{ marginLeft: "0.5rem" }}
        >
          Reset
        </button>
      </form>
    </section>
  );
}

export default ResetForm;
