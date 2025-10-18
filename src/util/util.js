export const customStyles = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "#ffffff",
    borderColor: state.isFocused ? "#00c551" : "#ddd",
    boxShadow: state.isFocused ? "0 0 0 1px #00c551" : "none",
    "&:hover": {
      borderColor: "#00c551",
    },
    padding: "5px",
    zIndex: 1,
    minHeight: "38px",
    opacity: 1,
    transition: "all 0.3s ease",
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
    backgroundColor: "#ffffff",
    border: "1px solid #ddd",
    opacity: 1,
    overflow: "hidden",
  }),
  menuPortal: (provided) => ({
    ...provided,
    zIndex: 999999,
    opacity: 1,
  }),
  menuList: (provided) => ({
    ...provided,
    backgroundColor: "#ffffff",
    opacity: 1,
    padding: "4px 0",
    maxHeight: "250px",
    overflowY: "auto",
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#00c551"
      : state.isFocused
      ? "rgba(0, 197, 81, 0.1)"
      : "#ffffff",
    color: state.isSelected ? "#ffffff" : "#333333",
    padding: "10px 12px",
    cursor: "pointer",
    opacity: 1,
    transition: "all 0.2s ease",
    "&:active": {
      backgroundColor: "#00a644",
    },
  }),
};
export const dataAosDuration="3000"