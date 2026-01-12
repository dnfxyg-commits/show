
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import EnterpriseDetail from './components/EnterpriseDetail';
import EnterprisesPage from './components/EnterprisesPage';
import NewsPage from './components/NewsPage';
import AppointmentPage from './components/AppointmentPage';
import ApplyToJoinPage from './components/ApplyToJoinPage';
import Footer from './components/Footer';
import { Enterprise } from './types';

import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './components/LoginPage';

type PageType = 'home' | 'detail' | 'enterprises' | 'news' | 'appointment' | 'join' | 'login';


const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedEnterpriseId, setSelectedEnterpriseId] = useState<string | null>(null);
  const [initialEnterpriseData, setInitialEnterpriseData] = useState<Enterprise | null>(null);
  const { isAuthenticated, user, logout } = useAuth();

  const navigateToHome = () => {
    window.location.hash = 'home';
  };

  const navigateToEnterprises = () => {
    window.location.hash = 'enterprises-list';
  };

  const navigateToNews = () => {
    window.location.hash = 'news-list';
  };

  const navigateToAppointment = () => {
    window.location.hash = 'appointment';
  };

  const navigateToJoin = () => {
    window.location.hash = 'apply-to-join';
  };

  const navigateToLogin = () => {
    window.location.hash = 'login';
  };

  const navigateToDetail = (enterprise: Enterprise) => {
    // We pass the full object as initial data to avoid immediate loading state
    setInitialEnterpriseData(enterprise);
    window.location.hash = enterprise.id;
  };

  // Centralized router based on hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');

      if (hash === '' || hash === 'home') {
        setCurrentPage('home');
        setSelectedEnterpriseId(null);
        window.scrollTo(0, 0);
      } else if (hash === 'enterprises-list') {
        setCurrentPage('enterprises');
        setSelectedEnterpriseId(null);
        window.scrollTo(0, 0);
      } else if (hash === 'news-list') {
        setCurrentPage('news');
        setSelectedEnterpriseId(null);
        window.scrollTo(0, 0);
      } else if (hash === 'appointment') {
        setCurrentPage('appointment');
        setSelectedEnterpriseId(null);
        window.scrollTo(0, 0);
      } else if (hash === 'apply-to-join') {
        setCurrentPage('join');
        setSelectedEnterpriseId(null);
        window.scrollTo(0, 0);
      } else if (hash === 'login') {
        setCurrentPage('login');
        window.scrollTo(0, 0);
      } else {
        // Assume hash is an enterprise ID
        setSelectedEnterpriseId(hash);
        setCurrentPage('detail');
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (currentPage === 'login') {
    return <LoginPage onLoginSuccess={navigateToHome} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onHomeClick={navigateToHome}
        onEnterprisesClick={navigateToEnterprises}
        onNewsClick={navigateToNews}
        onAppointmentClick={navigateToAppointment}
      />

      {/* Optional: Show user status/logout in a top bar or modify Header */}
      {isAuthenticated && user && (
        <div className="bg-slate-100 px-4 py-1 text-xs text-right text-slate-500 border-b">
          Logged in as {user.username} | <button onClick={logout} className="text-red-500 hover:underline">Logout</button>
        </div>
      )}

      <main className="flex-grow pt-16">
        {currentPage === 'home' && (
          <Home
            onEnterpriseSelect={navigateToDetail}
            onExploreClick={navigateToEnterprises}
          />
        )}
        {currentPage === 'enterprises' && (
          <EnterprisesPage onEnterpriseSelect={navigateToDetail} />
        )}
        {currentPage === 'news' && (
          <NewsPage />
        )}
        {currentPage === 'appointment' && (
          <AppointmentPage />
        )}
        {currentPage === 'join' && (
          <ApplyToJoinPage />
        )}
        {currentPage === 'detail' && selectedEnterpriseId && (
          <EnterpriseDetail
            enterpriseId={selectedEnterpriseId}
            initialData={initialEnterpriseData}
          />
        )}
      </main>

      <Footer onAppointmentClick={navigateToAppointment} onJoinClick={navigateToJoin} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
