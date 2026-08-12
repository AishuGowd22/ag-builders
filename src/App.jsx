import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import BasicPage from "./pages/BasicPage";
import GreenValley from "./pages/GreenValley";
import Gallery from "./pages/Gallery";
import Enquire from "./pages/Enquire";

function App() {
  return (
    <>
      <Header />

      <Routes>

        {/* =========================================
            HOME
        ========================================= */}
        <Route
          path="/"
          element={<Home />}
        />


        {/* =========================================
            ABOUT
        ========================================= */}
        <Route
          path="/about"
          element={
            <BasicPage
              title="About AG"
              subtitle="Building thoughtfully planned spaces with a long-term vision."
            />
          }
        />


        {/* =========================================
            PROJECTS
        ========================================= */}
        <Route
          path="/projects"
          element={<Projects />}
        />


        {/* =========================================
            WHY AG
        ========================================= */}
        <Route
          path="/why-ag"
          element={
            <BasicPage
              title="Why AG"
              subtitle="A thoughtful approach to locations, planning, quality and future growth."
            />
          }
        />


        {/* =========================================
            GALLERY
        ========================================= */}
        <Route
          path="/gallery"
          element={<Gallery />}
        />


        {/* =========================================
            CAREERS
        ========================================= */}
        <Route
          path="/careers"
          element={
            <BasicPage
              title="Careers"
              subtitle="Join a team building the spaces of tomorrow."
            />
          }
        />


        {/* =========================================
            CONTACT
        ========================================= */}
        <Route
          path="/contact"
          element={
            <BasicPage
              title="Contact Us"
              subtitle="Let's discuss your next property opportunity."
            />
          }
        />


        {/* =========================================
            ENQUIRE NOW
        ========================================= */}
        <Route
          path="/enquire"
          element={<Enquire />}
        />


        {/* =========================================
            PROJECT: GREEN VALLEY
        ========================================= */}
        <Route
          path="/projects/ag-green-valley"
          element={<GreenValley />}
        />


        {/* =========================================
            PROJECT: URBAN HEIGHTS
        ========================================= */}
        <Route
          path="/projects/ag-urban-heights"
          element={
            <BasicPage
              title="AG Urban Heights"
              subtitle="Contemporary residential development concept in North Bengaluru."
            />
          }
        />


        {/* =========================================
            PROJECT: LAKEVIEW ENCLAVE
        ========================================= */}
        <Route
          path="/projects/ag-lakeview-enclave"
          element={
            <BasicPage
              title="AG Lakeview Enclave"
              subtitle="Premium villa community concept around the Bengaluru outskirts."
            />
          }
        />


        {/* =========================================
            404 PAGE
        ========================================= */}
        <Route
          path="*"
          element={
            <BasicPage
              title="Page Not Found"
              subtitle="The page you are looking for does not exist."
            />
          }
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;