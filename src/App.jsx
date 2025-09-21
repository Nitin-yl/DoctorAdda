import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Doctors from "./Pages/Doctors";
import Contact from "./Pages/Contact";
import Otp from "./Pages/Otp";
import SigninFormDemo from "./components/signin-form-demo";
import SignupFormDemo from "./components/signup-form-demo";
import ForgotPassword from "./Pages/ForgetPassEmail";
import ForgetPassEmailOtp from "./Pages/ForgetPassEmailOtp";
import ResetPass from "./Pages/ResetPass";
import Appointment from "./Pages/Appointment";
import DoctorProfile from "./Pages/DoctorProfile"
import AppLayout from "./components/layouts/AppLayout";
import AuthLayout from "./components/layouts/AuthLayout";
import ErrorPage from "./Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "doctors", element: <Doctors /> },
      { path: "doctors/:id", element: <DoctorProfile /> },
      { path: "contact", element: <Contact /> },
      { path: "appointment", element: <Appointment /> },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "sign-in", element: <SigninFormDemo /> },
      { path: "sign-up", element: <SignupFormDemo /> },
      { path: "otp", element: <Otp /> },
      { path: "forget-password", element: <ForgotPassword /> },
      { path: "forget-otp", element: <ForgetPassEmailOtp /> },
      { path: "reset-pass", element: <ResetPass /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
