export const customStyles = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "#ffffff",
    borderColor: state.isFocused ? "#009879" : "#ddd",
    boxShadow: state.isFocused ? "0 0 0 1px #009879" : "none",
    "&:hover": {
      borderColor: "#009879",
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
    borderRadius: "8px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
    zIndex: 999999,
    position: "fixed",
    backgroundColor: "#ffffff",
    border: "1px solid #ddd",
    maxHeight: "250px",
    overflowY: "auto",
    opacity: 1,
    backdropFilter: "none",
    WebkitBackdropFilter: "none",
    marginTop: "4px",
    minWidth: "150px",
  }),
  menuPortal: (provided) => ({
    ...provided,
    zIndex: 999999,
    opacity: 1,
  }),
  menuList: (provided) => ({
    ...provided,
    maxHeight: "250px",
    overflowY: "auto",
    backgroundColor: "#ffffff",
    opacity: 1,
    padding: "4px 0",
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#009879"
      : state.isFocused
      ? "#f1f1f1"
      : "#ffffff",
    color: state.isSelected ? "#ffffff" : "#333333",
    "&:hover": {
      backgroundColor: "#f1f1f1",
      color: "#333333",
    },
    padding: "8px 12px",
    cursor: "pointer",
    opacity: 1,
    backdropFilter: "none",
    WebkitBackdropFilter: "none",
  }),
};
export const dataAosDuration="3000"