import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import dark from "./themes/Darktheme";
import light from "./themes/Ligththeme";
import { useState } from "react";
import Navbar from "./components/NavBar";
import { ThemeProvider } from "styled-components";
import DeviceDetail from "./pages/DeviceDetail";
import DeviceCategory from "./pages/DeviceCategory";
import { GlobalStyles } from "./pages/Globalstyles";

function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  const theme = isDarkTheme ? dark : light;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Navbar isDarkTheme={isDarkTheme} setIsDarkTheme={setIsDarkTheme} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/device/type/:type" element={<DeviceCategory />} />
        <Route path="/device/:id" element={<DeviceDetail />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
