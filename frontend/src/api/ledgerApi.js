import axiosClient from "./axiosClient";

export const getSummary = () => axiosClient.get("/summary/").then((r) => r.data);
export const getTransactions = (category = "all") => { const params = category !== "all" ? { category } : {}; return axiosClient.get("/transactions/", { params }).then((r) => r.data);};
export const getTransactionById = (id) => axiosClient.get(`/transactions/${id}/`).then((r) => r.data);
export const createTransaction = (payload) => axiosClient.post("/transactions/", payload).then((r) => r.data);
export const updateTransaction = (id, payload) =>axiosClient.put(`/transactions/${id}/`, payload).then((r) => r.data);
export const deleteTransaction = (id) => axiosClient.delete(`/transactions/${id}/`);
export const getGoals = () => axiosClient.get("/goals/").then((r) => r.data);
export const getGoalById = (id) => axiosClient.get(`/goals/${id}/`).then((r) => r.data);
export const createGoal = (payload) => axiosClient.post("/goals/", payload).then((r) => r.data);
export const updateGoal = (id, payload) => axiosClient.put(`/goals/${id}/`, payload).then((r) => r.data);
export const boostGoal = (id, amount = 1000) => axiosClient.post(`/goals/${id}/boost/`, { amount }).then((r) => r.data);
export const deleteGoal = (id) => axiosClient.delete(`/goals/${id}/`);
