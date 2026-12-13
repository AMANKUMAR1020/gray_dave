import { createBrowserRouter } from "react-router";  // Fixed import
import App from "./App";
import Login from "./components/profile/Login";
import Signin from "./components/profile/Signin";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Login },
      { path: "login", Component: Login },
      { path: "signin", Component: Signin },  // Fixed typo: "sigin" → "signin"
    ],
  },
]);

export default router;
