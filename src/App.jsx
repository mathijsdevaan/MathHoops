import { HashRouter, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Home from './screens/Home';
import CourtSelect from './screens/CourtSelect';
import CourtDetail from './screens/CourtDetail';
import LearnMode from './screens/LearnMode';
import PlayMode from './screens/PlayMode';
import Stats from './screens/Stats';
import Trophies from './screens/Trophies';

export default function App() {
  return (
    <HashRouter>
      <GameProvider>
        <div className="court-bg" />
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courts" element={<CourtSelect />} />
            <Route path="/court/:courtId" element={<CourtDetail />} />
            <Route path="/court/:courtId/learn" element={<LearnMode />} />
            <Route path="/court/:courtId/play" element={<PlayMode />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/trophies" element={<Trophies />} />
          </Routes>
        </div>
        <BottomNav />
      </GameProvider>
    </HashRouter>
  );
}
