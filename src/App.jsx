import { Toaster } from "react-hot-toast";
import "./App.css";
import AppRoutes from "./AppRoutes";
import { ThemeProvider, createTheme } from "@material-ui/core";
const theme = createTheme({
  palette: {
    primary: {
      main: "#038739",
    },
    secondary :{
      main:"#848383"
    }
  },
});
function App() {
  return (
    <ThemeProvider theme={theme}>
      <Toaster position="top-left" reverseOrder={true} />
      {/* <AppRoutes /> */}
    </ThemeProvider>
  );
}

export default App;
