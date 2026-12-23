
import React, { useEffect, useState } from "react";
import {
  FaPlus, FaSearch, FaEdit, FaTrash, FaTimes, FaCalendarAlt
} from "react-icons/fa";

import {
  getAllAppointments,
  addAppointment,
  updateAppointment,
  deleteAppointment,
} from "../services/appointmentService";

import { getAllPatients } from "../services/patientService";
import { getAllDoctors } from "../services/doctorService";
import "../App.css";

const emptyForm = {
  patientId: "",
  doctorId: "",
  appointmentDate: "",
  appointmentTime: "",
  reason: "",
  status: "Scheduled",
};

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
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
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [a, p, d] = await Promise.all([
        getAllAppointments(),
        getAllPatients(),
        getAllDoctors(),
      ]);

      const appointmentData = a?.data ?? a;
      const patientData = p?.data ?? p;
      const doctorData = d?.data ?? d;

      setAppointments(Array.isArray(appointmentData) ? appointmentData : []);
      setPatients(Array.isArray(patientData) ? patientData : []);
      setDoctors(Array.isArray(doctorData) ? doctorData : []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load appointment data.");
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

  const openEdit = (appointment) => {
    setEditId(appointment.appointmentId);
    setFormData({
      patientId: appointment.patientId ?? "",
      doctorId: appointment.doctorId ?? "",
      appointmentDate: appointment.appointmentDate?.substring(0, 10) ?? "",
      appointmentTime: appointment.appointmentTime ?? "",
      reason: appointment.reason ?? "",
      status: appointment.status ?? "Scheduled",
    });
    setMessage("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      const payload = {
        ...formData,
        patientId: Number(formData.patientId),
        doctorId: Number(formData.doctorId),
      };

      if (editId !== null) {
        await updateAppointment(editId, payload);
      } else {
        await addAppointment(payload);
      }

      setShowModal(false);
      setEditId(null);
      setFormData({ ...emptyForm });
      await loadData();
    } catch (error) {
      console.error(error);
      setMessage(error?.response?.data?.message || "Unable to save appointment.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteAppointment(deleteId);
      setShowDelete(false);
      setDeleteId(null);
      await loadData();
    } catch (error) {
      console.error(error);
      setMessage("Unable to delete appointment.");
      setShowDelete(false);
    }
  };

  const patientName = (id) =>
    patients.find((p) => String(p.patientId) === String(id))?.patientName || `Patient #${id}`;

  const doctorName = (id) =>
    doctors.find((d) => String(d.doctorId) === String(id))?.doctorName || `Doctor #${id}`;

  const filteredAppointments = appointments.filter((a) =>
    `${patientName(a.patientId)} ${doctorName(a.doctorId)} ${a.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="patient-page">
      <div className="patient-header">
        <div>
          <h2>Appointment Management</h2>
          <p>Schedule and manage patient appointments</p>
        </div>
        <button className="add-patient-btn" onClick={openAdd}>
          <FaPlus /> Add Appointment
        </button>
      </div>

      <div className="patient-summary">
        <div className="summary-card">
          <div className="summary-icon blue"><FaCalendarAlt /></div>
          <div><span>Total Appointments</span><h3>{appointments.length}</h3></div>
        </div>
        <div className="summary-card">
          <div className="summary-icon green"><FaCalendarAlt /></div>
          <div><span>Scheduled</span><h3>{appointments.filter(a => a.status === "Scheduled").length}</h3></div>
        </div>
        <div className="summary-card">
          <div className="summary-icon pink"><FaCalendarAlt /></div>
          <div><span>Completed</span><h3>{appointments.filter(a => a.status === "Completed").length}</h3></div>
        </div>
      </div>

      <div className="patient-table-card">
        <div className="patient-table-header">
          <div>
            <h3>All Appointments</h3>
            <p>Appointment schedule and status</p>
          </div>
          <div className="patient-search">
            <FaSearch />
            <input placeholder="Search appointment..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        {message && <div className="patient-message">{message}</div>}

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="8" className="empty-row">Loading appointments...</td></tr>
              ) : filteredAppointments.length === 0 ? (
                <tr><td colSpan="8" className="empty-row">No appointments found.</td></tr>
              ) : filteredAppointments.map((a) => (
                <tr key={a.appointmentId}>
                  <td>#{a.appointmentId}</td>
                  <td>{patientName(a.patientId)}</td>
                  <td>{doctorName(a.doctorId)}</td>
                  <td>{a.appointmentDate?.substring(0, 10)}</td>
                  <td>{a.appointmentTime}</td>
                  <td>{a.reason || "-"}</td>
                  <td><span className={`appointment-status ${String(a.status).toLowerCase()}`}>{a.status}</span></td>
                  <td>
                    <div className="patient-actions">
                      <button className="edit-btn" onClick={() => openEdit(a)}><FaEdit /></button>
                      <button className="delete-btn" onClick={() => {
                        setDeleteId(a.appointmentId);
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
                <h3>{editId !== null ? "Edit Appointment" : "Add Appointment"}</h3>
                <p>Enter appointment details</p>
              </div>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}><FaTimes /></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="patient-form-grid">
                <div className="form-group">
                  <label>Select Patient *</label>
                  <select name="patientId" value={formData.patientId} onChange={handleChange} required>
                    <option value="">Select patient</option>
                    {patients.map(p => <option key={p.patientId} value={p.patientId}>{p.patientName}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label>Select Doctor *</label>
                  <select name="doctorId" value={formData.doctorId} onChange={handleChange} required>
                    <option value="">Select doctor</option>
                    {doctors.map(d => <option key={d.doctorId} value={d.doctorId}>{d.doctorName}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label>Appointment Date *</label>
                  <input type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Appointment Time *</label>
                  <input type="time" name="appointmentTime" value={formData.appointmentTime} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select name="status" value={formData.status} onChange={handleChange}>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Reason</label>
                  <input name="reason" value={formData.reason} onChange={handleChange} placeholder="Appointment reason" />
                </div>
              </div>

              <div className="patient-modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? "Saving..." : editId !== null ? "Update Appointment" : "Save Appointment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDelete && (
        <div className="patient-modal-overlay">
          <div className="delete-modal">
            <h3>Delete Appointment?</h3>
            <p>Are you sure you want to delete this appointment?</p>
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

export default Appointments;
