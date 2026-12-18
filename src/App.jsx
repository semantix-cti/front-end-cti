import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { ThreatPage } from './pages/ThreatPage';
import { DailyPage } from './pages/DailyPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-[#0A0D12] text-slate-200">
        <Sidebar />
        <div className="flex-1 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/threat-alerts" element={<ThreatPage />} />
            <Route path="/daily-briefs" element={<DailyPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}