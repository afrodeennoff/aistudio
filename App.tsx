
import React, { useState, Suspense, lazy, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import Differentiators from './components/Differentiators';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Qualification from './components/Qualification';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AnalysisDemo from './components/AnalysisDemo';
import ErrorBoundary from './components/ErrorBoundary';
import Loading from './components/Loading';
import { StoreProvider, useStore } from './context/Store';

// Lazy load heavy components
const Dashboard = lazy(() => import('./components/Dashboard'));
const Login = lazy(() => import('./components/Login'));

// Inner App Component to consume Context
const AppContent: React.FC = () => {
  const { user, isLoading, login } = useStore();
  const [view, setView] = useState<'landing' | 'login' | 'dashboard'>('landing');

  // React to auth state changes
  useEffect(() => {
    if (user) {
      setView('dashboard');
    } else if (view === 'dashboard') {
      setView('landing');
    }
  }, [user]);

  const handleDirectLogin = async () => {
    // TEMPORARY: Direct login for testing
    await login('dev@deltalytix.app', 'bypass_auth');
  };

  if (isLoading) return <Loading />;

  const renderContent = () => {
    if (view === 'dashboard' && user) {
      return <Dashboard />;
    }

    if (view === 'login') {
      return <Login onBack={() => setView('landing')} />;
    }

    return (
      <>
        <div className="fixed inset-0 grid-pattern pointer-events-none opacity-50"></div>
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <Navigation onAccessPortal={handleDirectLogin} />
        <main className="flex-grow relative z-10">
          <Hero onStart={handleDirectLogin} />
          <ProblemStatement />
          <AnalysisDemo />
          <Differentiators />
          <HowItWorks />
          <Features />
          <Qualification />
          <CTA onStart={handleDirectLogin} />
        </main>
        <Footer />
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-teal-500/30 relative bg-[#050505]">
      <Suspense fallback={<Loading />}>
        {renderContent()}
      </Suspense>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </ErrorBoundary>
  );
};

export default App;