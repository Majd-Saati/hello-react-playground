import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import ScrollButton from "../components/ScrollButton/ScrollButton";

// eslint-disable-next-line react/prop-types
const Layout = ({ children }) => {
  return (
    <div>
      {/* <Header /> */}
      {children}
      {/* <Footer /> */}
      <ScrollButton />
    </div>
  );
};

export default Layout;
