import { lazy } from "react";
import SiteLayout from "../components/layout/SiteLayout";
import Home from "../pages/Home/Home";

// Home is in the main bundle for the fastest first paint; other pages load on demand.
const About = lazy(() => import("../pages/About/About"));
const Courses = lazy(() => import("../pages/Courses/Courses"));
const Faculty = lazy(() => import("../pages/Faculty/Faculty"));
const Events = lazy(() => import("../pages/Events/Events"));
const Admissions = lazy(() => import("../pages/Admissions/Admissions"));
const Contact = lazy(() => import("../pages/Contact/Contact"));
const Products = lazy(() => import("../pages/Products/Products"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound"));

export const routes = [
  {
    element: <SiteLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "courses", element: <Courses /> },
      { path: "faculty", element: <Faculty /> },
      { path: "events", element: <Events /> },
      { path: "admissions", element: <Admissions /> },
      { path: "contact", element: <Contact /> },
      { path: "products", element: <Products /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
