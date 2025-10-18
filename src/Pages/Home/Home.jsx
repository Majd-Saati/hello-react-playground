import { useEffect, useState, useRef } from "react";
import useHeaders from "../../hooks/useHeaders";
import {
  useGetImagesQuery,
  useGetServicesQuery,
} from "../../redux/RtkSlices/servicesSlice";
import AboutUs from "../../components/AboutUs/AboutUs";
import LatestNews from "../News/LatestNews/LatestNews";
import { useGetlatestNewsQuery } from "../../redux/RtkSlices/newsSlice";
import ScrfServices from "../Services/scrfServices";
import ImgCarousel from "../../components/ImageCarousel/ImgCarousel";
import { useDispatch, useSelector } from "react-redux";
import Calender from "../../components/Calender/Calender";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import { setInfo, setServices, setStatistics, setWinners, setWinners2 } from "../../redux/RtkSlices/dataSlice";
import Layout from "../../Layout/MainLayout";
import { useGetInfoQuery, useGetStatisticsQuery } from "../../redux/RtkSlices/racesSlice";

const Home = () => {
  const headers = useHeaders();
  const dispatch = useDispatch();
  const [showContent, setShowContent] = useState(false);

  // Using queries with automatic caching
  const { data, isLoading: isLoadingServices } = useGetServicesQuery({ headers });
  const { data: latestNews, isLoading: isLoadingLatestNews } = useGetlatestNewsQuery({ headers });
  const { data: info, isLoading: isLoadingInfo } = useGetInfoQuery({ headers });
  const { data: sliderimgs, isLoading: isLoadingsliderimgs } = useGetImagesQuery({ headers });
  const { data: statistics, isLoading: isLoadingStatistics } = useGetStatisticsQuery({ headers });

  const { services } = useSelector((state) => state.dataSlice);

  useEffect(() => {
    if (data?.items) {
      dispatch(setServices(data.items));
      setTimeout(() => setShowContent(true), 100);
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (info?.items) {
      const who = info.items.find((item) => item.title === "who are we");
      const vision = info.items.find((item) => item.title === "vision");
      const goal = info.items.find((item) => item.title === "goal");
      const hours = info.items.find((item) => item.title === "business hour");
      const address = info.items.find((item) => item.title === "address");
      const numbers = info.items.find((item) => item.title === "contact number");

      dispatch(setInfo({who, vision, goal, hours, address, numbers}));
      dispatch(setWinners2(info.items));
    }
  }, [info, dispatch]);

  useEffect(() => {
    if (statistics) {
      dispatch(setStatistics(statistics));
    }
  }, [statistics, dispatch]);

  let isPageLoading =
    isLoadingServices ||
    !data?.items ||
    isLoadingLatestNews ||
    isLoadingInfo ||
    isLoadingsliderimgs ||
    isLoadingStatistics;

  return (
    <>
      <LogoSpinner isVisible={isPageLoading} />
      {!isPageLoading && showContent && (
        <Layout info={info}>
          <ImgCarousel sliderimgs={sliderimgs} />
          <ScrfServices services={services} />
          <AboutUs info={info} />
          <Calender events={latestNews} />
          <LatestNews latestNews={latestNews} />
        </Layout>
      )}
    </>
  );
};

export default Home;
