import LandingPage from "../pages/Landing";
import About from "../pages/About";

export const PageRoutes = [
  {
    path: "/",
    element: <LandingPage/>
  },
  {
    path: "/about",
    element: <About/>
  },
];
