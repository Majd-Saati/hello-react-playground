/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
import { useTable } from "react-table";
import styled from "@emotion/styled";
import noData from "../../assets/images/noData.png";
import { Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { dataAosDuration } from "../../util/util";
import { FaSignInAlt } from "react-icons/fa"; // Import the sign-in icon

const StyledTable = styled.div`
  margin: 20px;
  font-family: Arial, sans-serif;
  overflow-x: auto;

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

  @media (max-width: 768px) {
    table,
    thead,
    tbody,
    th,
    td,
    tr {
      display: block;
    }

    thead tr {
      display: none;
    }

    tbody tr {
      margin-bottom: 10px;
      border: 1px solid #ddd;
      padding: 10px;
      display: flex;
      flex-direction: column;
    }

    td {
      text-align: right;
      padding-left: 50%;
      position: relative;
    }

    td:before {
      content: attr(data-label);
      position: absolute;
      left: 10px;
      width: calc(50% - 20px);
      white-space: nowrap;
      text-align: left;
      font-weight: bold;
    }
  }
`;

const ProgrammePortalRoundsTable = ({ columns, data }) => {
  const { t } = useTranslation();
  const isEn = true; // Define how you determine if the language is English

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns,
      data: data,
    });

  // Determine which accessor to use for sign-in icon display
  const shouldDisplaySignInIcon = columns.some(
    (column) => column.accessor === (isEn ? "race_name" : "race_name_bl")
  );

  return (
    <StyledTable>
      <table
        {...getTableProps()}
        data-aos="zoom-in"
        data-aos-duration={dataAosDuration}
        style={{
          position: "relative",
          zIndex: data?.length > 0 ? 1 : -1,
        }}
      >
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th
                  style={{ textAlign: "center" }}
                  {...column.getHeaderProps()}
                >
                  {column.render("Header")}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {data?.length > 0 ? (
            rows?.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()}>
                  {row.cells.map((cell) => (
                    <td
                      data-label={cell.column.Header}
                      style={{ textAlign: "center" }}
                      {...cell.getCellProps()}
                    >
                      {/* Display sign-in icon for "Name" or "الاسم" headers */}
                      {(cell.column.Header === t("Name") ||
                        cell.column.Header === "الاسم") && (
                        <a
                          href="https://system.scrf.com.sa/camords/r/camel_manager/camel-manager/login?"
                          target="_blank"
                        >
                          <FaSignInAlt
                            style={{
                              margin: "0 10px",
                              color: "var(--main-color)",
                              cursor: "pointer !important",
                              zIndex: 12,
                            }}
                          />
                        </a>
                      )}
                      {cell.render("Cell")}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={columns.length} className="no-data">
                <img src={noData} alt="No Data" />
                <Typography color="textSecondary">
                  {t("No Data Available")}
                </Typography>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </StyledTable>
  );
};

export default ProgrammePortalRoundsTable;
