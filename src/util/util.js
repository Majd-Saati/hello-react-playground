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
    opacity: 1,
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#757575",
    opacity: 1,
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "#333",
    opacity: 1,
  }),
  menu: (provided) => ({
    ...provided,
    borderRadius: "4px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.15)",
    zIndex: 9999,
    position: "absolute",
    backgroundColor: "white",
    border: "1px solid #ddd",
    maxHeight: "200px",
    overflowY: "auto",
    opacity: 1,
  }),
  menuPortal: (provided) => ({
    ...provided,
    zIndex: 9999,
    opacity: 1,
  }),
  menuList: (provided) => ({
    ...provided,
    maxHeight: "200px",
    overflowY: "auto",
    backgroundColor: "white",
    opacity: 1,
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#009879"
      : state.isFocused
      ? "#e9e9e9"
      : "white",
    color: state.isSelected ? "white" : "#333",
    "&:hover": {
      backgroundColor: "#f1f1f1",
      color: "#333",
    },
    padding: "8px 12px",
    cursor: "pointer",
    opacity: 1,
  }),
};
export const dataAosDuration="3000"