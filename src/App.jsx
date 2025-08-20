import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import BasicAuthPage from "./pages/BasicAuthPage";
import RegisterPage from "./pages/RegisterPage";
import SetupDatabasePage from "./pages/SetupPage.jsx";
import GithubAuthButton from "./components/GithubAuthButton";

function App() {
  return (
    <Router>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <nav className="flex space-x-4 p-4 bg-white shadow-md w-full justify-center">
          <a href="/login" className="text-blue-500 hover:underline">Логин</a>
          <a href="/basic-auth" className="text-blue-500 hover:underline">Basic Auth</a>
          <a href="/register" className="text-blue-500 hover:underline">Регистрация</a>
          <a href="/setup-db" className="text-blue-500 hover:underline">Настройка БД</a>
          <a href="/github" className="text-blue-500 hover:underline">Github</a>
        </nav>

        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/basic-auth" element={<BasicAuthPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/setup-db" element={<SetupDatabasePage />} />
          <Route path="/github" element={<GithubAuthButton />} />
        </Routes>


      </div>
    </Router>
  );
}

export default App;