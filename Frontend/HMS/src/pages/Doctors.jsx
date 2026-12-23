
import React, { useEffect, useState } from "react";
import {
  FaPlus, FaSearch, FaEdit, FaTrash, FaTimes, FaUserMd
} from "react-icons/fa";

import {
  getAllDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
} from "../services/doctorService";

import "../App.css";

const emptyForm = {
  doctorName: "",
  specialization: "",
  qualification: "",
  experience: "",
  mobileNumber: "",
  email: "",
  address: "",
};

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [showModal, setShowModal] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const response = await getAllDoctors();
      const data = response?.data ?? response;
      setDoctors(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load doctors.");
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditId(null);
    setFormData({ ...emptyForm });
    setMessage("");
    setShowModal(true);
  };

  const openEdit = (doctor) => {
    setEditId(doctor.doctorId);
    setFormData({
      doctorName: doctor.doctorName ?? "",
      specialization: doctor.specialization ?? "",
      qualification: doctor.qualification ?? "",
      experience: doctor.experience ?? "",
      mobileNumber: doctor.mobileNumber ?? "",
      email: doctor.email ?? "",
      address: doctor.address ?? "",
    });
    setMessage("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      const payload = {
        ...formData,
        doctorName: formData.doctorName.trim(),
        experience: Number(formData.experience),
      };

      if (editId !== null) {
        await updateDoctor(editId, payload);
      } else {
        await addDoctor(payload);
      }

      setShowModal(false);
      setFormData({ ...emptyForm });
      setEditId(null);
      await loadDoctors();
    } catch (error) {
      console.error(error);
      setMessage(error?.response?.data?.message || "Unable to save doctor.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteDoctor(deleteId);
      setShowDelete(false);
      setDeleteId(null);
      await loadDoctors();
    } catch (error) {
      console.error(error);
      setMessage("Unable to delete doctor.");
      setShowDelete(false);
    }
  };

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.doctorName} ${doctor.specialization} ${doctor.mobileNumber}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="patient-page">
      <div className="patient-header">
        <div>
          <h2>Doctor Management</h2>
          <p>Manage hospital doctors and their details</p>
        </div>
        <button className="add-patient-btn" onClick={openAdd}>
          <FaPlus /> Add Doctor
        </button>
      </div>

      <div className="patient-summary">
        <div className="summary-card">
          <div className="summary-icon blue"><FaUserMd /></div>
          <div><span>Total Doctors</span><h3>{doctors.length}</h3></div>
        </div>
        <div className="summary-card">
          <div className="summary-icon green"><FaUserMd /></div>
          <div><span>Specializations</span><h3>{new Set(doctors.map(d => d.specialization).filter(Boolean)).size}</h3></div>
        </div>
        <div className="summary-card">
          <div className="summary-icon pink"><FaUserMd /></div>
          <div><span>Available Records</span><h3>{doctors.length}</h3></div>
        </div>
      </div>

      <div className="patient-table-card">
        <div className="patient-table-header">
          <div>
            <h3>All Doctors</h3>
            <p>Doctor information and contact details</p>
          </div>
          <div className="patient-search">
            <FaSearch />
            <input
              placeholder="Search doctor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {message && <div className="patient-message">{message}</div>}

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Qualification</th>
                <th>Experience</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="8" className="empty-row">Loading doctors...</td></tr>
              ) : filteredDoctors.length === 0 ? (
                <tr><td colSpan="8" className="empty-row">No doctors found.</td></tr>
              ) : filteredDoctors.map((doctor) => (
                <tr key={doctor.doctorId}>
                  <td>#{doctor.doctorId}</td>
                  <td><strong>{doctor.doctorName}</strong></td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.qualification}</td>
                  <td>{doctor.experience} years</td>
                  <td>{doctor.mobileNumber}</td>
                  <td>{doctor.email}</td>
                  <td>
                    <div className="patient-actions">
                      <button className="edit-btn" onClick={() => openEdit(doctor)}><FaEdit /></button>
                      <button className="delete-btn" onClick={() => {
                        setDeleteId(doctor.doctorId);
                        setShowDelete(true);
                      }}><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="patient-modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="patient-modal">
            <div className="patient-modal-header">
              <div>
                <h3>{editId !== null ? "Edit Doctor" : "Add New Doctor"}</h3>
                <p>Enter doctor information</p>
              </div>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}><FaTimes /></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="patient-form-grid">
                <div className="form-group">
                  <label>Doctor Name *</label>
                  <input name="doctorName" value={formData.doctorName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Specialization *</label>
                  <input name="specialization" value={formData.specialization} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Qualification</label>
                  <input name="qualification" value={formData.qualification} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Experience (Years)</label>
                  <input type="number" min="0" name="experience" value={formData.experience} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>
                <div className="form-group full-width">
                  <label>Address</label>
                  <textarea rows="2" name="address" value={formData.address} onChange={handleChange} />
                </div>
              </div>

              <div className="patient-modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? "Saving..." : editId !== null ? "Update Doctor" : "Save Doctor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDelete && (
        <div className="patient-modal-overlay">
          <div className="delete-modal">
            <h3>Delete Doctor?</h3>
            <p>Are you sure you want to delete this doctor record?</p>
            <div className="patient-modal-footer">
              <button className="cancel-btn" onClick={() => setShowDelete(false)}>Cancel</button>
              <button className="confirm-delete-btn" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Doctors;
