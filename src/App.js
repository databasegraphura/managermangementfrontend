import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Import your page/layout components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import TotalProjects from './pages/TotalProjects';
import WorkingProjects from './pages/WorkingProjects';
import TeamMembers from './pages/TeamMembers';
import ManagerReport from './pages/ManagerReport';
import ReceivedData from './pages/ReceivedData';
import TransferDataToFDBK from './pages/TransferDataToFDBK';
import Review from './pages/Review';
import TeamReport from './pages/TeamReport';
import Salary from './pages/Salary';
import Proposals from './pages/Proposals';
import CustomPlan from './pages/CustomPlan';
import WorkOrder from './pages/WorkOrder';
import EditProfile from './pages/EditProfile';
import Settings from './pages/Settings';
// Note: A separate Logout component might not be needed if handled in Header/Sidebar
// import Logout from './pages/Logout'; 

// Import the LoginPage you created
import LoginPage from './pages/Login'; // Assuming you saved it in 'src/pages/Login.js'

// Main Layout Component (for the authenticated part of the app)
const MainLayout = ({ children, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="layout">
      <Sidebar isOpen={sidebarOpen} onLogout={onLogout} />
      <div className={`main ${!sidebarOpen ? 'expanded' : ''}`}>
        <Header
          onToggleSidebar={toggleSidebar}
          onLogout={onLogout}
        />
        <div className="content">
          {children}
        </div>
      </div>
    </div>
  );
};

// A wrapper for protected routes
const ProtectedRoute = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to. This allows us to send them along to that page after login.
    return <Navigate to="/login" replace />;
  }
  return children;
};


function App() {
  // State to track if user is authenticated
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check for auth token in localStorage on initial component mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false); // Finished checking for token
  }, []);

  // Function to be passed to LoginPage to update auth state
  const handleLogin = (user, token) => {
    localStorage.setItem('authToken', token);
    setIsAuthenticated(true);
  };

  // Function to handle user logout
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
  };

  // While checking for the token, we can show a loading spinner or null
  if (isLoading) {
    return <div>Loading...</div>; // Or a proper loading component
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            !isAuthenticated ? (
              <LoginPage onLogin={handleLogin} />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />

        <Route
          path="/*"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <MainLayout onLogout={handleLogout}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/total-projects" element={<TotalProjects />} />
                  <Route path="/working-projects" element={<WorkingProjects />} />
                  <Route path="/team-members" element={<TeamMembers />} />
                  <Route path="/manager-report" element={<ManagerReport />} />
                  <Route path="/received-data" element={<ReceivedData />} />
                  <Route path="/transfer-data" element={<TransferDataToFDBK />} />
                  <Route path="/review" element={<Review />} />
                  <Route path="/team-report" element={<TeamReport />} />
                  <Route path="/salary" element={<Salary />} />
                  <Route path="/proposals" element={<Proposals />} />
                  <Route path="/custom-plan" element={<CustomPlan />} />
                  <Route path="/work-order" element={<WorkOrder />} />
                  <Route path="/edit-profile" element={<EditProfile />} />
                  <Route path="/settings" element={<Settings />} />
                  {/* Redirect any other nested path to the dashboard */}
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
