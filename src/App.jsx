import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import ScrollToTop from './ScrollToTop';
import Home from '../pages/Home/Home';
import Internships from '../pages/Internships/Internships';
import Analytics from '../pages/Analytics/Analytics';
import AI from '../pages/AI/AI';
import Profile from '../pages/Profile/Profile';
import Community from '../pages/Community/Community';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<Home />} />
                <Route path="/internships" element={<Internships />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/ai" element={<AI />} />
                <Route path="/community" element={<Community />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
