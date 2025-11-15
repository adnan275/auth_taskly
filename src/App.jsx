import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import CalendarApp from './Components/CalendarApp';
import TodayTasks from './Components/TodayTasks';
import PendingTasks from './Components/PendingTasks';
import AboutPage from './Components/About';
import Login from './Components/Login';
import Signup from './Components/Signup';

import { TaskProvider } from './TaskContext.jsx';
import { CalendarProvider } from './Components/CalendarContext.jsx';

import Image from './assets/image.png';
import Logo from './assets/Logo.png';

import './App.css';
import './Components/Login.css';
import './Components/TodayTasks.css';
import './Components/CalendarApp.css';

const App = () => {
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [activeTab, setActiveTab] = useState(
    localStorage.getItem('activeTab') || 'today'
  );
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  useEffect(() => {
    if (localStorage.getItem('loggedIn') === 'true') {
      setIsLoggedIn(true);
    }
  }, []);


  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('loggedIn', 'true');
    navigate('/'); 
  };


  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('loggedIn');
    navigate('/login');
  };

  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login onLogin={handleLogin} />} />

      <Route
        path="/"
        element={
          isLoggedIn ? (
            <TaskProvider>
              <CalendarProvider>
                <div className={`app-container ${isMobile ? 'mobile' : ''}`}>

                  <nav className="navbar">
                    <div className="navbar-brand">
                      <img src={Logo} className="logo" alt="logo" />
                      <span>Taskly</span>
                    </div>

                    <div className="navbar-links">
                      {['today', 'featured', 'pending', 'about'].map((tab) => (
                        <button
                          key={tab}
                          className={`nav-link ${activeTab === tab ? 'active' : ''}`}
                          onClick={() => {
                            setActiveTab(tab);
                            localStorage.setItem('activeTab', tab);
                          }}
                        >
                          {tab === 'today'
                            ? "Today's Tasks"
                            : tab === 'featured'
                            ? 'Future Tasks'
                            : tab === 'pending'
                            ? 'Pending'
                            : 'About'}
                        </button>
                      ))}
                    </div>

                    <div className="profile-section">
                      <img src={Image} className="profile-pic" alt="profile" />
                      <button className="logout-btn" onClick={handleLogout}>
                        <i className="bx bx-log-out"></i>
                      </button>
                    </div>
                  </nav>

                  {/* ---------------- CONTENT AREA ---------------- */}
                  <main className="main-content">
                    {activeTab === 'today' && <TodayTasks />}
                    {activeTab === 'featured' && <CalendarApp />}
                    {activeTab === 'pending' && <PendingTasks />}
                    {activeTab === 'about' && <AboutPage />}
                  </main>

                </div>
              </CalendarProvider>
            </TaskProvider>
          ) : (
            <Signup />   
          )
        }
      />
    </Routes>
  );
};

export default App;
