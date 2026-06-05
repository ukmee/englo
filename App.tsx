import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { MarketingLayout, AuthLayout, DashboardLayout } from './components/Layout';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { TeacherLogin } from './pages/TeacherLogin';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { DashboardHome } from './pages/DashboardHome';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { Professionals } from './pages/Professionals';
import { Lessons } from './pages/Lessons';
import { Courses } from './pages/Courses';
import { MyProfile } from './pages/MyProfile';
import { Chat } from './pages/Chat';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<'student' | 'teacher' | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLogin = (role: 'student' | 'teacher') => {
    setUserRole(role);
    if (role === 'student') {
      navigate('/dashboard');
    } else {
      navigate('/teacher-dashboard');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    navigate('/');
  };

  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname}>
        <Routes location={location}>
          {/* Marketing Routes */}
          <Route path="/" element={<MarketingLayout><Home /></MarketingLayout>} />
          
          {/* Auth Routes w/ AuthLayout */}
          <Route path="/auth/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/auth/register" element={<Signup onLogin={handleLogin} />} />
          <Route path="/teacher-login" element={<TeacherLogin onLogin={handleLogin} />} />
          
          {/* Teacher Routes */}
          <Route path="/teacher-dashboard" element={userRole === 'teacher' ? <TeacherDashboard onLogout={handleLogout} /> : <Navigate to="/teacher-login" />} />

          {/* Dashboard Routes (Student) */}
          <Route path="/dashboard" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><DashboardHome /></DashboardLayout> : <Navigate to="/auth/login" />} />
          <Route path="/dashboard/services" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><Services /></DashboardLayout> : <Navigate to="/auth/login" />} />
          <Route path="/dashboard/services/:id" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><ServiceDetail /></DashboardLayout> : <Navigate to="/auth/login" />} />
          <Route path="/dashboard/professionals" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><Professionals /></DashboardLayout> : <Navigate to="/auth/login" />} />
          <Route path="/dashboard/lessons" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><Lessons /></DashboardLayout> : <Navigate to="/auth/login" />} />
          <Route path="/dashboard/courses" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><Courses /></DashboardLayout> : <Navigate to="/auth/login" />} />
          <Route path="/dashboard/chat" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><Chat /></DashboardLayout> : <Navigate to="/auth/login" />} />
          <Route path="/dashboard/profile" element={userRole === 'student' ? <DashboardLayout userRole={userRole} onLogout={handleLogout}><MyProfile /></DashboardLayout> : <Navigate to="/auth/login" />} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </AnimatePresence>
  );
};

export default App;