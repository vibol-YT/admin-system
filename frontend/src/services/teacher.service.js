import api from "./api";

const teacherService = {
  getAll: async () => {
    const res = await api.get("/teachers");

    console.log("API RESPONSE:", res.data);

    return res.data?.data || res.data || [];
  },

  create: async (data) => {
    const res = await api.post("/teachers", data);
    console.log("API RESPONSE:", res.data);
    return res.data;
  },

  update: async (id, data) => {
    const res = await api.put(`/teachers/${id}`, data);
    console.log("API RESPONSE:", res.data);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/teachers/${id}`);
    console.log("API RESPONSE:", res.data);
    return res.data;
  },
};

export default teacherService;