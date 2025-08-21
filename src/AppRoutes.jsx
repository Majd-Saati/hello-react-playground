import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import EnhancedContactUs from "./Pages/ContactUs/EnhancedContactUs";
import Races from "./Pages/Races/Races";
import EnhancedRaces from "./Pages/Races/EnhancedRaces";
import EnhancedNews from "./Pages/News/EnhancedNews";
import RacesProgramme from "./Pages/RacesProgramme/RacesProgramme";
import NotFound from "./Pages/NotFound/NotFound";
import Article from "./Pages/News/Article/Article";
import EnhancedRegulations from "./Pages/Regulations/EnhancedRegulations";
import SwordOfPoints from "./Pages/SwordOfPoints/SwordOfPoints";
import AboutsUsPage from "./Pages/AboutsUs/AboutsUsPage";
import BestPhoto from "./Pages/BestPhoto/BestPhoto";
import BestContentCreator from "./Pages/BestContentCreator/BestContentCreator";
import BestMediaCoverage from "./Pages/BestMediaCoverage/BestMediaCoverage";
import TrainerSeason from "./Pages/TrainerSeason/TrainerSeason";
import CamelSeason from "./Pages/CamelSeason/CamelSeason";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<EnhancedContactUs />} />
      <Route path="/races/results" element={<EnhancedRaces />} />
      <Route path="/races/programme" element={<RacesProgramme />} />
      <Route path="/news" element={<EnhancedNews />} />
      <Route path="/news/:articleId" element={<Article />} />
      <Route path="/regulations" element={<EnhancedRegulations />} />
      <Route path="/Sword-of-points" element={<SwordOfPoints />} />
      <Route path="/about-us" element={<AboutsUsPage />} />
      <Route path="/trainer-of-the-season" element={<TrainerSeason />} />
      <Route path="/camel-of-the-season" element={<CamelSeason />} />
      <Route path="/best-photo" element={<BestPhoto />} />
      <Route path="/best-content-creator" element={<BestContentCreator />} />
      <Route path="/best-media-coverage" element={<BestMediaCoverage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
