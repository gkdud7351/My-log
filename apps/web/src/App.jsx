import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./Page/Dashboard";
import Budget from "./Page/Budget";
import Diary from "./Page/Diary";
import Projects from "./Page/Projects";
import StudyNotes from "./Page/StudyNotes";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/diary" element={<Diary />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/studynotes" element={<StudyNotes />} />
      </Routes>
    </Layout>
  );
}
