import axios from "axios";

export const signUp = async (email, name, num, pw) =>
    axios.post("/auth/sign-up", {
        email: email,
        nickname: name,
        number: num,
        passwordKey: pw,
    });

export const signIn = async (id, pw) =>
    await axios.post(`/auth/sign-in?id=${id}&password=${pw}`);
