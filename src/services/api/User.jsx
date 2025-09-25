import axios from "axios";

export const getUser = (id, token) =>
    axios.get(`/user/${id}`, {
        headers: {"Authorization": `Bearer ${token}`},
    });
