/* eslint-disable react/prop-types */
import { useTranslation } from "react-i18next";
import classes from "./Races.module.css";
import {
  useGetAgeMutation,
  useGetRacesMutation,
  useGetRoundsMutation,
  useGetRunsMutation,
  useGetSexMutation,
  useGetWinnersMutation,
} from "../../redux/RtkSlices/racesSlice";
import { useEffect, useMemo } from "react";
import useHeaders from "../../hooks/useHeaders";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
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
import { Trophy, Calendar, Users, Target, Search, Filter } from "lucide-react";
import PortalRoundsTable from "./ResultsRoundsTable";
import { customStyles, dataAosDuration } from "../../util/util";
import { setPortalRounds, setWinners } from "../../redux/RtkSlices/dataSlice";
import noData from "../../assets/images/noData.png";
import Layout from "../../Layout/MainLayout";
import { toast } from "react-hot-toast";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import ResultsRoundsTable from "./ResultsRoundsTable";
import Heading from "../../components/Heading/Heading";
// import AOS from "aos";
const Races = () => {
  // AOS.init();

  const dispatch = useDispatch();
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const headers = useHeaders();
  const { t, i18n } = useTranslation();
  let isEn = i18n.language === "en";
  const [racesInfo, setRacesInfo] = useState([]);
  const [selectedRaceId, setSRaceId] = useState(null);
  const [sex, setSex] = useState([]);
  const [age, setAge] = useState([]);
  const [type, setType] = useState("");
  const [selectedAge, setSelectedAge] = useState("");
  const [selectedSex, setSelectedSex] = useState("");
  const [selectedCat, setSelectedCategory] = useState("");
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
  // =========================================================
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
  // =========================================================
  // Queres
  const [getRaces, { data, isLoading: racesLoading, status }] =
    useGetRacesMutation();
  const [
    getSex,
    {
      data: sexData,
      isLoading: sexLoading,
      // error: sexError,
      status: sexStatus,
    },
  ] = useGetSexMutation();
  const [
    getAge,
    {
      data: ageData,
      isLoading: ageLoading,
      // error: ageError,
      status: ageStatus,
    },
  ] = useGetAgeMutation();
  const [
    getRounds,
    {
      data: RoundsData,
      isLoading: RoundsLoading,
      // error: RoundsError,
      status: RoundsStatus,
    },
  ] = useGetRoundsMutation();

  const [
    getRuns,
    {
      data: RunsData,
      isLoading: RunsLoading,
      // error: RunsError,
      status: RunsStatus,
    },
  ] = useGetRunsMutation();
  const { portalRounds, winners } = useSelector((state) => state.dataSlice);

  const [
    getWinners,
    {
      data: winnersData,
      isLoading: winnersLoading,
      // error: winnersError,
      status: winnersStatus,
    },
  ] = useGetWinnersMutation();

  // =========================================================

  // status - Fix duplicate API call with ref
  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      if (isMounted && (!data || !racesInfo.length)) {
        await getRaces({ headers: headers });
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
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
    window.scroll(0, 0)
  }, [])

  if (racesLoading) {
    return <LogoSpinner />;
  }

  return (
    <Layout>
      <div className={classes.background}>
        <div className={classes.overlay}>
          {/* Floating Icons */}
          <div className={classes.floatingIcons}>
            <div className={classes.floatingIcon} style={{ animationDelay: '0s' }}>
              <Trophy size={24} />
            </div>
            <div className={classes.floatingIcon} style={{ animationDelay: '2s' }}>
              <Calendar size={20} />
            </div>
            <div className={classes.floatingIcon} style={{ animationDelay: '4s' }}>
              <Users size={22} />
            </div>
            <div className={classes.floatingIcon} style={{ animationDelay: '1s' }}>
              <Target size={18} />
            </div>
            <div className={classes.floatingIcon} style={{ animationDelay: '3s' }}>
              <Search size={20} />
            </div>
          </div>
          
          <div data-aos="fade-up" data-aos-duration={dataAosDuration}>
            <div className={classes.searchHolder}>
              <div className={classes.headerHolder}>
                <div className={classes.iconHeader}>
                  <Trophy className={classes.headerIcon} size={32} />
                  <h1>{t("Race Results and Highlights")}</h1>
                </div>
                <h4>{t("Track Your Race Performance and Achievements")}</h4>
                <div className={classes.statsRow}>
                  <div className={classes.statItem}>
                    <Calendar size={16} />
                    <span>{t("Live Results")}</span>
                  </div>
                  <div className={classes.statItem}>
                    <Users size={16} />
                    <span>{t("Real-time Data")}</span>
                  </div>
                  <div className={classes.statItem}>
                    <Target size={16} />
                    <span>{t("Detailed Analytics")}</span>
                  </div>
                </div>
              </div>

              {/* Desktop Search Widget - Overlaid on banner */}
              <div className={classes.desktopSearchContainer}>
                <div className={classes.search}>
                  <div className={classes.searchHeader}>
                    <Filter size={20} />
                    <span>{t("Advanced Search & Filters")}</span>
                  </div>
                  <Grid
                    container
                    spacing={0.5}
                    style={{
                      justifyContent: "center",
                      alignItems: "flex-end",
                      width: "100%",
                    }}
                  >
                    <Grid item xs={6} sm={6} md={6} lg={2.4} xl={2.2}>
                      <Typography variant="body2" className={classes.selectLabel}>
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
                    <Grid item xs={6} sm={6} md={6} lg={2.4} xl={2.2}>
                      <Typography variant="body2" className={classes.selectLabel}>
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
                    <Grid item xs={6} sm={6} md={6} lg={2.4} xl={2.2}>
                      <Typography variant="body2" className={classes.selectLabel}>
                        {t("Sex")}
                      </Typography>
                      {sexLoading ? (
                        <Box display="flex" justifyContent="center" py={1}>
                          <CircularProgress size={16} sx={{ color: "#00c551" }} />
                        </Box>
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
                    <Grid item xs={6} sm={6} md={6} lg={2.4} xl={2.2}>
                      <Typography variant="body2" className={classes.selectLabel}>
                        {t("Age")}
                      </Typography>
                      {ageLoading ? (
                        <Box display="flex" justifyContent="center" py={1}>
                          <CircularProgress size={16} sx={{ color: "#00c551" }} />
                        </Box>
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
                      xs={12}
                      sm={12}
                      md={12}
                      lg={2.4}
                      xl={2.2}
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      className={classes.searchIcon}
                      sx={{ mt: { xs: 1, lg: 0 } }}
                    >
                      {RoundsLoading ? (
                        <Box
                          display="flex"
                          justifyContent="center"
                          alignItems="center"
                          height="100%"
                          py={1}
                        >
                          <CircularProgress size={18} sx={{ color: "#00c551" }} />
                        </Box>
                      ) : (
                        <Box
                          display="flex"
                          justifyContent="center"
                          alignItems="center"
                          height="100%"
                        >
                          <SearchIcon
                            className={classes.icon}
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
                        </Box>
                      )}
                    </Grid>
                  </Grid>
                </div>
              </div>
            </div>{" "}
          </div>
        </div>
      </div>

      {/* Mobile Search Widget - Below banner */}
      <div className={classes.mobileSearchContainer}>
        <div className={classes.search}>
          <div className={classes.searchHeader}>
            <Filter size={20} />
            <span>{t("Advanced Search & Filters")}</span>
          </div>
          <Grid
            container
            spacing={1}
            style={{
              justifyContent: "center",
              alignItems: "flex-end",
              width: "100%",
            }}
          >
            <Grid item xs={6} sm={6}>
              <Typography variant="body2" className={classes.selectLabel}>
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
            <Grid item xs={6} sm={6}>
              <Typography variant="body2" className={classes.selectLabel}>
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
            <Grid item xs={6} sm={6}>
              <Typography variant="body2" className={classes.selectLabel}>
                {t("Sex")}
              </Typography>
              {sexLoading ? (
                <Box display="flex" justifyContent="center" py={1}>
                  <CircularProgress size={16} sx={{ color: "#00c551" }} />
                </Box>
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
            <Grid item xs={6} sm={6}>
              <Typography variant="body2" className={classes.selectLabel}>
                {t("Age")}
              </Typography>
              {ageLoading ? (
                <Box display="flex" justifyContent="center" py={1}>
                  <CircularProgress size={16} sx={{ color: "#00c551" }} />
                </Box>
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
              xs={12}
              sm={12}
              md={12}
              lg={2.4}
              xl={2.2}
              display="flex"
              justifyContent="center"
              alignItems="center"
              className={classes.searchIcon}
              sx={{ mt: { xs: 1, lg: 0 } }}
            >
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                height="100%"
                position="relative"
              >
                <SearchIcon
                  className={classes.icon}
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
                {RoundsLoading && (
                  <Box
                    position="absolute"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    width="100%"
                    height="100%"
                    sx={{
                      backgroundColor: 'rgba(0, 197, 81, 0.1)',
                      borderRadius: '6px'
                    }}
                  >
                    <CircularProgress size={18} sx={{ color: "#00c551" }} />
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>
        </div>
      </div>
      {/* <Heading
        title={t("Races & Routes")}
        subTitle={t("Your Comprehensive Guide to Upcoming Races and Events")}
      /> */}

      {/* Protal rounds table */}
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

      {/* winners table */}
      <Box my={3}>
        <Heading
          title={t("Top Performers")}
          subTitle={t("A list of the winning participants")}
        />
      </Box>
      <PortalRoundsTable data={winners} columns={winnersColumns} />
    </Layout>
  );
};

export default Races;
