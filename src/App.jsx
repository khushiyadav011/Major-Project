import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ItemsProvider } from './context/ItemsContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CreateListing from './pages/CreateListing';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import ItemDetail from './pages/ItemDetail';

function App() {
  return (
    <AuthProvider>
      <ItemsProvider>
        <Router>
          <div className="min-h-screen bg-light flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow">
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/create-listing" element={<CreateListing />} />
                <Route path="/item/:id" element={<ItemDetail />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ItemsProvider>
    </AuthProvider>
  );
}

// Helper to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default App;
