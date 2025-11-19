import axios from "axios";
const BASE = "http://localhost:8000/api/v1/tasks";
export const getTasks = (params = "") =>
    axios.get(`${BASE}${params}`).then((res) => res.data);

export const createTask = (data) => axios.post(BASE, data).then((res) => res.data);

export const updateTask = (id, data) => axios.put(`${BASE}/${id}`, data).then((res) => res.data);

export const deleteTaskApi = (id) => axios.delete(`${BASE}/${id}`);
      