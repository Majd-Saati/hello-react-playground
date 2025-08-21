import React, { useEffect, useMemo, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { Trophy, Timer, Target, Flag } from "lucide-react";
import {
  useGetAgeMutation,
  useGetRacesMutation,
  useGetRoundsMutation,
  useGetRunsMutation,
  useGetSexMutation,
  useGetWinnersMutation,
} from "../../redux/RtkSlices/racesSlice";
import useHeaders from "../../hooks/useHeaders";
import Select from "react-select";
import {
  Box,
  Chip,
  CircularProgress,
  Grid,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import PortalRoundsTable from "./ResultsRoundsTable";
import { customStyles, dataAosDuration } from "../../util/util";
import { setPortalRounds, setWinners } from "../../redux/RtkSlices/dataSlice";
import Layout from "../../Layout/MainLayout";
import { toast } from "react-hot-toast";
import ResultsRoundsTable from "./ResultsRoundsTable";
import Heading from "../../components/Heading/Heading";
import "./EnhancedRaces.css";

const EnhancedRaces = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const headers = useHeaders();
  const { t, i18n } = useTranslation();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  let isEn = i18n.language === "en";
  const [racesInfo, setRacesInfo] = useState([]);
  const [selectedRaceId, setSRaceId] = useState(null);
  const [sex, setSex] = useState([]);
  const [age, setAge] = useState([]);
  const [type, setType] = useState("");
  const [selectedAge, setSelectedAge] = useState("");
  const [selectedSex, setSelectedSex] = useState("");
  const [selectedCat, setSelectedCategory] = useState("");

  // Statistics data
  const stats = [
    { number: 25, label: t("Active Races"), icon: Flag },
    { number: 150, label: t("Participants"), icon: Trophy },
    { number: 12, label: t("Categories"), icon: Target },
    { number: 5, label: t("Minutes Best Time"), icon: Timer },
  ];

  useEffect(() => {
    dispatch(setPortalRounds([]));
  }, []);

  const columns = useMemo(
    () => [
      {
        Header: t("Name"),
        accessor: isEn ? "name" : "name_bl",
      },
      {
        Header: t("Start Date"),
        accessor: "start_date",
      },
      {
        Header: t("End Date"),
        accessor: "end_date",
      },
      {
        Header: t("Type"),
        accessor: isEn ? "type_formatted" : "type_formatted_bl",
      },
      {
        Header: t("Age"),
        accessor: isEn ? "camel_age_formatted" : "camel_age_formatted_bl",
      },
      {
        Header: t("Sex"),
        accessor: isEn
          ? "round_camel_sex_formatted"
          : "round_camel_sex_formatted_bl",
      },
      {
        Header: t("Total Camel Number"),
        accessor: "total_camel_number",
      },
      {
        Header: t("Camel Numbers Per User"),
        accessor: "camel_numbers_per_user",
      },
    ],
    [t]
  );

  const winnersColumns = useMemo(
    () => [
      {
        Header: t("Name"),
        accessor: isEn ? "winner_name" : "winner_name_bl",
      },
      {
        Header: t("Camel"),
        accessor: isEn ? "camel_name" : "camel_name",
      },
      {
        Header: t("Rank"),
        accessor: "rank",
      },
      {
        Header: t("Trainer"),
        accessor: isEn ? "trainer_name" : "trainer_name",
      },
      {
        Header: t("Prize"),
        accessor: "prize",
      },
      {
        Header: t("Timing"),
        accessor: "timing",
      },
      {
        Header: t("Speed"),
        accessor: "speed",
      },
    ],
    [t]
  );

  // Options
  const typeOptions = [
    { label: t("Open category"), value: "O" },
    { label: t("General category"), value: "G" },
  ];

  const RoundsOptions = sex?.map((item) => {
    return {
      label: item.value,
      value: item.key,
    };
  });

  const sexOptions = sex?.map((item) => {
    return {
      label: item.value,
      value: item.key,
    };
  });

  const ageOptions = age?.map((item) => {
    return {
      label: item.value,
      value: item.key,
    };
  });

  const racesOptions =
    racesInfo &&
    racesInfo?.map((item) => {
      return {
        label: isEn ? item.name : item.name_bl,
        value: item.id,
      };
    });

  // Queries
  const [getRaces, { data, isLoading: racesLoading, status }] =
    useGetRacesMutation();
  const [
    getSex,
    {
      data: sexData,
      isLoading: sexLoading,
      status: sexStatus,
    },
  ] = useGetSexMutation();
  const [
    getAge,
    {
      data: ageData,
      isLoading: ageLoading,
      status: ageStatus,
    },
  ] = useGetAgeMutation();
  const [
    getRounds,
    {
      data: RoundsData,
      isLoading: RoundsLoading,
      status: RoundsStatus,
    },
  ] = useGetRoundsMutation();

  const [
    getRuns,
    {
      data: RunsData,
      isLoading: RunsLoading,
      status: RunsStatus,
    },
  ] = useGetRunsMutation();
  const { portalRounds, winners } = useSelector((state) => state.dataSlice);

  const [
    getWinners,
    {
      data: winnersData,
      isLoading: winnersLoading,
      status: winnersStatus,
    },
  ] = useGetWinnersMutation();

  // Effects - preserving all original logic
  useEffect(() => {
    const fetchData = async () => {
      await getRaces({ headers: headers });
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (status === "fulfilled") setRacesInfo(data?.items);
    if (status === "rejected") toast.error(t("Failed to load races"));
  }, [status]);

  useEffect(() => {
    if (sexStatus === "fulfilled") setSex(sexData?.items);
    if (status === "rejected") toast.error(t("Failed to load camel sex"));
  }, [sexStatus]);

  useEffect(() => {
    if (ageStatus === "fulfilled") setAge(ageData?.items);
    if (status === "rejected") toast.error(t("Failed to load camel age"));
  }, [ageStatus]);

  useEffect(() => {
    if (RoundsStatus === "fulfilled")
      dispatch(setPortalRounds(RoundsData?.items));
    if (status === "rejected") toast.error(t("Failed to load rounds"));
  }, [RoundsStatus]);

  useEffect(() => {
    if (winnersStatus === "fulfilled") dispatch(setWinners(winnersData?.items));
    if (winnersStatus === "rejected") toast.error(t("Failed to load rounds"));
  }, [winnersStatus]);

  useEffect(() => {
    return () => {
      dispatch(setWinners([]));
      dispatch(setPortalRounds([]));
    };
  }, []);

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  // Animated counter component
  const AnimatedCounter = ({ number, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);

    useEffect(() => {
      let startTime;
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / duration;
        
        if (progress < 1) {
          setCount(Math.floor(number * progress));
          requestAnimationFrame(animate);
        } else {
          setCount(number);
        }
      };
      requestAnimationFrame(animate);
    }, [number, duration]);

    return <span ref={countRef}>{count}</span>;
  };

  if (racesLoading) {
    return <LogoSpinner />;
  }

  return (
    <Layout>
      <div className="enhanced-races">
        {/* Hero Section */}
        <motion.section 
          ref={heroRef}
          className="races-hero"
          style={{ y, opacity }}
        >
          <div className="hero-background">
            <div className="hero-pattern"></div>
            
            {/* Floating Elements */}
            <motion.div
              className="floating-elements"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="floating-element" style={{ top: "15%", left: "10%" }}>
                <Trophy size={28} />
              </div>
              <div className="floating-element" style={{ top: "25%", right: "15%" }}>
                <Timer size={24} />
              </div>
              <div className="floating-element" style={{ bottom: "30%", left: "20%" }}>
                <Flag size={26} />
              </div>
              <div className="floating-element" style={{ bottom: "15%", right: "25%" }}>
                <Target size={22} />
              </div>
            </motion.div>
          </div>

          <div className="hero-content">
            <motion.div
              className="hero-icon"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Trophy size={80} />
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t("Race Results and Highlights")}
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t("Track Your Race Performance")}
            </motion.p>
          </div>
        </motion.section>

        {/* Statistics Section */}
        <section className="stats-section">
          <div className="container">
            <motion.div 
              className="stats-grid"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 10,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
                  }}
                >
                  <div className="stat-icon">
                    <stat.icon size={28} />
                  </div>
                  <div className="stat-number">
                    <AnimatedCounter number={stat.number} />
                    {stat.number > 10 ? "+" : ""}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Search Section */}
        <section className="search-section">
          <div className="container">
            <motion.div
              className="search-container"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="search-wrapper">
                <Grid
                  container
                  spacing={isLargeScreen ? 3 : 2}
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <Grid item xs={6} lg={2}>
                    <Typography variant="body2" className="select-label">
                      {t("Event")}
                    </Typography>
                    <Select
                      styles={customStyles}
                      options={racesOptions}
                      placeholder={t("Event")}
                      onChange={(selected) => {
                        setSRaceId(selected.value);
                      }}
                    />
                  </Grid>
                  <Grid item xs={6} lg={2}>
                    <Typography variant="body2" className="select-label">
                      {t("Type")}
                    </Typography>
                    <Select
                      styles={customStyles}
                      options={typeOptions}
                      placeholder={t("Type")}
                      onChange={(selected) => {
                        selected.value === "G" ? setType("G") : setType("O");
                        setType(selected.value);
                        getSex({
                          headers: headers,
                          selectedRaceId,
                          type: selected.value,
                        });
                      }}
                    />
                  </Grid>
                  <Grid item xs={6} lg={2}>
                    <Typography variant="body2" className="select-label">
                      {t("Sex")}
                    </Typography>
                    {sexLoading ? (
                      <CircularProgress size={20} sx={{ color: "#fff" }} />
                    ) : (
                      <Select
                        styles={customStyles}
                        options={sexOptions}
                        placeholder={t("Sex")}
                        onChange={(selected) => {
                          setSelectedSex(selected.value);
                          getAge({
                            headers: headers,
                            selectedRaceId,
                            type,
                            sex: selected.value,
                          });
                        }}
                      />
                    )}
                  </Grid>
                  <Grid item xs={6} lg={2}>
                    <Typography variant="body2" className="select-label">
                      {t("Age")}
                    </Typography>
                    {ageLoading ? (
                      <CircularProgress size={20} sx={{ color: "#fff" }} />
                    ) : (
                      <Select
                        styles={customStyles}
                        options={ageOptions}
                        placeholder={t("Age")}
                        onChange={(selected) => {
                          setSelectedAge(selected.value);
                        }}
                      />
                    )}
                  </Grid>

                  <Grid
                    item
                    xs={6}
                    lg={1}
                    display="flex"
                    flexDirection={"column"}
                    className="search-icon-container"
                  >
                    {RoundsLoading ? (
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        height="100%"
                        mt={{ xs: 2, lg: "2rem" }}
                      >
                        <CircularProgress size={20} sx={{ color: "#fff" }} />
                      </Box>
                    ) : (
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        height="100%"
                        mt={{ xs: 2, lg: "2rem" }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <SearchIcon
                            className="search-icon"
                            onClick={() =>
                              getRounds({
                                headers: headers,
                                selectedRaceId,
                                type,
                                sex: selectedSex,
                                age: selectedAge,
                              })
                            }
                          />
                        </motion.div>
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tables Section */}
        <section className="tables-section">
          <div className="container">
            {/* Portal rounds table */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Box my={3}>
                <Heading
                  title={t("Portal Rounds Overview")}
                  subTitle={t("Detailed information on all portal rounds")}
                />
              </Box>

              <ResultsRoundsTable
                data={portalRounds}
                columns={columns}
                dispatch={dispatch}
                getWinners={getWinners}
                selectedRaceId={selectedRaceId}
                headers={headers}
              />
            </motion.div>

            {/* Winners table */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Box my={3}>
                <Heading
                  title={t("Top Performers")}
                  subTitle={t("A list of the winning participants")}
                />
              </Box>
              <PortalRoundsTable data={winners} columns={winnersColumns} />
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default EnhancedRaces;