import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import CompanyListing from './pages/CompanyListing';
import CompanyDetail from './pages/CompanyDetail';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<CompanyListing />} />
        <Route path="/company/:id" element={<CompanyDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
