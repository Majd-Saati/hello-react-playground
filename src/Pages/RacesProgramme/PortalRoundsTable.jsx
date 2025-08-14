/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
import React, { useMemo } from "react";
import { useTable } from "react-table";
import styled from "@emotion/styled";
import { useSelector } from "react-redux";
import noData from "../../assets/images/noData.png";
import { Chip, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { useTranslation } from "react-i18next";

const StyledTable = styled.div`
  margin: 20px;
  font-family: Arial, sans-serif;

  table {
    border-collapse: collapse;
    width: 100%;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  th,
  td {
    border: 1px solid #ddd;
    padding: 12px 15px;
    text-align: left;
  }

  th {
    background-color: var(--main-color);
    color: white;
    text-transform: uppercase;
    font-weight: bold;
  }

  tbody tr:nth-of-type(odd) {
    background-color: #f3f3f3;
  }

  tbody tr:nth-of-type(even) {
    background-color: #e9e9e9;
  }

  tbody tr:hover {
    background-color: #f1f1f1;
  }

  .no-data {
    text-align: center;
    padding: 20px;
    font-size: 16px;
    color: #777;
  }

  .no-data img {
    max-width: 300px;
    height: auto;
    display: block;
    margin: 0 auto;
  }
`;

const PortalRoundsTable = () => {
  const { t } = useTranslation();
  const portalRounds = useSelector((state) => state.dataSlice.portalRounds);

  const columns = useMemo(
    () => [
      { Header: t("Type"), accessor: "type_formatted" },
      { Header: t("Camel Age"), accessor: "camel_age_formatted" },
      { Header: t("Camel Sex"), accessor: "camel_sex_formatted" },
      {
        Header: t("Camel Numbers Per User"),
        accessor: "camel_numbers_per_user",
      },
      {
        Header: t("Is Enabled"),
        accessor: "is_enabled_formated",
        Cell: ({ value }) =>
          value === "Yes" ? (
            <CheckCircleIcon style={{ color: "green" }} />
          ) : (
            <CancelIcon style={{ color: "red" }} />
          ),
      },
      {
        Header: t("State"),
        accessor: "state_formatted",
        Cell: ({ value }) => (
          <Chip
            label={value === "Active" ? "Active" : "Not Active"}
            color={value === "Active" ? "success" : "error"}
            variant="outlined"
          />
        ),
      },
      { Header: t("Total Camel Number"), accessor: "total_camel_number" },
    ],
    [t]
  );

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns,
      data: portalRounds,
    });

  return (
    <StyledTable>
      <table {...getTableProps()}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {portalRounds.length > 0 ? (
            rows.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()}>
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={columns.length} className="no-data">
                <img src={noData} alt="No Data" />
                <Typography color="textSecondary">
                  {t("No Data Availible")}
                </Typography>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </StyledTable>
  );
};

export default PortalRoundsTable;
