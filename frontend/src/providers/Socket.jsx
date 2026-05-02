import React, { createContext, useContext, useMemo } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext({ socket: null });
export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

  const socket = useMemo(
    () =>
      io(BACKEND_URL, {
        autoConnect: true,
        withCredentials: true, // only if needed
        transports: ["websocket", "polling"],
      }),
    [BACKEND_URL]
  );

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};
