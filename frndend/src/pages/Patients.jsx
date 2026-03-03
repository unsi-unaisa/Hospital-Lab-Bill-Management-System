import { useState, useEffect } from "react";
import "./patient.css";

const Patients = () => {
  const [patients, setPatients] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",hlo
    tests: [],
  });

  const availableTests = ["Blood Test", "X-Ray", "MRI", "Urine"];

  /* 🔹 LOAD DATA ON PAGE REFRESH */
  useEffect(() => {
    const savedPatients = localStorage.getItem("patients");
    if (savedPatients) {
      setPatients(JSON.parse(savedPatients));
    }
  }, []);

  /* 🔹 SAVE DATA WHENEVER PATIENTS CHANGE */
  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTestChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      tests: prev.tests.includes(value)
        ? prev.tests.filter((t) => t !== value)
        : [...prev.tests, value],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPatients([...patients, formData]);
    setFormData({
      name: "",
      age: "",
      gender: "",
      phone: "",
      tests: [],
    });
  };

  return (
    <div className="page">
      <h1>Patients</h1>

      {/* ADD PATIENT */}
      <div className="page-box">
        <h3>Add Patient</h3>

        <form className="form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Patient Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <input
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          {/* TEST SELECTION */}
          <div className="tests">
            <label><strong>Tests</strong></label>
            {availableTests.map((test) => (
              <div key={test} className="checkbox">
                <input
                  type="checkbox"
                  value={test}
                  checked={formData.tests.includes(test)}
                  onChange={handleTestChange}
                />
                <span>{test}</span>
              </div>
            ))}
          </div>

          <button type="submit" className="primary-btn">
            Add Patient
          </button>
        </form>
      </div>

      {/* PATIENT LIST */}
      <div className="page-box">
        <h3>Patient List</h3>

        {patients.length === 0 ? (
          <p>No patients added yet</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Phone</th>
                  <th>Tests</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((p, index) => (
                  <tr key={index}>
                    <td>{p.name}</td>
                    <td>{p.age}</td>
                    <td>{p.gender}</td>
                    <td>{p.phone}</td>
                    <td>{p.tests.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Patients;