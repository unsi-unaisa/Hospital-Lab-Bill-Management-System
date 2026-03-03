import { useState, useEffect } from "react";
import "./patient.css";

const Bills = () => {
  const [patients, setPatients] = useState([]);
  const [labTests, setLabTests] = useState([]);
  const [bills, setBills] = useState([]);

  const [formData, setFormData] = useState({
    patientName: "",
    selectedTests: [],
    total: 0,
  });

  /* 🔹 Load data on refresh */
  useEffect(() => {
    const savedPatients = JSON.parse(localStorage.getItem("patients")) || [];
    const savedTests = JSON.parse(localStorage.getItem("labTests")) || [];
    const savedBills = JSON.parse(localStorage.getItem("bills")) || [];

    setPatients(savedPatients);
    setLabTests(savedTests);
    setBills(savedBills);
  }, []);

  /* 🔹 Save bills */
  useEffect(() => {
    localStorage.setItem("bills", JSON.stringify(bills));
  }, [bills]);

  const handlePatientChange = (e) => {
    setFormData({ ...formData, patientName: e.target.value });
  };

  const handleTestChange = (e) => {
    const testName = e.target.value;

    let updatedTests;
    if (formData.selectedTests.includes(testName)) {
      updatedTests = formData.selectedTests.filter((t) => t !== testName);
    } else {
      updatedTests = [...formData.selectedTests, testName];
    }

    // Calculate total
    const totalAmount = updatedTests.reduce((sum, test) => {
      const found = labTests.find((t) => t.testName === test);
      return sum + (found ? Number(found.price) : 0);
    }, 0);

    setFormData({
      ...formData,
      selectedTests: updatedTests,
      total: totalAmount,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setBills([
      ...bills,
      {
        patientName: formData.patientName,
        tests: formData.selectedTests,
        total: formData.total,
        date: new Date().toLocaleDateString(),
      },
    ]);

    setFormData({
      patientName: "",
      selectedTests: [],
      total: 0,
    });
  };

  return (
    <div className="page">
      <h1>Billing</h1>

      {/* CREATE BILL */}
      <div className="page-box">
        <h3>Create Bill</h3>

        <form className="form" onSubmit={handleSubmit}>
          {/* Patient */}
          <select
            value={formData.patientName}
            onChange={handlePatientChange}
            required
          >
            <option value="">Select Patient</option>
            {patients.map((p, i) => (
              <option key={i} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Empty cell for grid balance */}
          <div></div>

          {/* Tests */}
          <div className="tests">
            <label><strong>Select Tests</strong></label>
            {labTests.map((test, index) => (
              <div key={index} className="checkbox">
                <input
                  type="checkbox"
                  value={test.testName}
                  checked={formData.selectedTests.includes(test.testName)}
                  onChange={handleTestChange}
                />
                <span>
                  {test.testName} — ₹{test.price}
                </span>
              </div>
            ))}
          </div>

          {/* Total */}
          <input
            type="text"
            value={`Total Amount: ₹ ${formData.total}`}
            readOnly
          />

          <button className="primary-btn">Generate Bill</button>
        </form>
      </div>

      {/* BILL LIST */}
      <div className="page-box">
        <h3>Generated Bills</h3>

        {bills.length === 0 ? (
          <p>No bills generated yet</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Tests</th>
                  <th>Total</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {bills.map((b, index) => (
                  <tr key={index}>
                    <td>{b.patientName}</td>
                    <td>{b.tests.join(", ")}</td>
                    <td>₹ {b.total}</td>
                    <td>{b.date}</td>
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

export default Bills;