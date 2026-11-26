import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsHomePage from './pages/ProjectsHomePage';

function App() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to projects
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="main-content">
        <Routes>
          <Route path="/" element={<ProjectsHomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
