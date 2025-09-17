import React, { useState, useEffect } from "react";
import { Search, Plus, RefreshCw, Users } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Import components
import Toast from "./components/Toast";
import UserRow from "./components/UserRow";
import AddUserModal from "./components/AddUserModal";

const App = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  // ✅ Show toast
  const showToast = (message, type = "info") => {
    setToast({ show: true, message, type });
    setTimeout(() => hideToast(), 3000); // auto-hide
  };

  const hideToast = () => {
    setToast({ show: false, message: "", type: "" });
  };

  // ✅ Fetch users from API
  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://dummyjson.com/users");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const apiUsers = data.users || [];

      // Preserve locally added users
      const localUsers = users.filter((user) => user.isLocal);
      const combinedUsers = [...apiUsers, ...localUsers];

      setUsers(combinedUsers);
      setFilteredUsers(combinedUsers);

      showToast(`Successfully loaded ${apiUsers.length} users from API`, "success");
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to fetch users. Please check your internet connection and try again.");
      showToast("Failed to fetch users from API", "error");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Initial load
  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Search filter
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredUsers(users);
      return;
    }

    const searchLower = searchTerm.toLowerCase();
    const filtered = users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      const companyName = (user.company?.name || "").toLowerCase();
      const role = (user.company?.title || user.role || "").toLowerCase();
      const country = (user.address?.country || "").toLowerCase();
      const email = (user.email || "").toLowerCase();

      return (
        fullName.includes(searchLower) ||
        companyName.includes(searchLower) ||
        role.includes(searchLower) ||
        country.includes(searchLower) ||
        email.includes(searchLower)
      );
    });

    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  // ✅ Add user
  const handleAddUser = (newUser) => {
    setUsers((prev) => [newUser, ...prev]);
    setFilteredUsers((prev) => [newUser, ...prev]); // also update filtered list
    showToast(`${newUser.firstName} ${newUser.lastName} has been added successfully`, "success");
  };

  // ✅ Delete user
  const handleDeleteUser = (userId) => {
    const userToDelete = users.find((user) => user.id === userId);
    setUsers((prev) => prev.filter((user) => user.id !== userId));
    setFilteredUsers((prev) => prev.filter((user) => user.id !== userId));
    showToast(`${userToDelete?.firstName || "User"} ${userToDelete?.lastName || ""} has been removed`, "info");
  };

  // ✅ Refresh handler
  const handleRefresh = () => {
    fetchUsers();
  };

  // ✅ Stats
  const stats = {
    total: users.length,
    local: users.filter((user) => user.isLocal).length,
    api: users.filter((user) => !user.isLocal).length,
    filtered: filteredUsers.length,
  };

  return (
    <div className="App">
      {/* Header */}
      <div className="app-header">
        <div className="container text-center">
          <h1 className="app-title">User Management System</h1>
          <p className="app-subtitle">Manage users with search, add, and delete functionality</p>
        </div>
      </div>

      <div className="container-fluid">
        {/* ✅ Statistics Cards */}
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="stats-card">
              <div className="stats-number">{stats.total}</div>
              <div className="stats-label">Total Users</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stats-card">
              <div className="stats-number">{stats.api}</div>
              <div className="stats-label">API Users</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stats-card">
              <div className="stats-number">{stats.local}</div>
              <div className="stats-label">Local Users</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stats-card">
              <div className="stats-number">{stats.filtered}</div>
              <div className="stats-label">Showing</div>
            </div>
          </div>
        </div>

        {/* ✅ Control Panel */}
        <div className="control-panel mb-3">
          <div className="row g-3 align-items-center">
            <div className="col-md-6 col-lg-4">
              <div className="input-group search-input-group">
                <span className="input-group-text">
                  <Search size={18} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-6 col-lg-8">
              <div className="d-flex gap-2 justify-content-md-end">
                <button
                  className={`btn btn-success ${loading ? "btn-loading" : ""}`}
                  onClick={handleRefresh}
                  disabled={loading}
                >
                  <RefreshCw size={18} className="me-1" />
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-1" />
                      Loading...
                    </>
                  ) : (
                    "Refresh"
                  )}
                </button>

                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                  <Plus size={18} className="me-1" />
                  Add User
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Error Alert */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <strong>Error!</strong> {error}
            <button type="button" className="btn-close" onClick={() => setError("")}></button>
          </div>
        )}

        {/* ✅ Users Table */}
        <div className="users-table-card">
          <div className="users-table-header">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0 d-flex align-items-center">
                <Users size={20} className="me-2" />
                Users Directory
              </h5>
              <div className="d-flex gap-2">
                {searchTerm && <span className="badge bg-info">Search: "{searchTerm}"</span>}
                <span className="badge bg-secondary">
                  {filteredUsers.length} of {users.length}
                </span>
              </div>
            </div>
          </div>

          {/* ✅ Render user rows */}
          <div className="users-table-body">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <UserRow key={user.id} user={user} onDelete={handleDeleteUser} />
              ))
            ) : (
              <p className="text-center p-3">No users found.</p>
            )}
          </div>
        </div>
      </div>

      {/* ✅ Add User Modal */}
      {showModal &&  <AddUserModal show={showModal} onAddUser={handleAddUser} onClose={() => setShowModal(false)} />}

      {/* ✅ Toast */}
      {toast.show && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default App;
