import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import GenerateAIQuiz from "./pages/GenerateAIQuiz";
import AttemptQuiz from "./pages/AttemptQuiz";
import Analytics from "./pages/Analytics";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/generate" element={<GenerateAIQuiz />} />
        <Route path="/quiz/:id" element={<AttemptQuiz />} />
        <Route
        path="/quiz/:id/analytics"
        element={
        <ProtectedRoute>
           <Analytics/>
        </ProtectedRoute>
  }
/>


        {/* Private */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* 404 */}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
