import "./App.css";
import { HeroUIProvider } from "@heroui/react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Feed from "./Pages/Feed";
import Profile from "./Pages/Profile";
import AuthLayout from "./layouts/AuthLayout";
import Signin from "./Pages/Signin";
import Signup from "./Pages/Signup";
import NotFound from "./Pages/NotFound";
import { ToastProvider } from "@heroui/toast";
import ProtecteRoutes from "./routes/ProtecteRoutes";
import GuestRoute from "./routes/GuestRoute";
import AuthContextProvider from "./contexts/authContext";
import PostDetails from "./Pages/PostDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <ProtecteRoutes>
            <Feed />
          </ProtecteRoutes>
        ),
      },
      {
        path: "Profile",
        element: (
          <ProtecteRoutes>
            <Profile />
          </ProtecteRoutes>
        ),
      },
      {
        path: ":postId",
        element: (
          <ProtecteRoutes>
            <PostDetails />
          </ProtecteRoutes>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "signin",
        element: (
          <GuestRoute>
            <Signin />
          </GuestRoute>
        ),
      },
      {
        path: "signup",
        element: (
          <GuestRoute>
            <Signup />
          </GuestRoute>
        ),
      },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

function App() {
  return (
    <AuthContextProvider>
      <HeroUIProvider>
        <ToastProvider placement="top-center" />
        <RouterProvider router={router} />
      </HeroUIProvider>
    </AuthContextProvider>
  );
}

export default App;
