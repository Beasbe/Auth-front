import { useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const BasicAuthPage = () => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleBasicAuth = async (e) => {
    e.preventDefault();
    const authHeader = "Basic " + btoa(`${credentials.username}:${credentials.password}`);
    try {
      const response = await axios.get(`${API_BASE_URL}/protected-basic`, {
        headers: { Authorization: authHeader },
      });
      setMessage(response.data.message);
    } catch {
      setMessage("❌ Ошибка авторизации");
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold text-center mb-6">Basic Auth</h2>
      <form onSubmit={handleBasicAuth} className="space-y-4">
        <input
          type="text"
          placeholder="Логин"
          value={credentials.username}
          onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="password"
          placeholder="Пароль"
          value={credentials.password}
          onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          className="w-full px-4 py-2 border rounded"
        />
        <button type="submit" className="w-full bg-green-500 text-white py-2 rounded">
          Войти через Basic Auth
        </button>
      </form>
      <p className="text-center text-green-600 mt-2">{message}</p>
    </div>
  );
};

export default BasicAuthPage;
