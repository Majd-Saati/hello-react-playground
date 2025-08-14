export const customStyles = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "white",

    borderColor: state.isFocused ? "#009879" : "#ddd",
    boxShadow: state.isFocused ? "0 0 0 1px #009879" : "none",
    "&:hover": {
      borderColor: "var(--main-color)!important",
    },
    padding: "5px",
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#757575",
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "#333",
  }),
  menu: (provided) => ({
    ...provided,
    borderRadius: "4px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "var(--main-color)!important"
      : state.isFocused
      ? "#e9e9e9"
      : "white",
    color: state.isSelected ? "white" : "black",
    "&:hover": {
      backgroundColor: "#f1f1f1",
    },
  }),
};
export const dataAosDuration="3000"