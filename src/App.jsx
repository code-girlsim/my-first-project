import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);


  if (loading)
    return <p className="text-center mt-10 text-lg">Loading users...</p>;
  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;


  const cities = [...new Set(users.map((u) => u.address.city))];

  
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase());

    const matchesCity = cityFilter ? u.address.city === cityFilter : true;

    return matchesSearch && matchesCity;
  });

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        User Profile Directory
      </h1>

      
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name or username..."
          className="flex-1 p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
        >
          <option value="">All Cities</option>
          {cities.map((city, idx) => (
            <option key={idx} value={city}>
              {city}
            </option>
          ))}
        </select>

        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p className="text-center mt-6">No users match your search.</p>
      )}
    </div>
  );
}

// --- UserCard Component ---
function UserCard({ user }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg transition">
      <h2 className="text-xl font-bold">{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Company: {user.company.name}</p>
      <p>City: {user.address.city}</p>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="mt-3 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
      >
        {showDetails ? "Hide Details" : "View More"}
      </button>

      {showDetails && (
        <div className="mt-3 text-sm text-gray-700 dark:text-gray-300">
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
        </div>
      )}
    </div>
  );
}

export default App;