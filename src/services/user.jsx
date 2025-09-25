const SET_USER = "user/SET_USER";
const DEL_USER = "user/DEL_USER";

export const setUser = (token, anony, name, id, email, self, grade, num) => ({
  type: SET_USER,
  token: token,
  anony: anony,
  name: name,
  id: id,
  email: email,
  self: self,
  grade: grade,
  num: num,
});
export const delUser = () => ({ type: DEL_USER });

// 초기값
const initialState = {
  token: "",
  anony: true,
  name: "",
  id: 0,
  email: "",
  self: "",
  grade: 0,
  num: 0,
  isLogin: false,
};

export default function user(state = initialState, action) {
  switch (action.type) {
    case SET_USER:
      return {
        token: action.token,
        anony: action.anony,
        name: action.name,
        id: action.id,
        email: action.email,
        self: action.self,
        grade: action.grade,
        num: action.num,
        isLogin: true,
      };
    case DEL_USER:
      return {
        token: "",
        anony: "",
        name: "",
        id: 0,
        email: "",
        self: "",
        grade: 0,
        num: 0,
        isLogin: false,
      };
    default:
      return state;
  }
}
