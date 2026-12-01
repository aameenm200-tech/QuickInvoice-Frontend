import axios from "axios";

const API = axios.create({
  baseURL: "https://quickinvoice-backend-dobi.onrender.com/"
});

export default API;