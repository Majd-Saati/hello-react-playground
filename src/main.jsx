import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./redux/store.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import "./localization/index.jsx";

// Pages
import Home from "./Pages/Home/Home";
import EnhancedContactUs from "./Pages/ContactUs/EnhancedContactUs.jsx";
import Races from "./Pages/Races/Races";
import RacesProgramme from "./Pages/RacesProgramme/RacesProgramme";
import EnhancedNews from "./Pages/News/EnhancedNews";
import Article from "./Pages/News/Article/Article";
import EnhancedRegulations from "./Pages/Regulations/EnhancedRegulations";
import SwordOfPoints from "./Pages/SwordOfPoints/SwordOfPoints";
import NotFound from "./Pages/NotFound/NotFound";
import AboutsUsPage from "./Pages/AboutsUs/AboutsUsPage.jsx";
import TrainerSeason from "./Pages/TrainerSeason/TrainerSeason";
import BestPhoto from "./Pages/BestPhoto/BestPhoto";
import BestContentCreator from "./Pages/BestContentCreator/BestContentCreator";
import BestMediaCoverage from "./Pages/BestMediaCoverage/BestMediaCoverage";
import CamelSeason from "./Pages/CamelSeason/CamelSeason.jsx";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import EnhancedAboutUs from "./Pages/AboutsUs/EnhancedAboutUs.jsx";

// Layout with <Outlet /> and scroll to top
const MainLayout = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

// Router configuration
const router = createBrowserRouter([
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
]);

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
