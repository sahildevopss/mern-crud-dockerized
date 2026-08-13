import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const AddUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("Female");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const saveUser = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }

    try {
      setError("");

      await axios.post("/users", {
        name,
        email,
        gender,
      });

      navigate("/");
    } catch (error) {
      console.error(error);
      setError("Unable to create user. Please try again.");
    }
  };

  return (
    <div className="form-page">
      <div className="form-header">
        <h1 className="title">Add New User</h1>
        <p className="subtitle">Create a new user account</p>
      </div>

      <div className="form-card">
        {error && (
          <div className="notification is-danger is-light">
            {error}
          </div>
        )}

        <form onSubmit={saveUser}>
          <div className="field">
            <label className="label">Name</label>
            <div className="control">
              <input
                type="text"
                name="name"
                className="input"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label className="label">Email</label>
            <div className="control">
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label className="label">Gender</label>
            <div className="control">
              <div className="select is-fullwidth">
                <select
                  name="gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <Link to="/" className="button is-light">
              Cancel
            </Link>

            <button type="submit" className="button is-success">
              Save User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
