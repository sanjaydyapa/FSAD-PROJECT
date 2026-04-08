import { useState, useEffect } from 'react';
import Dashboard from './Dashboard';
import Login from './Login';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setSelectedCourse(null);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div>
      <Dashboard 
        onLogout={handleLogout} 
        selectedCourse={selectedCourse}
        onCourseSelect={setSelectedCourse}
        onCourseClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}

export default App;