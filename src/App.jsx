import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomeJoinPage from './pages/HomeJoinPage';
import StudentRoomPage from './pages/StudentRoomPage';
import SoloGamePage from './pages/SoloGamePage';
import AdminAuthPage from './pages/AdminAuthPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeJoinPage />} />
      <Route path="/join/:roomCode" element={<StudentRoomPage />} />
      <Route path="/solo" element={<SoloGamePage />} />
      <Route path="/admin" element={<AdminAuthPage />} />
      <Route path="/admin/room/:roomCode" element={<AdminDashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
