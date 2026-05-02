import { Routes, Route } from "react-router-dom";
import Login from "./components/login";
import { SocketProvider } from "./providers/Socket";
import RoomEditor from "./components/RoomEditor/RoomEditor";

function App() {
  return (
    <SocketProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/room/:roomid" element={<RoomEditor />} />
      </Routes>
    </SocketProvider>
  );
}

export default App;
