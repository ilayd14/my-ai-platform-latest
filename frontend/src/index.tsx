import React, { useEffect, useState, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from "./components/theme-provider";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ErrorBoundary from './components/ErrorBoundary';
import ErrorPage from './components/ErrorPage';
import { handleApiError } from './lib/errorHandler';
import CreateQuizPage from "./pages/CreateQuizPage.tsx";
import HomePage from "./pages/HomePage.tsx";
import PastQuizzesPage from "./pages/PastQuizzesPage.tsx";
import QuizDetailsPage from "./pages/QuizDetailsPage.tsx";
import ProfileSettingsPage from "./pages/ProfileSettingsPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import './index.css';

// Profile Dropdown Component
const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    // Handle logout logic here
    console.log('User logged out');
    // In a real app, you would typically clear auth state and redirect
    // navigate('/login');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        id="user-menu-button"
        aria-expanded="false"
        aria-haspopup="true"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="sr-only">Open user menu</span>
        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
          K
        </div>
      </button>

      {isOpen && (
        <div
          className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="user-menu-button"
          tabIndex={-1}
        >
          <div className="px-4 py-2 text-sm text-gray-700 border-b">
            <p className="font-medium">Kullanıcı Adı</p>
            <p className="text-gray-500 text-xs">kullanici@example.com</p>
          </div>
          <Link
            to="/profile-settings"
            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            role="menuitem"
            tabIndex={-1}
            id="user-menu-item-0"
          >
            <svg className="h-5 w-5 mr-2 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            Profil Ayarları
          </Link>
          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            role="menuitem"
            tabIndex={-1}
            id="user-menu-item-2"
          >
            Çıkış Yap
          </button>
        </div>
      )}
    </div>
  );
};

// This would typically come from your auth context/provider
const isAuthenticated = false; // Set to true to see the profile dropdown

// Global error handler for uncaught errors
const handleGlobalError = (event: ErrorEvent) => {
  event.preventDefault();
  handleApiError(event.error || new Error('An unexpected error occurred'));
};

// Global promise rejection handler
const handleRejection = (event: PromiseRejectionEvent) => {
  event.preventDefault();
  handleApiError(event.reason || new Error('An unexpected error occurred'));};

const App = () => {
  useEffect(() => {
    // Add global error handlers
    window.addEventListener('error', handleGlobalError);
    window.addEventListener('unhandledrejection', handleRejection);

    return () => {
      // Cleanup
      window.removeEventListener('error', handleGlobalError);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Router>
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <div className="flex-shrink-0 flex items-center">
                  <Link to="/" className="text-xl font-bold text-gray-800">
                    Quillify
                  </Link>
                </div>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  <Link to="/" className="border-indigo-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Ana Sayfa
                  </Link>
                  <Link to="/create-quiz" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Quiz Oluştur
                  </Link>
                  <Link to="/past-quizzes" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Geçmiş Quizlerim
                  </Link>
                </div>
              </div>
              
              {isAuthenticated ? (
                <div className="hidden sm:ml-6 sm:flex sm:items-center">
                  <div className="relative">
                    <ProfileDropdown />
                  </div>
                </div>
              ) : (
                <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium"
                  >
                    Giriş Yap
                  </Link>
                  <Link
                    to="/login?signup=true"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                  >
                    Kayıt Ol
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route 
              path="/" 
              element={<HomePage />} 
              errorElement={<ErrorPage />}
            />
            <Route 
              path="/create-quiz" 
              element={<CreateQuizPage />} 
              errorElement={<ErrorPage />}
            />
            <Route 
              path="/past-quizzes" 
              element={<PastQuizzesPage />} 
              errorElement={<ErrorPage />}
            />
            <Route 
              path="/quiz/:id" 
              element={<QuizDetailsPage />} 
              errorElement={<ErrorPage />}
            />
            <Route 
              path="/profile-settings" 
              element={<ProfileSettingsPage />} 
              errorElement={<ErrorPage />}
            />
            <Route 
              path="/login" 
              element={<LoginPage />} 
              errorElement={<ErrorPage />}
            />
            <Route 
              path="*" 
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="p-8 bg-white rounded-lg shadow-md text-center">
                    <h1 className="text-2xl font-bold text-gray-800 mb-4">404 - Sayfa Bulunamadı</h1>
                    <p className="text-gray-600 mb-6">Aradığınız sayfa mevcut değil veya taşınmış olabilir.</p>
                    <Link 
                      to="/" 
                      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                    >
                      Ana Sayfaya Dön
                    </Link>
                  </div>
                </div>
              } 
              errorElement={<ErrorPage />}
            />
          </Routes>
        </main>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
