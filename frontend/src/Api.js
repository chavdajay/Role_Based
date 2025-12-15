import axios from "axios";
import { handleError } from "./utils";
import { getToken } from "./utils/auth";

const getHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
  "Content-Type": "multipart/form-data",
});

export const createBlog = async (blog) => {
  try {
    const response = await axios.post(
      `${process.env.REACT_APP_API_BASE_URL}blog/create`,
      blog,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err) {
    return handleError("Error creating blog...");
  }
};

export const fetchBlog = async () => {
  try {
    const response = await axios.get(
      `${process.env.REACT_APP_API_BASE_URL}blog/get`,
      { headers: getHeaders() }
    );
    return response.data.data;
  } catch (err) {
    return handleError("Error fetching blogs...");
  }
};

export const updateUsers = async (id, blog) => {
  try {
    const response = await axios.put(
      `${process.env.REACT_APP_API_BASE_URL}blog/update/${id}`,
      blog,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err) {
    return handleError("Error updating blog...");
  }
};

export const deleteUsers = async (id) => {
  try {
    const response = await axios.delete(
      `${process.env.REACT_APP_API_BASE_URL}blog/delete/${id}`,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err) {
    return handleError("Error deleting blog...");
  }
};
