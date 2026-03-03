import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from "react-router-dom"; // 1. Added useNavigate
import { useEffect, useState } from "react";
import axios from "axios";
import "./home.css";

const Home = () => {
  const navigate = useNavigate(); // 2. Initialize navigate
  const [summary, setSummary] = useState({
    totalPatients: 0,
    totalTests: 0,
    totalRevenue: 0,
  });

  const [recentBills, setRecentBills] = useState([]);
  const [pendingPayments, setPendingPayments] = useState([]);

  // 3. Logout Handler Function
  const handleLogout = () => {
    localStorage.removeItem("token"); // Remove auth token
    localStorage.removeItem("username"); // Remove user info
    navigate("/"); // Redirect to Login page
  };

  useEffect(() => {
    // Backend integration logic...
  }, []);

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">🧪 Lab Billing</h2>

        <ul className="menu">
          <li className="active">
            <Link to="/home" className="link">Dashboard</Link>
          </li>
          <li>
            <Link to="/patients" className="link">Patients</Link>
          </li>
          <li>
            <Link to="/labtests" className="link">Tests</Link>
          </li>
          <li>
            <Link to="/bills" className="link">Billing</Link>
          </li>
        </ul>

        {/* 4. Link the button here */}
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>
      {/* Main Content */}
      <main className="main">
        <header className="header">
          <h1>Welcome to Lab Billing Management System</h1>
          <div className="admin">Admin ⌄</div>
        </header>

        {/* Summary Cards */}
        <section className="cards">
          <div className="card">
            <h3>Total Patients</h3>
            <p>{summary.totalPatients}</p>
          </div>

          <div className="card">
            <h3>Total Tests</h3>
            <p>{summary.totalTests}</p>
          </div>

          <div className="card">
            <h3>Total Revenue</h3>
            <p>₹{summary.totalRevenue}</p>
          </div>
        </section>

        {/* Tables */}
        <section className="tables">
          <div className="table-box">
            <h3>Recent Bills</h3>
            <table>
              <thead>
                <tr>
                  <th>Bill ID</th>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentBills.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>
                      No recent bills
                    </td>
                  </tr>
                ) : (
                  recentBills.map((bill) => (
                    <tr key={bill.id}>
                      <td>{bill.id}</td>
                      <td>{bill.patient_name}</td>
                      <td>{bill.date}</td>
                      <td>₹{bill.amount}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="table-box">
            <h3>Pending Payments</h3>
            <table>
              <thead>
                <tr>
                  <th>Patient:3</th>
                  <th>Due Date</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {pendingPayments.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ textAlign: "center" }}>
                      No pending payments
                    </td>
                  </tr>
                ) : (
                  pendingPayments.map((payment) => (
                    <tr key={payment.id}>
                      <td>{payment.patient_name}</td>
                      <td>{payment.due_date}</td>
                      <td className="green">₹{payment.balance}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Charts */}
        <section className="charts">
          <div className="chart-box">Revenue Overview</div>
          <div className="chart-box">Test Statistics</div>
        </section>
      </main>
    </div>
  );
};

export default Home;