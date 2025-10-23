import React, { useState } from "react";
import "./App.css";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [schemas, setSchemas] = useState([]);
  const [currentSchema, setCurrentSchema] = useState("");

  // webhook.site URL
const webhookURL = "https://webhook.site/4717dcde-bf28-4fa4-bf0f-27925bcda013";
  // Add schema to the list
  const handleAddSchema = () => {
    if (currentSchema && !schemas.includes(currentSchema)) {
      setSchemas([...schemas, currentSchema]);
      setCurrentSchema("");
    }
  };

  // Remove schema
  const handleRemoveSchema = (value) => {
    setSchemas(schemas.filter((item) => item !== value));
  };

  // Save Segment — POST to webhook.site
 const [loading, setLoading] = useState(false);

const handleSaveSegment = async () => {
  if (!segmentName || schemas.length === 0) return;
  setLoading(true);

  // Correct payload format: array of objects
  const formattedData = {
    segment_name: segmentName,
    schema: schemas.map(schema => ({
      [schema]: schemaOptions.find(opt => opt.value === schema)?.label || schema
    })),
  };

  try {
    const response = await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formattedData),
    });

    if (response.ok) alert("Segment saved successfully!");
    else alert("Failed to save segment.");
  } catch (error) {
    alert("Error sending data to webhook.");
  } finally {
    setLoading(false);
    setShowPopup(false);
    setSegmentName("");
    setSchemas([]);
    setCurrentSchema("");
  }
};
  const availableOptions = schemaOptions.filter(
    (opt) => !schemas.includes(opt.value)
  );

  return (
    <div className="container">
      
       <div className="topbar">
        <h3>View Audience</h3>
      </div>

      <div className="main">
        <button className="saveseg-btn" onClick={() => setShowPopup(true)}>
          Save segment
        </button>
      </div>

      {showPopup && (
        <div className="overlay">
          <div className="popup">
            <div className="popup-header">
              <span
                className="back-arrow"
                onClick={() => setShowPopup(false)}
              >{`<`}</span>
              <h3>Saving Segment</h3>
            </div>

            <div className="popup-body">
              <label className="label">Enter the Name of the Segment</label>
              <input
                className="segment-input"
                placeholder="Name of the segment"
                value={segmentName}
                onChange={(e) => setSegmentName(e.target.value)}
              />

              <p className="info-text">
                To save your segment, you need to add the schemas to build the
                query
              </p>

              <div className="traits">
                <span className="user-dot"></span> User Traits &nbsp;&nbsp;
                <span className="group-dot"></span> Group Traits
              </div>
            {schemas.length>0?
              <div className="schema-box">
                {schemas.map((schema) => (
                  <div key={schema} className="schema-row">
                    <select
                      value={schema}
                      onChange={(e) => {
                        const updated = schemas.map((s) =>
                          s === schema ? e.target.value : s
                        );
                        setSchemas(updated);
                      }}
                    >
                      {schemaOptions
                        .filter(
                          (opt) =>
                            !schemas.includes(opt.value) ||
                            opt.value === schema
                        )
                        .map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                    </select>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveSchema(schema)}
                    >
                      −
                    </button>
                  </div>
                ))}
                 </div>
           :""}
                <div className="schema-row">
                  <select
                    value={currentSchema}
                    onChange={(e) => setCurrentSchema(e.target.value)}
                  >
                    <option value="">Add schema to segment</option>
                    {availableOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="add-link" onClick={handleAddSchema}>
                  + Add new schema
                </p>
             

            </div>
             <div className="actions">
                <button
  className="save-btn"
  onClick={handleSaveSegment}
  disabled={loading || !segmentName || schemas.length === 0}
>
  {loading ? "Saving..." : "Save the Segment"}
</button>

                <button
                  className="cancel-btn"
                  onClick={() => setShowPopup(false)}
                >
                  Cancel
                </button>
              </div>
          </div>
           
        </div>
      )}       
    </div>
  );
}

export default App;
