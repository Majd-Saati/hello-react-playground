import React, { useEffect, useMemo, useState } from "react";
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import { t } from "i18next";
import { Grid, Box, Typography, CircularProgress, useTheme, useMediaQuery } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useGetAllSeasonsMutation, useGetTrainerOfSeasonMutation } from "../../redux/RtkSlices/racesSlice";
import useHeaders from "../../hooks/useHeaders";
import toast from "react-hot-toast";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import { useTranslation } from "react-i18next";
import PortalRoundsTable from "../Races/PortalRoundsTable";
import Select from "react-select";
import EnhancedDescription from "../../components/EnhancedDescription/EnhancedDescription";
import classes from "./TrainerSeason.module.css";

const TrainerSeason = () => {
  const headers = useHeaders();
  const dispatch = useDispatch();
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const { i18n } = useTranslation();
  const isEn = i18n.language === "en";

  const [seasons, setSeasons] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [trainersData, setTrainersData] = useState([]);

  const columns = useMemo(() => [
    { Header: t("Rank"), accessor: isEn ? "rank" : "rank_bl" },
    { Header: t("Owner Name"), accessor: isEn ? "owner_name" : "owner_name_bl" },
    { Header: t("Country"), accessor: isEn ? "country_name" : "country_name_bl" },
    { Header: t("Points"), accessor: "points" },
  ], [isEn]);

  const [
    getAllSeasons,
    {
      data: seasonsData,
      isLoading: seasonsLoading,
      status: seasonsStatus,
    },
  ] = useGetAllSeasonsMutation();

  const [
    getTrainerOfSeason,
    {
      data: trainersResponse,
      isLoading: trainersLoading,
      status: trainersStatus,
    },
  ] = useGetTrainerOfSeasonMutation();

  useEffect(() => {
    const fetchSeasons = async () => {
      await getAllSeasons({ headers: headers });
    };
    fetchSeasons();
  }, []);

  useEffect(() => {
    if (seasonsStatus === "fulfilled" && seasonsData?.items) {
      const enabledSeasons = seasonsData.items.filter(season => season.is_enabled === "Y");
      setSeasons(enabledSeasons);
      
      // Auto-select first season if available
      if (enabledSeasons.length > 0 && !selectedSeason) {
        const firstSeason = enabledSeasons[0];
        setSelectedSeason({
          value: firstSeason.id,
          label: isEn ? firstSeason.name : firstSeason.name_bl
        });
      }
    }
    if (seasonsStatus === "rejected") {
      toast.error(t("Failed to load seasons"));
    }
  }, [seasonsStatus, seasonsData, isEn, selectedSeason]);

  useEffect(() => {
    if (selectedSeason) {
      const fetchTrainers = async () => {
        await getTrainerOfSeason({ 
          headers: headers, 
          season_id: selectedSeason.value 
        });
      };
      fetchTrainers();
    }
  }, [selectedSeason]);

  useEffect(() => {
    if (trainersStatus === "fulfilled" && trainersResponse?.items) {
      const enabledTrainers = trainersResponse.items.filter(trainer => trainer.is_enabled === "Y");
      setTrainersData(enabledTrainers);
    }
    if (trainersStatus === "rejected") {
      toast.error(t("Failed to load trainers data"));
    }
  }, [trainersStatus, trainersResponse]);

  const seasonsOptions = useMemo(() => 
    seasons.map(season => ({
      value: season.id,
      label: isEn ? season.name : season.name_bl
    }))
  , [seasons, isEn]);

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "#fff",
      border: state.isFocused ? "2px solid #038739" : "1px solid #ccc",
      borderRadius: "5px",
      minHeight: "40px",
      boxShadow: state.isFocused ? "0 0 0 1px #038739" : "none",
      '&:hover': {
        borderColor: "#038739"
      }
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "#fff",
      zIndex: 9999,
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected 
        ? "#038739" 
        : state.isFocused 
        ? "#f0f8f0" 
        : "#fff",
      color: state.isSelected ? "#fff" : "#333",
    }),
  };

  const handleSeasonChange = (selectedOption) => {
    setSelectedSeason(selectedOption);
    setTrainersData([]); // Clear previous data
  };

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  if (seasonsLoading) {
    return <LogoSpinner />;
  }

  return (
    <Layout>
      <div className={classes.background}>
        <div className={classes.overlay}>
          <div data-aos="fade-up" data-aos-duration={1000}>
            <div className={classes.searchHolder}>
              <div className={classes.unifiedBox}>
                <div className={classes.headerSection}>
                  <h1>{t("Trainer of the Season")}</h1>
                  <h4>{t("Outstanding trainers recognition by season")}</h4>
                </div>
                
                <div className={classes.descriptionSection}>
                  <EnhancedDescription textKey="triner_text" delay={0.2} />
                </div>

                <div className={classes.searchSection}>
                  <Grid
                    container
                    spacing={isLargeScreen ? 3 : 2}
                    style={{
                      justifyContent: "center",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <Grid item xs={6} lg={4}>
                      <Typography variant="body2" className={classes.selectLabel}>
                        {t("Select Season")}
                      </Typography>
                      <Select
                        value={selectedSeason}
                        onChange={handleSeasonChange}
                        options={seasonsOptions}
                        placeholder={t("Choose Season")}
                        isLoading={seasonsLoading}
                        isClearable={false}
                        styles={customStyles}
                      />
                    </Grid>
                  </Grid>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Box className="container" my={4}>
        {trainersLoading ? (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress style={{ color: '#038739' }} />
          </Box>
        ) : (
          <PortalRoundsTable columns={columns} data={trainersData} />
        )}
      </Box>
    </Layout>
  );
};

export default TrainerSeason;