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
    zIndex: 1,
    minHeight: "38px",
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
    zIndex: 9999,
    position: "absolute",
    backgroundColor: "white",
    border: "1px solid #ddd",
    maxHeight: "200px",
    overflowY: "auto",
  }),
  menuPortal: (provided) => ({
    ...provided,
    zIndex: 9999,
  }),
  menuList: (provided) => ({
    ...provided,
    maxHeight: "200px",
    overflowY: "auto",
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#009879"
      : state.isFocused
      ? "#e9e9e9"
      : "white",
    color: state.isSelected ? "white" : "black",
    "&:hover": {
      backgroundColor: "#f1f1f1",
    },
    padding: "8px 12px",
    cursor: "pointer",
  }),
};
export const dataAosDuration="3000"