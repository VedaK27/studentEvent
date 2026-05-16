import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import StudentsPage from "./pages/StudentPage";
import EventsPage from "./pages/EventPage";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<StudentsPage />} />

                <Route path="/events" element={<EventsPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;