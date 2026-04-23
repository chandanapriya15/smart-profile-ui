import { useState } from "react";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    branch: "",
    email: ""
  });

  const [tempData, setTempData] = useState(student);
  const [mode, setMode] = useState("form");

  const handleChange = (e) => {
    setTempData({ ...tempData, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    setStudent(tempData);
    setMode("view");
  };

  const handleEdit = () => {
    setTempData(student);
    setMode("edit");
  };

  const handleSave = () => {
    setStudent(tempData);
    setMode("view");
  };

  const handleCancel = () => {
    setMode("view");
  };

  const handleReset = () => {
    setStudent({ name: "", roll: "", branch: "", email: "" });
    setTempData({ name: "", roll: "", branch: "", email: "" });
    setMode("form");
  };

  return (
    <div className="container">
      <h1>🎓 Smart Student Profile</h1>

      {(mode === "form" || mode === "edit") && (
        <div className="card">
          <h2>{mode === "form" ? "Registration" : "Edit Profile"}</h2>

          <input name="name" placeholder="Full Name" value={tempData.name} onChange={handleChange} />
          <input name="roll" placeholder="Roll Number" value={tempData.roll} onChange={handleChange} />
          <input name="branch" placeholder="Branch" value={tempData.branch} onChange={handleChange} />
          <input name="email" placeholder="Email" value={tempData.email} onChange={handleChange} />

          <div className="btn-group">
            {mode === "form" ? (
              <button onClick={handleCreate}>Create Profile</button>
            ) : (
              <>
                <button onClick={handleSave}>Save</button>
                <button className="secondary" onClick={handleCancel}>Cancel</button>
              </>
            )}
          </div>
        </div>
      )}

      {mode === "view" && (
        <div className="card">
          <h2>Your Profile</h2>

          <p><b>Name:</b> {student.name}</p>
          <p><b>Roll:</b> {student.roll}</p>
          <p><b>Branch:</b> {student.branch}</p>
          <p><b>Email:</b> {student.email}</p>

          <div className="btn-group">
            <button onClick={handleEdit}>Edit</button>
            <button className="danger" onClick={handleReset}>Reset</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;