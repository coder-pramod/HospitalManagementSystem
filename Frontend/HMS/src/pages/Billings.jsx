
import React, { useEffect, useState } from "react";
import {
  FaPlus, FaSearch, FaEdit, FaTrash, FaTimes, FaFileInvoiceDollar
} from "react-icons/fa";

import {
  getAllBillings,
  addBilling,
  updateBilling,
  deleteBilling,
} from "../services/billingService";

import { getAllPatients } from "../services/patientService";
import "../App.css";

const emptyForm = {
  patientId: "",
  appointmentId: "",
  amount: "",
  paymentMethod: "",
  paymentStatus: "Pending",
  billingDate: new Date().toISOString().slice(0, 10),
};

const Billings = () => {
  const [billings, setBillings] = useState([]);
  const [patients, setPatients] = useState([]);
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
      const [b, p] = await Promise.all([
        getAllBillings(),
        getAllPatients(),
      ]);

      const billingData = b?.data ?? b;
      const patientData = p?.data ?? p;

      setBillings(Array.isArray(billingData) ? billingData : []);
      setPatients(Array.isArray(patientData) ? patientData : []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load billing records.");
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditId(null);
    setFormData({ ...emptyForm, billingDate: new Date().toISOString().slice(0, 10) });
    setMessage("");
    setShowModal(true);
  };

  const openEdit = (billing) => {
    setEditId(billing.billingId);
    setFormData({
      patientId: billing.patientId ?? "",
      appointmentId: billing.appointmentId ?? "",
      amount: billing.amount ?? "",
      paymentMethod: billing.paymentMethod ?? "",
      paymentStatus: billing.paymentStatus ?? "Pending",
      billingDate: billing.billingDate?.substring(0, 10) ?? "",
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
        appointmentId: formData.appointmentId ? Number(formData.appointmentId) : null,
        amount: Number(formData.amount),
      };

      if (editId !== null) {
        await updateBilling(editId, payload);
      } else {
        await addBilling(payload);
      }

      setShowModal(false);
      setEditId(null);
      setFormData({ ...emptyForm });
      await loadData();
    } catch (error) {
      console.error(error);
      setMessage(error?.response?.data?.message || "Unable to save billing record.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteBilling(deleteId);
      setShowDelete(false);
      setDeleteId(null);
      await loadData();
    } catch (error) {
      console.error(error);
      setMessage("Unable to delete billing record.");
      setShowDelete(false);
    }
  };

  const patientName = (id) =>
    patients.find(p => String(p.patientId) === String(id))?.patientName || `Patient #${id}`;

  const filteredBillings = billings.filter((b) =>
    `${patientName(b.patientId)} ${b.paymentStatus} ${b.paymentMethod}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalRevenue = billings.reduce((sum, b) => sum + Number(b.amount || 0), 0);

  return (
    <div className="patient-page">
      <div className="patient-header">
        <div>
          <h2>Billing Management</h2>
          <p>Manage patient bills and payment records</p>
        </div>
        <button className="add-patient-btn" onClick={openAdd}>
          <FaPlus /> Create Bill
        </button>
      </div>

      <div className="patient-summary">
        <div className="summary-card">
          <div className="summary-icon blue"><FaFileInvoiceDollar /></div>
          <div><span>Total Bills</span><h3>{billings.length}</h3></div>
        </div>
        <div className="summary-card">
          <div className="summary-icon green"><FaFileInvoiceDollar /></div>
          <div><span>Total Amount</span><h3>₹{totalRevenue.toLocaleString("en-IN")}</h3></div>
        </div>
        <div className="summary-card">
          <div className="summary-icon pink"><FaFileInvoiceDollar /></div>
          <div><span>Pending Payments</span><h3>{billings.filter(b => b.paymentStatus === "Pending").length}</h3></div>
        </div>
      </div>

      <div className="patient-table-card">
        <div className="patient-table-header">
          <div>
            <h3>All Billing Records</h3>
            <p>Patient invoices and payment status</p>
          </div>
          <div className="patient-search">
            <FaSearch />
            <input placeholder="Search billing..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        {message && <div className="patient-message">{message}</div>}

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Bill ID</th>
                <th>Patient</th>
                <th>Appointment ID</th>
                <th>Billing Date</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Payment Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="8" className="empty-row">Loading billing records...</td></tr>
              ) : filteredBillings.length === 0 ? (
                <tr><td colSpan="8" className="empty-row">No billing records found.</td></tr>
              ) : filteredBillings.map((b) => (
                <tr key={b.billingId}>
                  <td>#{b.billingId}</td>
                  <td>{patientName(b.patientId)}</td>
                  <td>{b.appointmentId || "-"}</td>
                  <td>{b.billingDate?.substring(0, 10)}</td>
                  <td>₹{Number(b.amount || 0).toLocaleString("en-IN")}</td>
                  <td>{b.paymentMethod || "-"}</td>
                  <td><span className={`appointment-status ${String(b.paymentStatus).toLowerCase()}`}>{b.paymentStatus}</span></td>
                  <td>
                    <div className="patient-actions">
                      <button className="edit-btn" onClick={() => openEdit(b)}><FaEdit /></button>
                      <button className="delete-btn" onClick={() => {
                        setDeleteId(b.billingId);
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
                <h3>{editId !== null ? "Edit Bill" : "Create New Bill"}</h3>
                <p>Enter billing and payment details</p>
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
                  <label>Appointment ID</label>
                  <input type="number" min="1" name="appointmentId" value={formData.appointmentId} onChange={handleChange} placeholder="Enter appointment ID" />
                </div>

                <div className="form-group">
                  <label>Billing Date *</label>
                  <input type="date" name="billingDate" value={formData.billingDate} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Amount (₹) *</label>
                  <input type="number" min="0.01" step="0.01" name="amount" value={formData.amount} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Payment Method *</label>
                  <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} required>
                    <option value="">Select method</option>
                    <option value="Cash">Cash</option>
                    <option value="Card">Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Online">Online</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Payment Status *</label>
                  <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange} required>
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Partial">Partial</option>
                  </select>
                </div>
              </div>

              <div className="patient-modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? "Saving..." : editId !== null ? "Update Bill" : "Save Bill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDelete && (
        <div className="patient-modal-overlay">
          <div className="delete-modal">
            <h3>Delete Bill?</h3>
            <p>Are you sure you want to delete this billing record?</p>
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

export default Billings;
