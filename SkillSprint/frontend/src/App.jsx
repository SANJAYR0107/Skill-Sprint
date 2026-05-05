import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import Layout from "./components/Layout";

const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const About = lazy(() => import("./pages/About"));
const Support = lazy(() => import("./pages/Support"));
const MockTests = lazy(() => import("./pages/MockTests"));
const MockProblem = lazy(() => import("./pages/MockProblem"));
const MockInterview = lazy(() => import("./pages/MockInterview"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const SkillProgress = lazy(() => import("./pages/SkillProgress"));
const StudyPlanner = lazy(() => import("./pages/StudyPlanner"));
const ResumeAnalyzer = lazy(() => import("./pages/ResumeAnalyzer"));
const SolvedProblems = lazy(() => import("./pages/SolvedProblems"));
const SubmissionHistory = lazy(() => import("./pages/SubmissionHistory"));
const Courses = lazy(() => import("./pages/Courses"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const AdminDiagnostics = lazy(() => import("./pages/AdminDiagnostics"));
const MistakesReview = lazy(() => import("./pages/MistakesReview"));
const PlacementMode = lazy(() => import("./pages/PlacementMode"));
const Aptitude = lazy(() => import("./pages/Aptitude"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="app-loading">Loading...</div>}>
        <Routes>

          {/* PUBLIC */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* PROTECTED */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<About />} />
              <Route path="/support" element={<Support />} />
              <Route path="/study-planner" element={<StudyPlanner />} />
              <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
              <Route path="/placement-mode" element={<PlacementMode />} />
              <Route path="/aptitude" element={<Aptitude />} />
              <Route path="/solved-problems" element={<SolvedProblems />} />
              <Route path="/submissions" element={<SubmissionHistory />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:slug" element={<CourseDetail />} />
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDiagnostics />} />
              </Route>
              <Route path="/mistakes" element={<MistakesReview />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/mock-tests" element={<MockTests />} />
              <Route path="/mock-tests/:slug" element={<MockProblem />} />
              <Route path="/mock-interview" element={<MockInterview />} />
              <Route path="/skill-progress" element={<SkillProgress />} />
            </Route>
          </Route>

          {/* DEFAULT */}
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

