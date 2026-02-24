import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Header from './components/Header'
import './App.css'

// page components
import Main from './pages/Home.jsx'
import EmployeeManagement from './pages/EmployeeManagement.jsx'
import Footer from './components/Footer.jsx'

// context provider
import { TitleProvider } from './context/TitleContext'

function App() {
  return (
    <div className="App">
      <TitleProvider>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Main/>} />
            <Route path="/employee-management" element={<EmployeeManagement />} />
          </Routes>
        </Router>
      </TitleProvider>
      <Footer />
    </div>
  );
}
export default App;


