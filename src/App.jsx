import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Pages/login';
import Dashboard from './Pages/Dashboard';
import Admin from './Pages/Admin';
import Owner from './Pages/Owner';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Admin" element={
          <ProtectedRoute role="admin">
            <Admin />
          </ProtectedRoute>
        } />
        <Route path="/Owner" element={
          <ProtectedRoute role="owner">
            <Owner />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
