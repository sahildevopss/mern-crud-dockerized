import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

const EditUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("Female");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await axios.get("/users/" + id);

        setName(res.data.name);
        setEmail(res.data.email);
        setGender(res.data.gender);
      } catch (error) {
        console.error(error);
        setError("Unable to load user information.");
      }
    };

    getUser();
  }, [id]);

  const updateUser = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }

    try {
      setError("");

      await axios.patch(`/users/${id}`, {
        name,
        email,
        gender,
      });

      navigate("/");
    } catch (error) {
      console.error(error);
      setError("Unable to update user. Please try again.");
    }
  };

  return (
    <div className="form-page">
      <div className="form-header">
        <h1 className="title">Edit User</h1>
        <p className="subtitle">Update user information</p>
      </div>

      <div className="form-card">
        {error && (
          <div className="notification is-danger is-light">
            {error}
          </div>
        )}

        <form onSubmit={updateUser}>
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
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;
