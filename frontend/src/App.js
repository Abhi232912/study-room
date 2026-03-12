import { createRef, useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import Profile from "./components/Profile";
import ChatBot from "./components/ChatBot";
import LiveChat from "./components/LiveChat";
import Conversation from "./components/Conversation";
import TodoList from "./components/TodoList";

import Games from "./components/Games";
import SkillLearn from "./components/SkillLearn";
import Students from "./components/Students";
import Requests from "./components/Requests";
import Connections from "./components/Connections";

import StudyRoom from "./components/StudyRoom";
import RoomChat from "./components/RoomChat";

function App() {

  const [currentPage, setCurrentPage] = useState("register");
  const [currentUser, setCurrentUser] = useState(null);
   const [acceptedUser, setAcceptedUser] = useState(null);
     const [currentRoom, setCurrentRoom] = useState("");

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

       
      {currentPage==="skill"&&(
        <SkillLearn setCurrentPage={setCurrentPage} />
      )}
       {currentPage==="game"&&(
        <Games setCurrentPage={setCurrentPage} />
      )}

       {currentPage === "students" && (
  <Students setCurrentPage={setCurrentPage} />
)}
{currentPage === "requests" && (
  <Requests setCurrentPage={setCurrentPage}/>
)}


{currentPage === "connections" && (
  <Connections setCurrentPage={setCurrentPage}/>
)}

{currentPage === "studyroom" && (
        <StudyRoom
          setCurrentPage={setCurrentPage}
          setCurrentRoom={setCurrentRoom} // pass setter
        />
      )}

      {currentPage === "roomchat" && (
        <RoomChat
          room={currentRoom} // selected room
          setCurrentPage={setCurrentPage}
          currentUser={currentUser?.name || "Anonymous"}
        />
      )}

    </>

  );

}

export default App;