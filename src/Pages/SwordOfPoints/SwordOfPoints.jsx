import React, { useEffect, useMemo } from "react";
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import { t } from "i18next";
import { Grid, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useGetPointsMutation } from "../../redux/RtkSlices/racesSlice";
import useHeaders from "../../hooks/useHeaders";
import { setPoints } from "../../redux/RtkSlices/dataSlice";
import toast from "react-hot-toast";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import { useTranslation } from "react-i18next";
import PortalRoundsTable from "../Races/PortalRoundsTable";

const SwordOfPoints = () => {
  const headers = useHeaders();
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const isEn = i18n.language === "en";
  console.log("i18n", i18n);
  // Ensure points is an array, provide default as empty array
  const points = useSelector((state) => state.dataSlice.points) || [];

  const columns = [
    { Header: t("Name"), accessor: isEn ? "owner_name" : "owner_name_bl" },

    {
      Header: t("Rank"),
      accessor: isEn ? "rank" : "rank_bl",
    },
    {
      Header: t("country name"),
      accessor: isEn ? "country_name" : "country_name_bl",
    },
    { Header: t("points"), accessor: "points" },
  ];

  const [
    getPoints,
    {
      data: pointsData,
      isLoading: pointsLoading,
      // error: pointsError,
      status: pointsStatus,
    },
  ] = useGetPointsMutation();

  useEffect(() => {
    const fetchData = async () => {
      await getPoints({ headers: headers });
    };
    fetchData();
  }, []); // Ensure correct dependencies

  useEffect(() => {
    if (pointsStatus === "fulfilled") {
      dispatch(setPoints(pointsData?.items || []));
    }
    if (pointsStatus === "rejected") {
      toast.error(t("Failed to load rounds"));
    }
  }, [pointsStatus, pointsData, dispatch]);

  useEffect(() => {
    return () => {
      setPoints([]);
    };
  }, []);

    useEffect(() => {
      window.scroll(0, 0)
    }, [])

  return (
    <>
      {pointsLoading ? (
        <LogoSpinner />
      ) : (
        <Layout>
          <div style={{ padding: "20px" }}>
            <Heading
              title={
                <>
                  {t("The Champions’ Roster")}{" "}
                  {/* <TfiCup color="gold" style={{ marginLeft: "8px" }} />{" "} */}
                </>
              }
              subTitle={t(
                "Highlights of those who topped the ranks with stellar scores"
              )}
            />
          </div>
          <Box className="container" my={4}>
            <PortalRoundsTable columns={columns} data={points} />
          </Box>
        </Layout>
      )}
    </>
  );
};

export default SwordOfPoints;
