import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    handleUser();
  }, []);

  const handleUser = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      await axios.delete(`/users/${id}`);
      await handleUser();
    } catch (err) {
      console.error(err);
      setError("Unable to delete the user. Please try again.");
    }
  };

  return (
    <div className="user-page">
      <header className="page-header">
        <div className="header-content">
          <h1 className="title">User Management</h1>
          <p className="subtitle">
            Manage users and their information
          </p>
        </div>

        <Link to="/add" className="button is-success add-user-button">
          + Add User
        </Link>
      </header>

      {error && (
        <div className="notification is-danger is-light">
          {error}
        </div>
      )}

      <section className="user-card">
        {loading ? (
          <div className="notification is-info is-light">
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div className="empty-state">
            <h2>No users found</h2>
            <p>Add your first user to get started.</p>

            <Link to="/add" className="button is-success mt-4">
              + Add User
            </Link>
          </div>
        ) : (
          <div className="table-container">
            <table className="table is-fullwidth user-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Gender</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>

                    <td className="user-name">
                      {user.name}
                    </td>

                    <td>{user.email}</td>

                    <td>
                      <span
                        className={`gender-badge ${
                          user.gender === "Female"
                            ? "female"
                            : "male"
                        }`}
                      >
                        {user.gender}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <Link
                          to={`/edit/${user._id}`}
                          className="button is-info is-small"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => deleteUser(user._id)}
                          className="button is-danger is-small"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default UserList;
