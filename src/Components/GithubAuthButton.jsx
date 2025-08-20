import React from "react";
const API_BASE_URL = "http://localhost:8000";

function GithubAuthButton() {
  const handleGithubLogin = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/github`);
      const data = await response.json();
      window.location.href = data.url; // Перенаправление на GitHub OAuth
    } catch (error) {
      console.error("Ошибка авторизации через GitHub:", error);
    }
  };

  return (
    <button className="bg-black text-white py-2 px-4 rounded hover:bg-gray-800" onClick={handleGithubLogin}>
      Войти через GitHub
    </button>
  );
}

export default GithubAuthButton;
