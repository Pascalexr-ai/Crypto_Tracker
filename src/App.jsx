import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Portfolio from './pages/Portfolio';
import Alerts from './pages/Alerts';

const App = () => (
  <Router>
    <nav>
      <Link to="/">Dashboard</Link>
      <Link to="/portfolio">Portfolio</Link>
      <Link to="/alerts">Alerts</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/alerts" element={<Alerts />} />
    </Routes>
  </Router>
);

export default App;


