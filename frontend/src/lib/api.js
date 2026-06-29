import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const subscribeNewsletter = async (email) => {
  const { data } = await axios.post(`${API}/newsletter`, { email });
  return data;
};

export const requestDemo = async (payload) => {
  const { data } = await axios.post(`${API}/demo`, payload);
  return data;
};
