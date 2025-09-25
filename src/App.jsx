// import logo from "./logo.svg";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
// import "./assets/global.css"

import Board from "./pages/Board/Board";
import Chat from "./pages/Chat/Chat";
import Main from "./pages/Main/Main";
import MyProfile from "./pages/MyPage/MyProfile";
import Search from "./pages/Search/Search";
import CommonTestPage from "./pages/Test/CommonTestPage";
import Create from "./pages/Create/Create";
import Detail from "./pages/detail/Detail";
import SignUp from "./pages/auth/SignUp";
import SignIn from "./pages/auth/SignIn";
import List from "./pages/List/List";
import ChatPage from "./pages/Chat/page/ChatPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route excat path="/" element={<Main />} />
          <Route path="/Board" element={<Board />} />
          <Route path="/Chat" element={<Chat />} />
          <Route path="/ChatPage/:roomId" element={<ChatPage />} />
          <Route path="/Main" element={<Main />} />
          <Route path="/MyProfile" element={<MyProfile />} />
          <Route path="/Search" element={<Search />} />
          <Route path="/test" element={<CommonTestPage />} />
          <Route path="/Create" element={<Create />} />
          <Route path="/Detail" element={<Detail />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/category/:id" element={<List />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
