import { Toaster } from "react-hot-toast";
import "./App.css";
import { ThemeProvider, createTheme } from "@material-ui/core";
const theme = createTheme({
  palette: {
    primary: {
      main: "#C58F39",
    },
    secondary: {
      main: "#4A1D35",
    },
  },
});
function App() {
  return (
    <ThemeProvider theme={theme}>
      <Toaster position="top-left" reverseOrder={true} />
    </ThemeProvider>
  );
}

export default App;
