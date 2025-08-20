import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const SetupPage = () => {
  const handleSetup = async () => {
    await axios.post(`${API_BASE_URL}/setup`);
    alert("База данных инициализирована!");
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Настройка БД</h2>
      <button onClick={handleSetup} className="bg-red-500 text-white py-2 px-4 rounded">
        Инициализировать БД
      </button>
    </div>
  );
};

export default SetupPage;
