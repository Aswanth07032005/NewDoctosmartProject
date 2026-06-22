import 'bootstrap/dist/css/bootstrap.min.css';
import {  Routes, Route, HashRouter } from 'react-router-dom';

import Projects from './Projects';
import ProjectOne from '../compnents/ProjectOne';
import ProjectTwo from '../compnents/ProjectTwo';
import HealthDashboard from '../compnents/HealthDashboard';


function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Projects />} />
         <Route path="/TodaySummary" element={<ProjectOne />} />
         <Route path="/AdminOne" element={<ProjectTwo />} />
         <Route path="/AdminTwo" element={<HealthDashboard/>} />

      </Routes>
    </HashRouter>
  );
}

export default App;