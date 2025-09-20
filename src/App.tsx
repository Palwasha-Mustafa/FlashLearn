import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Index from "./pages/index";          // ✅ Import Home
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Categories from "./pages/Categories";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";
import Flashcards from "./pages/Flashcards"; // ✅ NEW: Import Flashcards page

const App: React.FC = () => {
  return (
    <>
      <Header />
      <Routes>
        {/* ✅ Landing page shows Hero + CategoriesSection */}
        <Route path="/" element={<Index />} /> 

        {/* ✅ Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ Protected Routes */}
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <Categories /> {/* ✅ Locked/Unlocked UI */}
            </ProtectedRoute>
          }
        />

        {/* ✅ Flashcards Route (Protected) */}
        <Route
          path="/flashcards/:category"
          element={
            <ProtectedRoute>
              <Flashcards /> {/* ✅ Flashcards page for unlocked categories */}
            </ProtectedRoute>
          }
        />

        {/* ✅ Admin Panel (Protected & Admin Only) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminPanel /> {/* ✅ Admin panel UI */}
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
