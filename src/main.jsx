import React, { useEffect, Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./redux/store.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import "./localization/index.jsx";

// Layout components (not lazy loaded as they're needed immediately)
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import LogoSpinner from "./components/LogoSpinner/LogoSpinner";

// Lazy loaded pages
const Home = lazy(() => import("./Pages/Home/Home.jsx"));
const EnhancedContactUs = lazy(() => import("./Pages/ContactUs/EnhancedContactUs.jsx"));
const Races = lazy(() => import("./Pages/Races/Races"));
const RacesProgramme = lazy(() => import("./Pages/RacesProgramme/RacesProgramme"));
const EnhancedNews = lazy(() => import("./Pages/News/EnhancedNews"));
const Article = lazy(() => import("./Pages/News/Article/Article"));
const EnhancedRegulations = lazy(() => import("./Pages/Regulations/EnhancedRegulations"));
const SwordOfPoints = lazy(() => import("./Pages/SwordOfPoints/SwordOfPoints"));
const NotFound = lazy(() => import("./Pages/NotFound/NotFound"));
const TrainerSeason = lazy(() => import("./Pages/TrainerSeason/TrainerSeason"));
const BestPhoto = lazy(() => import("./Pages/BestPhoto/BestPhoto"));
const BestContentCreator = lazy(() => import("./Pages/BestContentCreator/BestContentCreator"));
const BestMediaCoverage = lazy(() => import("./Pages/BestMediaCoverage/BestMediaCoverage"));
const CamelSeason = lazy(() => import("./Pages/CamelSeason/CamelSeason.jsx"));
const EnhancedAboutUs = lazy(() => import("./Pages/AboutsUs/EnhancedAboutUs.jsx"));

// Layout with <Outlet /> and scroll to top
const MainLayout = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div>
      <Header />
      <Suspense fallback={<LogoSpinner />}>
        <Outlet />
      </Suspense>
      <Footer />
    </div>
  );
};

const routerBasename =
  import.meta.env.BASE_URL === "/"
    ? "/"
    : import.meta.env.BASE_URL.replace(/\/$/, "");

// Router configuration
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "contact", element: <EnhancedContactUs /> },
        { path: "races/results", element: <Races /> },
        { path: "races/programme", element: <RacesProgramme /> },
        { path: "news", element: <EnhancedNews /> },
        { path: "news/:articleId", element: <Article /> },
        { path: "regulations", element: <EnhancedRegulations /> },
        { path: "Sword-of-points", element: <SwordOfPoints /> },
        { path: "about-us", element: <EnhancedAboutUs /> },
        { path: "trainer-of-the-season", element: <TrainerSeason /> },
        { path: "camel-of-the-season", element: <CamelSeason /> },
        { path: "best-photo", element: <BestPhoto /> },
        { path: "best-content-creator", element: <BestContentCreator /> },
        { path: "best-media-coverage", element: <BestMediaCoverage /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ],
  { basename: routerBasename }
);

// Initialize AOS
AOS.init({ once: true });

// Mount React app
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RouterProvider router={router} />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
