import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { TheoryReview } from './pages/TheoryReview';
import { Quiz } from './pages/Quiz';
import { SimulationPage } from './pages/SimulationPage';
import { CalculatorPage } from './pages/CalculatorPage';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-[#F8FAF9] font-sans text-emerald-900 selection:bg-emerald-100 selection:text-emerald-900">
          <Navbar />
          <main className="pb-20">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/theory" element={<TheoryReview />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/simulation" element={<SimulationPage />} />
              <Route path="/calculator" element={<CalculatorPage />} />
            </Routes>
          </main>
          
          {/* Footer */}
          <footer className="bg-white border-t border-emerald-50 py-10 mt-auto">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-2">
                Khoa Khoa học Tự nhiên - Đại học Đồng Tháp
              </p>
              <p className="text-emerald-600 text-xs">
                © 2024 EnviroStudy. Ứng dụng hỗ trợ học tập chuyên ngành Kỹ thuật Môi trường.
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </AppProvider>
  );
}
