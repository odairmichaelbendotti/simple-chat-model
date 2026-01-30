import { createBrowserRouter } from "react-router";
import ChatRoom from "./pages/ChatRoom";
import ChatLogin from "./pages/ChatLogin";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ChatLogin />,
  },
  {
    path: "/chat",
    element: <ChatRoom />,
  },
]);
