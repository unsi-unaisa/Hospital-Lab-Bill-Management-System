import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export const getPatients = () => API.get("patients/");
export const createPatient = (data) => API.post("patients/", data);

export const getLabTests = () => API.get("labtests/");
export const createLabTest = (data) => API.post("labtests/", data);

export const getBills = () => API.get("bills/");
export const createBill = (data) => API.post("bills/", data);


// token login
fetch("http://127.0.0.1:8000/api/login/", {
  method: "GET", // or POST
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Token 11327e8182bd38e763fed7f29ac81ad8d93b6597"
  },
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));


// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000/",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export const loginUser = async (username, password) => {
//   try {
//     const response = await API.post("api-token-auth/", { username, password });
//     const token = response.data.token;
//     localStorage.setItem("token", token);
//     console.log("Logged in! Token:", token);
//     return token;
//   } catch (error) {
//     console.error("Login failed:", error.response?.data || error.message);
//     throw error;
//   }
// };