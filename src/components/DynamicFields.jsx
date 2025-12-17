import React, { useState } from "react";

function DynamicFields() {
  const [fields, setFields] = useState([{ id: Date.now(), value: "" }]);

  const handleChange = (id, newValue) => {
    setFields((prev) =>
      prev.map((field) =>
        field.id === id ? { ...field, value: newValue } : field
      )
    );
  };

  const handleAddField = () => {
    setFields((prev) => [...prev, { id: Date.now(), value: "" }]);
  };

  const handleRemoveField = (id) => {
    setFields((prev) => prev.filter((field) => field.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dynamic field values:", fields);
  };

  return (
    <section>
      <h2>11. Dynamic Form Fields</h2>
      <form onSubmit={handleSubmit}>
        {fields.map((field, index) => (
          <div key={field.id} style={{ marginBottom: "0.5rem" }}>
            <input
              type="text"
              placeholder={`Field ${index + 1}`}
              value={field.value}
              onChange={(e) => handleChange(field.id, e.target.value)}
              style={{ marginRight: "0.5rem" }}
            />
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveField(field.id)}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button type="button" onClick={handleAddField}>
          Add Field
        </button>

        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Submit
        </button>
      </form>
    </section>
  );
}

export default DynamicFields;
