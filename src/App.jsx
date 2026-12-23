
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Hero from "./sections/Hero";
import EventsPreview from "./sections/EventsPreview";
import EventsPage from "./sections/EventsPage";
import NavBar from "./sections/NavBar";
import TeamsPage from "./sections/TeamsPage";
import History from "./sections/History";
import TeamPreview from "./sections/TeamPreview";
import Footer from "./sections/Footer";
import SponsorsTicker from "./sections/SponsorsTicker";
import FacebookVideoSection from "./sections/FacebookVideoSection";
import Contact from "./sections/Contact";
import "./App.css";

function HomePage() {
  return (
    <>
      <Hero />
      <FacebookVideoSection />
      <EventsPreview />
      <SponsorsTicker />
      <TeamPreview />
    </>
  );
}

/* PAGE TRANSITION LOADER */

function PageLoader({ loading }) {
  return (
    <div
      className={`smec-page-loader ${loading ? "is-active" : ""}`}
      aria-hidden={!loading}
    >
      <div className="smec-loader-content">
        <div className="smec-loader-spinner">
          {Array.from({ length: 8 }).map((_, index) => (
            <span
              key={index}
              style={{ "--i": index }}
            />
          ))}
        </div>

        <p>Loading your experience...</p>
      </div>
    </div>
  );
}

/* ROUTES + LOADER */

function AppContent() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 650);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/history" element={<History />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

      <PageLoader loading={loading} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
