import axios from "axios";

const API = axios.create({
  baseURL: "https://found-0r0h.onrender.com/api"
});

export default API;