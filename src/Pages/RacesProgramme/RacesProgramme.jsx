import { useTranslation } from "react-i18next";
import classes from "./Races.module.css";
import {
  useGetRaceMutation,
  useGetRacesMutation,
} from "../../redux/RtkSlices/racesSlice";
import { useEffect } from "react";
import useHeaders from "../../hooks/useHeaders";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import Select from "react-select";
import {
  Box,
  CircularProgress,
  Grid,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import { customStyles, dataAosDuration } from "../../util/util";
import { setRuns } from "../../redux/RtkSlices/dataSlice";
import Layout from "../../Layout/MainLayout";
import { toast } from "react-hot-toast";
import SearchIcon from "@mui/icons-material/Search";
import ProgrammePortalRoundsTable from "./ProgrammePortalRoundsTable";
import Heading from "../../components/Heading/Heading";
import { Trophy, Calendar, Users, Target, Search } from "lucide-react";

const RacesProgramme = () => {
  const { t, i18n } = useTranslation();
  let isEn = i18n.language === "en";

  const columns = [
    {
      Header: t("Name"),
      accessor: isEn ? "race_name" : "race_name_bl",
    },
    {
      Header: t("Start Date"),
      accessor: "round_start_date",
    },
    {
      Header: t("End Date"),
      accessor: "round_end_date",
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
    {
      Header: t("Notes"),
      accessor: "notes",
    },
  ];
  const { Runs } = useSelector((state) => state.dataSlice);

  const dispatch = useDispatch();
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const headers = useHeaders();
  const [racesInfo, setRacesInfo] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // السباقات
  const racesOptions =
    racesInfo &&
    racesInfo?.map((item) => {
      return {
        label: i18n.language === "ar" ? item.name_bl : item.name,
        value: item.id,
      };
    });

  // Queres
  const [getRaces, { data, isLoading: racesLoading, status }] =
    useGetRacesMutation();
  const [
    getRace,
    { data: raceData, isLoading: raceDataLoading, status: raceDataStatus },
  ] = useGetRaceMutation();

  // =========================================================

  // staus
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
    if (raceDataStatus === "fulfilled") dispatch(setRuns(raceData?.items));
    if (raceDataStatus === "rejected") toast.error(t("Failed to load Runs"));
  }, [raceDataStatus]);

  useEffect(() => {
    return () => {
      dispatch(setRuns([]));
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
                <h1>{t("Meet the Race Champions")}</h1>
                <h4>{t("Discover the Winners")}</h4>
              </div>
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
              <div className={classes.search}>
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
                    <Typography variant="body2" className={classes.selectLabel}>
                      {t("Event")}
                    </Typography>
                    <Select
                      value={selectedEvent}
                      styles={customStyles}
                      options={racesOptions}
                      placeholder={t("Event")}
                      menuPortalTarget={document.body}
                      menuPosition="fixed"
                      onChange={(selected) => {
                        setSelectedEvent(selected);
                      }}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    lg={1}
                    display="flex"
                    flexDirection={"column"}
                    className={classes.searchIcon}
                  >
                    {raceDataLoading ? (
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
                        <SearchIcon
                          className={classes.icon}
                          onClick={() => {
                            if (selectedEvent?.value) {
                              getRace({ id: selectedEvent.value });
                            }
                          }}
                          style={{
                            cursor: !selectedEvent?.value ? 'not-allowed' : 'pointer',
                            opacity: !selectedEvent?.value ? 0.5 : 1
                          }}
                        />
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </div>
            </div>{" "}
          </div>
        </div>
      </div>
      <Box my={3}>
        <Heading
          title={t("Race Schedule")}
          subTitle={t("Details of the upcoming races and participants")}
        />
      </Box>
      <ProgrammePortalRoundsTable data={Runs || []} columns={columns} />
    </Layout>
  );
};

export default RacesProgramme;
