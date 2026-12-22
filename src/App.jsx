import { BrowserRouter, Routes, Route } from "react-router-dom"
import Hero from "./sections/Hero"
import EventsPreview from "./sections/EventsPreview"
import EventsPage from "./sections/EventsPage"
import NavBar from "./sections/NavBar"
import TeamsPage from "./sections/TeamsPage"
import History from "./sections/History"
import "./App.css"
import TeamPreview from "./sections/TeamPreview"
import Footer from "./sections/Footer"
import SponsorsTicker from "./sections/SponsorsTicker"
import FacebookVideoSection from "./sections/FacebookVideoSection"
function HomePage() {
  return <>

    <Hero />
    <FacebookVideoSection />
    <EventsPreview />
    <SponsorsTicker />
    <TeamPreview />
  </>;
}
export default function App() {
  return (<BrowserRouter>

    <NavBar />

    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/teams" element={<TeamsPage />} />
      <Route path="/history" element={<History />} />
    </Routes>

    <Footer />
  </BrowserRouter>)
    ;
}
