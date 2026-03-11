
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import FullStackDev from './pages/roles/FullStackDev';
import UIUXDesign from './pages/roles/UIUXDesign';
import DataScience from './pages/roles/DataScience';
import AIEngineer from './pages/roles/AIEngineer';

// Student Components
import Dashboard from './student/Dashboard';
import InternshipDetails from './student/InternshipDetails';
import SearchInternship from './student/SearchInternship';
import ApplyInternship from './student/ApplyInternship';
import MyApplications from './student/MyApplications';
import StudentProfile from './student/StudentProfile';
import SavedInternships from './student/SavedInternships';
import StudentSettings from './student/StudentSettings';

// Company Components
import CompDashboard from './company/CompDashboard';
import PostInternship from './company/PostInternship';
import ManageInternship from './company/ManageInternship';
import EditInternship from './company/EditInternship';
import Applicants from './company/Applicants';
import CompManageApplications from './company/ManageApplications';
import CompanyProfile from './company/CompanyProfile';
import CompAnalytics from './company/CompAnalytics';
import CompanySettings from './company/CompanySettings';

// ==========================================
// ADMIN MODULE — New SaaS Dashboard
// ==========================================
import AdminDashboard from './admin/AdminDashboard';
import ManageUsers from './admin/ManageUsers';
import ManageInternPosts from './admin/ManageInternPosts';
import ManageApplications from './admin/ManageApplications';
import Analytics from './admin/Analytics';
import Reports from './admin/Reports';
import AdminSettings from './admin/AdminSettings';

// Legacy admin pages (kept for backward compat)
import ManageStudents from './admin/ManageStudents';
import ManageCompanies from './admin/ManageCompanies';
import ManageFeedback from './admin/ManageFeedback';
import ManageExperiences from './admin/ManageExperiences';

// Support Components
import FAQ from './support/FAQ';
import Feedback from './support/Feedback';
import SupportForm from './support/SupportForm';
import Contact from './support/Contact';
import ResumeTips from './support/ResumeTips';
import FullStack from './support/FullStack';

// Auth Components
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored" />
      <Routes>
        {/* ========== ADMIN ROUTES ========== */}
        <Route path="/admin/*" element={
          <ProtectedRoute allowedRole="admin">
            <Routes>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="internships" element={<ManageInternPosts />} />
              <Route path="applications" element={<ManageApplications />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="reports" element={<Reports />} />
              <Route path="feedback" element={<ManageFeedback />} />
              <Route path="experiences" element={<ManageExperiences />} />
              <Route path="settings" element={<AdminSettings />} />
              {/* Legacy compatible routes */}
              <Route path="manage-students" element={<ManageStudents />} />
              <Route path="manage-companies" element={<ManageCompanies />} />
              <Route path="manage-posts" element={<ManageInternPosts />} />
            </Routes>
          </ProtectedRoute>
        } />

        {/* ========== STUDENT ROUTES ========== */}
        <Route path="/student/*" element={
          <ProtectedRoute allowedRole="student">
            <Routes>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="search" element={<SearchInternship />} />
              <Route path="internship/:id" element={<InternshipDetails />} />
              <Route path="apply/:id" element={<ApplyInternship />} />
              <Route path="status" element={<MyApplications />} />
              <Route path="saved" element={<SavedInternships />} />
              <Route path="settings" element={<StudentSettings />} />
            </Routes>
          </ProtectedRoute>
        } />

        {/* ========== COMPANY ROUTES ========== */}
        <Route path="/company/*" element={
          <ProtectedRoute allowedRole="company">
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow pt-4">
                <Routes>
                  <Route path="dashboard" element={<CompDashboard />} />
                  <Route path="profile" element={<CompanyProfile />} />
                  <Route path="post" element={<PostInternship />} />
                  <Route path="manage" element={<ManageInternship />} />
                  <Route path="edit/:id" element={<EditInternship />} />
                  <Route path="applicants" element={<CompManageApplications />} />
                  <Route path="applicants/:id" element={<Applicants />} />
                  <Route path="analytics" element={<CompAnalytics />} />
                  <Route path="settings" element={<CompanySettings />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />

        {/* ========== PUBLIC ROUTES ========== */}
        <Route
          path="/*"
          element={
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow pt-4">
                <Routes>
                  {/* Redirect-away-from-if-logged-in routes */}
                  <Route path="/" element={<PublicRoute><Home /></PublicRoute>} />
                  <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                  <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />

                  {/* Static Public Routes */}
                  <Route path="/about" element={<About />} />
                  <Route path="/support/faq" element={<FAQ />} />
                  <Route path="/support/feedback" element={<Feedback />} />
                  <Route path="/support/contact" element={<Contact />} />
                  <Route path="/support" element={<SupportForm />} />
                  <Route path="/support/resume" element={<ResumeTips />} />
                  <Route path="/support/fullstack" element={<FullStack />} />
                  <Route path="/roles/full-stack-developer" element={<FullStackDev />} />
                  <Route path="/roles/ui-ux-designer" element={<UIUXDesign />} />
                  <Route path="/roles/data-science" element={<DataScience />} />
                  <Route path="/roles/ai-engineer" element={<AIEngineer />} />

                  {/* 404 */}
                  <Route path="*" element={
                    <div style={{ padding: '100px', textAlign: 'center' }}>
                      <h2 className="text-2xl font-bold text-slate-400">404 - Page Not Found</h2>
                      <Link to="/" className="text-indigo-600 hover:underline">Go Home</Link>
                    </div>
                  } />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;