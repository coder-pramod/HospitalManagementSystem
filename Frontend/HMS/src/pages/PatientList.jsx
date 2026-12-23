
import React, { useEffect, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaTimes,
  FaUserInjured,
  FaUsers,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

import {
  getAllPatients,
  addPatient,
  updatePatient,
  deletePatient,
} from "../services/patientService";

import "../App.css";

const emptyForm = {
  patientName: "",
  age: "",
  gender: "",
  mobileNumber: "",
  address: "",
  disease: "",
};

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const response = await getAllPatients();

      const data = response?.data ?? response;
      setPatients(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading patients:", error);
      setMessage("Unable to load patients.");
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditId(null);
    setFormData({ ...emptyForm });
    setMessage("");
    setShowModal(true);
  };

  const openEditModal = (patient) => {
    setEditId(patient.patientId);

    setFormData({
      patientName: patient.patientName ?? "",
      age: patient.age ?? "",
      gender: patient.gender ?? "",
      mobileNumber: patient.mobileNumber ?? "",
      address: patient.address ?? "",
      disease: patient.disease ?? "",
    });

    setMessage("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
    setEditId(null);
    setFormData({ ...emptyForm });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.patientName.trim()) {
      setMessage("Please enter patient name.");
      return;
    }

    if (!formData.age || Number(formData.age) <= 0) {
      setMessage("Please enter a valid age.");
      return;
    }

    if (!formData.gender) {
      setMessage("Please select gender.");
      return;
    }

    if (!formData.mobileNumber.trim()) {
      setMessage("Please enter mobile number.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const payload = {
        ...formData,
        patientName: formData.patientName.trim(),
        age: Number(formData.age),
        mobileNumber: formData.mobileNumber.trim(),
        address: formData.address.trim(),
        disease: formData.disease.trim(),
      };

      if (editId !== null) {
        await updatePatient(editId, payload);
        setMessage("Patient updated successfully.");
      } else {
        await addPatient(payload);
        setMessage("Patient added successfully.");
      }

      setShowModal(false);
      setEditId(null);
      setFormData({ ...emptyForm });

      await loadPatients();
    } catch (error) {
      console.error("Error saving patient:", error);
      setMessage(
        error?.response?.data?.message || "Unable to save patient."
      );
    } finally {
      setSaving(false);
    }
  };

  const openDeleteModal = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      await deletePatient(deleteId);
      setShowDeleteModal(false);
      setDeleteId(null);
      await loadPatients();
      setMessage("Patient deleted successfully.");
    } catch (error) {
      console.error("Error deleting patient:", error);
      setMessage("Unable to delete patient.");
      setShowDeleteModal(false);
    }
  };

  const filteredPatients = patients.filter((patient) => {
    const term = search.toLowerCase().trim();

    return (
      String(patient.patientName ?? "").toLowerCase().includes(term) ||
      String(patient.patientId ?? "").toLowerCase().includes(term) ||
      String(patient.mobileNumber ?? "").includes(term)
    );
  });

  return (
    <div className="patient-page">

      {/* Page Header */}
      <div className="patient-header">
        <div>
          <h2>Patient Management</h2>
          <p>Manage and maintain patient records</p>
        </div>

        <button
          type="button"
          className="add-patient-btn"
          onClick={openAddModal}
        >
          <FaPlus /> Add Patient
        </button>
      </div>

      {/* Summary */}
      <div className="patient-summary">
        <div className="summary-card">
          <div className="summary-icon blue">
            <FaUsers />
          </div>
          <div>
            <span>Total Patients</span>
            <h3>{patients.length}</h3>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon green">
            <FaUserInjured />
          </div>
          <div>
            <span>Male Patients</span>
            <h3>
              {patients.filter(
                (p) => String(p.gender).toLowerCase() === "male"
              ).length}
            </h3>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon pink">
            <FaUserInjured />
          </div>
          <div>
            <span>Female Patients</span>
            <h3>
              {patients.filter(
                (p) => String(p.gender).toLowerCase() === "female"
              ).length}
            </h3>
          </div>
        </div>
      </div>

      {/* Patient Table */}
      <div className="patient-table-card">
        <div className="patient-table-header">
          <div>
            <h3>All Patients</h3>
            <p>Patient details and records</p>
          </div>

          <div className="patient-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search patient..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {message && (
          <div className="patient-message">{message}</div>
        )}

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Mobile Number</th>
                <th>Address</th>
                <th>Disease</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="empty-row">
                    Loading patients...
                  </td>
                </tr>
              ) : filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-row">
                    No patients found.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => (
                  <tr key={patient.patientId}>
                    <td>#{patient.patientId}</td>

                    <td>
                      <div className="patient-name-cell">
                        <div className="patient-avatar">
                          {String(patient.patientName || "P")
                            .charAt(0)
                            .toUpperCase()}
                        </div>
                        <strong>{patient.patientName}</strong>
                      </div>
                    </td>

                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>

                    <td>
                      <span className="table-info">
                        <FaPhone />
                        {patient.mobileNumber}
                      </span>
                    </td>

                    <td>
                      <span className="table-info">
                        <FaMapMarkerAlt />
                        {patient.address || "-"}
                      </span>
                    </td>

                    <td>{patient.disease || "-"}</td>

                    <td>
                      <div className="patient-actions">
                        <button
                          type="button"
                          className="edit-btn"
                          title="Edit"
                          onClick={() => openEditModal(patient)}
                        >
                          <FaEdit />
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          title="Delete"
                          onClick={() =>
                            openDeleteModal(patient.patientId)
                          }
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div
          className="patient-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="patient-modal">
            <div className="patient-modal-header">
              <div>
                <h3>{editId !== null ? "Edit Patient" : "Add New Patient"}</h3>
                <p>
                  {editId !== null
                    ? "Update patient information"
                    : "Enter patient information"}
                </p>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={closeModal}
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="patient-form-grid">

                <div className="form-group">
                  <label>Patient Name *</label>
                  <input
                    type="text"
                    name="patientName"
                    placeholder="Enter patient name"
                    value={formData.patientName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Age *</label>
                  <input
                    type="number"
                    name="age"
                    placeholder="Enter age"
                    min="1"
                    value={formData.age}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    placeholder="Enter mobile number"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Disease</label>
                  <input
                    type="text"
                    name="disease"
                    placeholder="Enter disease"
                    value={formData.disease}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group full-width">
                  <label>Address</label>
                  <textarea
                    name="address"
                    placeholder="Enter patient address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="2"
                  />
                </div>

              </div>

              {message && (
                <div className="form-error">{message}</div>
              )}

              <div className="patient-modal-footer">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editId !== null
                    ? "Update Patient"
                    : "Save Patient"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="patient-modal-overlay">
          <div className="delete-modal">
            <div className="delete-modal-icon">
              <FaTrash />
            </div>

            <h3>Delete Patient?</h3>
            <p>
              Are you sure you want to delete this patient record?
              This action cannot be undone.
            </p>

            <div className="patient-modal-footer">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-delete-btn"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PatientList;
