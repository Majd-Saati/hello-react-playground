import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./redux/store.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import "./localization/index.jsx";

// Pages
import Home from "./Pages/Home/Home";
import Races from "./Pages/Races/Races";
import RacesProgramme from "./Pages/RacesProgramme/RacesProgramme";
import News from "./Pages/News/News";
import Article from "./Pages/News/Article/Article";
import Regulations from "./Pages/Regulations/Regulations";
import SwordOfPoints from "./Pages/SwordOfPoints/SwordOfPoints";
import NotFound from "./Pages/NotFound/NotFound";
import AboutsUsPage from "./Pages/AboutsUs/AboutsUsPage.jsx";
import TrainerSeason from "./Pages/TrainerSeason/TrainerSeason";
import BestPhoto from "./Pages/BestPhoto/BestPhoto";
import BestContentCreator from "./Pages/BestContentCreator/BestContentCreator";
import BestMediaCoverage from "./Pages/BestMediaCoverage/BestMediaCoverage";
import CamelSeason from "./Pages/CamelSeason/CamelSeason.jsx";
import EnhancedContactUs from "./Pages/ContactUs/EnhancedContactUs.jsx";
import EnhancedRegulations from "./Pages/Regulations/EnhancedRegulations.jsx";
import EnhancedNews from "./Pages/News/EnhancedNews.jsx";

// Layout with <Outlet />
const MainLayout = () => {
  return (
    <div>
      {/* Header, Navbar, etc. */}
      <Outlet />
      {/* Footer */}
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
      { path: "about-us", element: <AboutsUsPage /> },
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
