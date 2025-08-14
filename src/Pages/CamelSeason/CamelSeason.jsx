import React, { useEffect, useMemo, useState } from "react";
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import { t } from "i18next";
import { Grid, Box, Typography, CircularProgress } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useGetAllSeasonsMutation, useGetTrainerOfSeasonMutation } from "../../redux/RtkSlices/racesSlice";
import useHeaders from "../../hooks/useHeaders";
import toast from "react-hot-toast";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import { useTranslation } from "react-i18next";
import PortalRoundsTable from "../Races/PortalRoundsTable";
import Select from "react-select";
import bgRaces from "../../assets/images/bgRaces.webp";

const CamelSeason = () => {
  const headers = useHeaders();
  const dispatch = useDispatch();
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
      <div
        style={{
          backgroundImage: `url(${bgRaces})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            padding: "20px",
          }}
        >
          <Heading
            title={t("Camel of the Season")}
            subTitle={t("Outstanding camels recognition by season")}
          />
        </div>
      </div>

      <Box className="container" my={4}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              {t("Select Season")}
            </Typography>
            <Select
              value={selectedSeason}
              onChange={handleSeasonChange}
              options={seasonsOptions}
              placeholder={t("Choose Season")}
              isLoading={seasonsLoading}
              isClearable={false}
              styles={{
                control: (provided) => ({
                  ...provided,
                  minHeight: "40px",
                  backgroundColor: "#fff",
                  border: "1px solid #ccc",
                }),
                menu: (provided) => ({
                  ...provided,
                  backgroundColor: "#fff",
                  zIndex: 9999,
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isSelected ? "#038739" : state.isFocused ? "#f0f0f0" : "#fff",
                  color: state.isSelected ? "#fff" : "#333",
                }),
              }}
            />
          </Grid>
        </Grid>

        <Box mt={4}>
          {trainersLoading ? (
            <Box display="flex" justifyContent="center" p={4}>
              <CircularProgress />
            </Box>
          ) : (
            <PortalRoundsTable columns={columns} data={trainersData} />
          )}
        </Box>
      </Box>
    </Layout>
  );
};

export default CamelSeason;