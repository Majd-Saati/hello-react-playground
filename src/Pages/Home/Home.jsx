import { useEffect, useState, useRef } from "react";
import useHeaders from "../../hooks/useHeaders";
import {
  useGetImagesMutation,
  useGetServicesMutation,
} from "../../redux/RtkSlices/servicesSlice";
import AboutUs from "../../components/AboutUs/AboutUs";
import LatestNews from "../News/LatestNews/LatestNews";
import { useGetlatestNewsMutation } from "../../redux/RtkSlices/newsSlice";
import ScrfServices from "../Services/scrfServices";
import ImgCarousel, {
  preloadHeroImages,
} from "../../components/ImageCarousel/ImgCarousel";
import { useDispatch, useSelector } from "react-redux";
import Calender from "../../components/Calender/Calender";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import { setInfo, setServices, setStatistics, setWinners, setWinners2 } from "../../redux/RtkSlices/dataSlice";
import Layout from "../../Layout/MainLayout";
import { useGetInfoMutation, useGetStatisticsMutation } from "../../redux/RtkSlices/racesSlice";

const Home = () => {
  const headers = useHeaders();
  const dispatch = useDispatch();
  const [isDataFetched, setIsDataFetched] = useState(false);
  const [isHeroReady, setIsHeroReady] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const hasFetchedData = useRef(false);

  const [getServices, { data, isLoading: isLoadingServices, status }] =
    useGetServicesMutation();
  const [getlatestNews, { data: latestNews, isLoading: isLoadingLatestNews }] =
    useGetlatestNewsMutation();
  const [getInfo, { data: info, isLoading: isLoadingInfo,status:infoStatus }] =
    useGetInfoMutation();
  const [getImages, { data: sliderimgs, isLoading: isLoadingsliderimgs }] =
    useGetImagesMutation();
  const [getStatistics, { data: statistics, isLoading: isLoadingStatistics,status:statisticsStatus }] =
    useGetStatisticsMutation();

  const { services } = useSelector((state) => state.dataSlice);
  useEffect(() => {
    if (hasFetchedData.current) return; // Prevent duplicate calls
    
    const fetchData = async () => {
      hasFetchedData.current = true;
      await Promise.all([
        getServices({ headers }),
        getlatestNews({ headers }),
        getInfo({ headers }),
        getImages({ headers }),
        getStatistics({ headers }),
        preloadHeroImages().then(() => setIsHeroReady(true)),
      ]);
    };
    fetchData();
  }, []); // Empty dependency array to run only once on mount

  useEffect(() => {
    if (status === "fulfilled") {
      dispatch(setServices(data?.items));
      setIsDataFetched(true);
    }
  }, [status, data, dispatch]);

  useEffect(() => {
    if (infoStatus === "fulfilled") {
      const who = info?.items?.find((item) => item.title === "who are we");
      const vision = info?.items?.find((item) => item.title === "vision");
      const goal = info?.items?.find((item) => item.title === "goal");
      const hours = info?.items?.find((item) => item.title === "business hour");
      const address = info?.items?.find((item) => item.title === "address");
      const numbers = info?.items?.find((item) => item.title === "contact number");

      dispatch(setInfo({who,vision,goal, hours, address, numbers }));
      
      // Store all winners/awards data
      dispatch(setWinners2(info?.items || []));
    }
  }, [infoStatus, info, dispatch]);

  useEffect(() => {
    if (statisticsStatus === "fulfilled") {
      dispatch(setStatistics(statistics));
    }
  }, [statisticsStatus, statistics, dispatch]);

  const isPageLoading =
    isLoadingServices ||
    !isDataFetched ||
    !isHeroReady ||
    isLoadingLatestNews ||
    isLoadingInfo ||
    isLoadingsliderimgs ||
    isLoadingStatistics;

  useEffect(() => {
    if (isPageLoading) {
      setShowContent(false);
      return undefined;
    }

    const timer = setTimeout(() => setShowContent(true), 80);
    return () => clearTimeout(timer);
  }, [isPageLoading]);

  return (
    <>
      <LogoSpinner isVisible={isPageLoading || !showContent} />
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
