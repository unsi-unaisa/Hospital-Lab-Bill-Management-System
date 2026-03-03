import { useState, useEffect } from "react";
import "./patient.css";

const LabTests = () => {
  const [tests, setTests] = useState([]);

  const [formData, setFormData] = useState({
    testName: "",
    price: "",
    category: "",
  });

  /* 🔹 Load tests on refresh */
  useEffect(() => {
    const savedTests = localStorage.getItem("labTests");
    if (savedTests) {
      setTests(JSON.parse(savedTests));
    }
  }, []);

  /* 🔹 Save tests when updated */
  useEffect(() => {
    localStorage.setItem("labTests", JSON.stringify(tests));
  }, [tests]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTests([...tests, formData]);
    setFormData({ testName: "", price: "", category: "" });
  };

  return (
    <div className="page">
      <h1>Lab Tests</h1>

      {/* ADD LAB TEST */}
      <div className="page-box">
        <h3>Add Lab Test</h3>

        <form className="form" onSubmit={handleSubmit}>
          <input
            name="testName"
            placeholder="Test Name"
            value={formData.testName}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            placeholder="Price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option>Blood</option>
            <option>Radiology</option>
            <option>Scanning</option>
            <option>Other</option>
          </select>

          <button className="primary-btn">Add Test</button>
        </form>
      </div>

      {/* TEST LIST */}
      <div className="page-box">
        <h3>Available Tests</h3>

        {tests.length === 0 ? (
          <p>No lab tests added yet</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Test Name</th>
                  <th>Category</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {tests.map((t, index) => (
                  <tr key={index}>
                    <td>{t.testName}</td>
                    <td>{t.category}</td>
                    <td>₹ {t.price}</td>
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

export default LabTests;