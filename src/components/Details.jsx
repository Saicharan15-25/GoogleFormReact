import React, { useEffect, useState } from "react";
import "./details.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Details() {
  const [details, setdetails] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const navigate = useNavigate();

  const goToForm = () => {
    navigate("/form");
  };

  const handleDelete = (id) => {
    setSelectedId(id);
    setShowPopup(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/delete/${selectedId}`);
      setdetails(details.filter((user) => user.id !== selectedId));
      setShowPopup(false);
      setSelectedId(null);
    } catch (e) {
      console.error("Delete failed:", e);
      alert("Failed to delete user");
    }
  };

  const cancelDelete = () => {
    setShowPopup(false);
    setSelectedId(null);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/details");
        setdetails(res.data);
      } catch (e) {
        console.error("Error fetching data:", e);
        alert("Error fetching data");
      }
    };

    fetchData();
  }, []);

  const deletePopup = showPopup && (
    <div className="popup-overlay">
      <div className="popup">
        <p>Are you sure you want to delete this user?</p>
        <div className="popup-buttons">
          <button onClick={confirmDelete} className="confirm-btn">
            Yes, Delete
          </button>
          <button onClick={cancelDelete} className="cancel-btn">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  const [showEditPopup, setShowEditPopup] = useState(false);
  const [editUser, setEditUser] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    address: "",
    comments: "",
  });

  const handleEdit = (user) => {
    setEditUser(user); // open popup with this user's data
    setShowEditPopup(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditUser((prev) => ({ ...prev, [name]: value }));
  };

  const confirmEdit = async () => {
    try {
      await axios.put(`http://localhost:3000/update/${editUser.id}`, editUser);
      console.log("Updating user:", editUser);
      // Update the table locally
      setdetails((prev) =>
        prev.map((u) => (u.id === editUser.id ? editUser : u))
      );
      setShowEditPopup(false);
    } catch (e) {
      console.error("Update failed:", e);
      alert("Failed to update user");
    }
  };

  const editPopup = showEditPopup && (
    <div className="popup-overlay">
      <div className="popup">
        <h3>Edit User</h3>
        <input
          type="text"
          name="name"
          value={editUser.name}
          onChange={handleEditChange}
          placeholder="Name"
        />
        <input
          type="text"
          name="phone"
          value={editUser.phone}
          onChange={handleEditChange}
          placeholder="Phone"
        />
        <input
          type="email"
          name="email"
          value={editUser.email}
          onChange={handleEditChange}
          placeholder="Email"
        />
        <input
          type="text"
          name="address"
          value={editUser.address}
          onChange={handleEditChange}
          placeholder="Address"
        />
        <textarea
          name="comments"
          value={editUser.comments}
          onChange={handleEditChange}
          placeholder="Comments"
        />
        <div className="popup-buttons">
          <button onClick={confirmEdit} className="confirm-btn">
            Save
          </button>
          <button
            onClick={() => setShowEditPopup(false)}
            className="cancel-btn"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app-container">
      {deletePopup}
      {editPopup}
      <div className="button-container">
        <button onClick={goToForm}>Fill Form</button>
      </div>

      <table className="user-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {details.length > 0 ? (
            details.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(user)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Details;
