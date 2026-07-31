import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Team from "./pages/Team";
import PillarPage from "./pages/PillarPage";
import ApproachPage from "./pages/ApproachPage";
import CapabilitiesPage from "./pages/CapabilitiesPage";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/it-management" element={<PillarPage slug="it" />} />
            <Route path="/software-development" element={<PillarPage slug="dev" />} />
            <Route path="/hr-recruitment" element={<PillarPage slug="hr" />} />
            <Route path="/approach" element={<ApproachPage />} />
            <Route path="/capabilities" element={<CapabilitiesPage />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
