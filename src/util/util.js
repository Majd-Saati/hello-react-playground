export const customStyles = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "#ffffff",
    borderColor: state.isFocused ? "#C58F39" : "#ddd",
    boxShadow: state.isFocused ? "0 0 0 1px #C58F39" : "none",
    "&:hover": {
      borderColor: "#C58F39",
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
      ? "#C58F39"
      : state.isFocused
      ? "rgba(197, 143, 57, 0.1)"
      : "#ffffff",
    color: state.isSelected ? "#ffffff" : "#333333",
    padding: "10px 12px",
    cursor: "pointer",
    opacity: 1,
    transition: "all 0.2s ease",
    "&:active": {
      backgroundColor: "#A8762E",
    },
  }),
};
export const dataAosDuration="3000"

/** Replace legacy federation names in API/CMS copy with World Camelids Sport. */
export const applyBrandName = (text) => {
  if (text == null || typeof text !== "string") return text;
  return text
    .replace(/Saudi Camel Racing Federation/gi, "World Camelids Sport")
    .replace(/Saudi Camel Federation/gi, "World Camelids Sport")
    .replace(/الاتحاد السعودي لسباقات الهجن/g, "World Camelids Sport")
    .replace(/الاتحاد السعودي للهجن/g, "World Camelids Sport")
    .replace(/\bSCRF\b/g, "WCS")
    .replace(/\bScrf\b/g, "WCS");
};