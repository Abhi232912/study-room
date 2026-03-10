import { createRef, useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import Profile from "./components/Profile";
import ChatBot from "./components/ChatBot";
import LiveChat from "./components/LiveChat";
import Conversation from "./components/Conversation";
import TodoList from "./components/TodoList";
import StudyRoom from "./components/StudyRoom";
import Games from "./components/Games";
import SkillLearn from "./components/SkillLearn";

function App() {

  const [currentPage, setCurrentPage] = useState("register");
  const [currentUser, setCurrentUser] = useState(null);
   const [acceptedUser, setAcceptedUser] = useState(null);

  return (

    <>

      {currentPage === "register" && (
        <Register setCurrentPage={setCurrentPage} />
      )}

      {currentPage === "login" && (
        <Login
          setCurrentPage={setCurrentPage}
          setCurrentUser={setCurrentUser}
        />
      )}

      {currentPage === "home" && (
        <Home setCurrentPage={setCurrentPage} />
      )}

      {currentPage === "profile" && (
        <Profile
          setCurrentPage={setCurrentPage}
          currentUser={currentUser}
        />
      )}

      {/* ChatBot Page */}
      {currentPage === "chatbot" && (
        <ChatBot setCurrentPage={setCurrentPage} />
      )}
      {currentPage === "livechat" && (
        <LiveChat
          setCurrentPage={setCurrentPage}
          setAcceptedUser={setAcceptedUser}  
        />
      )}
       {currentPage === "conversation" && (
        <Conversation
          acceptedUser={acceptedUser}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentPage==="todolist" &&(
        <TodoList setCurrentPage={setCurrentPage}
              />
      )}

       {currentPage==="studyroom" &&(
        <StudyRoom setCurrentPage={setCurrentPage}
             />
      )}
      {currentPage==="skill"&&(
        <SkillLearn setCurrentPage={setCurrentPage} />
      )}
       {currentPage==="game"&&(
        <Games setCurrentPage={setCurrentPage} />
      )}



    </>

  );

}

export default App;