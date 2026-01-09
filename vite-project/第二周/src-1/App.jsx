import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import MessageBoard from './pages/MessageBoard';
import { useState, useEffect } from 'react';

function App() {
  // 模拟token存储（实际用localStorage）
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [currentUser, setCurrentUser] = useState(localStorage.getItem('currentUser') || '');

  // 权限控制：未登录则重定向到登录页
  const PrivateRoute = ({ children }) => {
    return token ? children : <Navigate to="/login" />;
  };

  useEffect(() => {
    // 同步token到localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('currentUser', currentUser);
  }, [token, currentUser]);

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={<Login setToken={setToken} setCurrentUser={setCurrentUser} />} 
        />
        <Route 
          path="/message-board" 
          element={
            <PrivateRoute>
              <MessageBoard currentUser={currentUser} />
            </PrivateRoute>
          } 
        />
        <Route path="*" element={<Navigate to={token ? "/message-board" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;