import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Patients from "./pages/Patients";
import Labtests from "./pages/Labtests";
import Bills from "./pages/Bills";
import Home from "./pages/Home";
import Login from "./pages/Login";


function App() {
  return (
    <BrowserRouter>
      <Routes>
       
        <Route path="/" element={<Login />} />
        
        {/* 2. Home is now at /home */}
        <Route path="/home" element={<Home />} />

        <Route path="/patients" element={<Patients />} />
        <Route path="/labtests" element={<Labtests />} />
        <Route path="/bills" element={<Bills />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
