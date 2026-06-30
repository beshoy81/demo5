/**
 * UserManagement - Responsive Version (EXAMPLE)
 * هذا الملف يوضح كيفية تطبيق الـ responsive design على صفحة إدارة المستخدمين
 * استبدل الـ inline styles بـ CSS classes من responsive-admin.css
 */

import React, { useState, useEffect, useMemo } from "react";
import "../../styles/responsive-admin.css";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3ZiIsImp0aSI6IjVjMDFhNjU4LTQ1ODEtNDA5MS04OGFjLTUzZmI2MWEwZjdlZiIsImVtYWlsIjoic3RyaW5nMkBleGFtcGxlLmNvbSIsInVpZCI6IjdmIiwicm9sZSI6IkFkbWluIiwibmJmIjoxNzQ4OTY3MDM2LCJleHAiOjE3NDk1NzE4MzYsImlhdCI6MTc0ODk2NzAzNiwiaXNzIjoiSldUQXV0aGVudGljYXRpb25TZXJ2ZXIiLCJhdWQiOiJKV1RTZXJ2aWNlQ2xpZW50In0.1T4TQVLW3E5oM_dEdRUz0Wt3EK3EiKQqIx0z8MXa6no";
const DASHBOARD_API = "https://graduationproject1.runasp.net/api/admin/dashboard";
const USERS_API = "https://graduationproject1.runasp.net/api/admin/Users";
const ITEMS_PER_PAGE = 8;

const authHeaders = {
  Authorization: `Bearer ${TOKEN}`,
  "Content-Type": "application/json",
};

// ============================================================
// TOAST - Responsive
// ============================================================
function Toast({ msg, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        background: type === "success" ? "#198754" : "#dc3545",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: 12,
        fontSize: 13.5,
        fontWeight: 500,
        display: "flex",
        alignItems: "center",
        gap: 8,
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
      }}
    >
      <i className={`bi ${type === "success" ? "bi-check-circle" : "bi-exclamation-circle"}`}></i>
      {msg}
    </div>
  );
}

// ============================================================
// CONFIRM MODAL - Responsive
// ============================================================
function ConfirmModal({ user, onConfirm, onCancel, loading }) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div
            className="modal-icon"
            style={{
              background: "#fdecec",
              color: "#dc3545",
            }}
          >
            <i className="bi bi-exclamation-triangle"></i>
          </div>
          <div>
            <h6 className="modal-title">Delete User</h6>
            <p className="modal-subtitle">This action cannot be undone</p>
          </div>
        </div>
        <p className="modal-body">
          Are you sure you want to delete{" "}
          <strong>{user?.name || user?.fullName || user?.email || `User #${user?.id}`}</strong>?
          All their data will be permanently removed.
        </p>
        <div className="modal-footer">
          <button
            onClick={onCancel}
            disabled={loading}
            style={{
              borderColor: "#e9ecef",
              background: "#fff",
              color: "#495057",
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            style={{
              background: "#dc3545",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm"></span>
                Deleting...
              </>
            ) : (
              <>
                <i className="bi bi-trash"></i> Delete
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// STATUS BADGE - Responsive
// ============================================================
function StatusBadge({ user }) {
  const s = (user.status || "").toLowerCase();
  const verified = s === "verified" || user.isVerified === true;
  const suspended = s === "suspended" || user.isSuspended === true;

  if (verified)
    return (
      <span className="badge" style={{ background: "#e9f9ef", color: "#198754" }}>
        <i className="bi bi-patch-check"></i> Verified
      </span>
    );
  if (suspended)
    return (
      <span className="badge" style={{ background: "#fdecec", color: "#dc3545" }}>
        <i className="bi bi-slash-circle"></i> Suspended
      </span>
    );
  return (
    <span className="badge" style={{ background: "#fff4db", color: "#b7791f" }}>
      <i className="bi bi-hourglass-split"></i> Pending Review
    </span>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loadUsers, setLoadUsers] = useState(true);
  const [errUsers, setErrUsers] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState(null);
  const [confirmUser, setConfirmUser] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const showToast = (msg, type = "success") => setToast({ msg, type });

  // Fetch Users
  const fetchUsers = async () => {
    setLoadUsers(true);
    setErrUsers("");
    try {
      const res = await fetch(USERS_API, { headers: authHeaders });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const d = json?.data || json || [];
      setUsers(Array.isArray(d) ? d : []);
    } catch (e) {
      setErrUsers("Failed to load users. " + e.message);
    } finally {
      setLoadUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete User
  const handleDeleteConfirm = async () => {
    if (!confirmUser) return;
    setDeletingId(confirmUser.id);
    try {
      const res = await fetch(`${USERS_API}/${confirmUser.id}`, {
        method: "DELETE",
        headers: authHeaders,
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j?.message || `HTTP ${res.status}`);
      }
      setUsers((prev) => prev.filter((u) => u.id !== confirmUser.id));
      showToast("User deleted successfully", "success");
    } catch (e) {
      showToast("Failed to delete: " + e.message, "error");
    } finally {
      setDeletingId(null);
      setConfirmUser(null);
    }
  };

  // Filter & Paginate
  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return users.filter((u) => {
      const name = (u.name || u.fullName || "").toLowerCase();
      const email = (u.email || "").toLowerCase();
      const id = String(u.id || "");
      return name.includes(s) || email.includes(s) || id.includes(s);
    });
  }, [users, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const pageNumbers = () => {
    const nums = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i++) nums.push(i);
    return nums;
  };

  // Stats
  const totalUsers = users.length;
  const verifiedUsers = users.filter(
    (u) => (u.status || "").toLowerCase() === "verified" || u.isVerified === true
  ).length;

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="admin-container">
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      {confirmUser && (
        <ConfirmModal
          user={confirmUser}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setConfirmUser(null)}
          loading={!!deletingId}
        />
      )}

      {/* ============================================================
          SIDEBAR - Responsive
          ============================================================ */}
      <aside className="admin-sidebar">
        <div style={{ padding: "12px", marginBottom: "12px", borderBottom: "1px solid #edf0f5" }}>
          <h6 style={{ margin: 0, fontSize: "12px", fontWeight: 700, textTransform: "uppercase" }}>
            Admin Menu
          </h6>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-link active">
            <i className="bi bi-people"></i>
            <span>User Management</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-building"></i>
            <span>Properties</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-calendar-check"></i>
            <span>Bookings</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-graph-up"></i>
            <span>Reports</span>
          </button>
        </nav>

        <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid #edf0f5" }}>
          <button
            style={{
              background: "#fff",
              border: "1px solid #e9ecef",
              borderRadius: 10,
              padding: "9px 16px",
              width: "100%",
              color: "#495057",
              fontSize: 13.5,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              justifyContent: "center",
            }}
          >
            <i className="bi bi-box-arrow-right"></i> Sign Out
          </button>
        </div>
      </aside>

      {/* ============================================================
          MAIN CONTENT - Responsive
          ============================================================ */}
      <main className="admin-main">
        {/* Header */}
        <div className="page-header">
          <h2 className="page-title">User Management</h2>
          <p className="page-subtitle">
            Review, monitor and manage roles for all platform participants.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-grid">
          <div className="stats-card">
            <div className="stats-icon" style={{ background: "#eef2ff", color: "#3454d1" }}>
              <i className="bi bi-people-fill"></i>
            </div>
            <div>
              <div className="stats-label">Total Users</div>
              <div className="stats-value">{loadUsers ? "..." : totalUsers}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: "#e9f9ef", color: "#198754" }}>
              <i className="bi bi-shield-check"></i>
            </div>
            <div>
              <div className="stats-label">Verified Users</div>
              <div className="stats-value">{loadUsers ? "..." : verifiedUsers}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: "#fdecec", color: "#dc3545" }}>
              <i className="bi bi-slash-circle"></i>
            </div>
            <div>
              <div className="stats-label">Suspended Users</div>
              <div className="stats-value">{loadUsers ? "..." : totalUsers - verifiedUsers}</div>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="card">
          <div className="card-body">
            {/* Search Bar */}
            <div className="search-bar">
              <input
                type="text"
                className="search-input"
                placeholder="Search by name, email or user ID..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
              <button className="btn btn-outline-secondary" onClick={() => { setSearch(""); setPage(1); }}>
                Clear
              </button>
            </div>

            {errUsers && (
              <div className="alert alert-danger" style={{ borderRadius: 12, marginBottom: "16px" }}>
                <i className="bi bi-exclamation-circle me-2"></i>
                {errUsers}
              </div>
            )}

            {loadUsers ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div className="spinner-border text-primary mb-2"></div>
                <div className="text-muted small">Loading users...</div>
              </div>
            ) : (
              <>
                {/* Table */}
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>User Profile</th>
                        <th className="hidden-mobile">Join Date</th>
                        <th>Status</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginated.length > 0 ? (
                        paginated.map((user) => (
                          <tr key={user.id}>
                            <td>
                              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                <img
                                  src={user.avatar || user.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                                  alt=""
                                  style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                    border: "1.5px solid #e9ecef",
                                  }}
                                  onError={(e) => {
                                    e.target.src = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                                  }}
                                />
                                <div>
                                  <div style={{ fontWeight: 600, fontSize: "14px", color: "#1f2937" }}>
                                    {user.name || user.fullName || "Unknown User"}
                                  </div>
                                  <div style={{ color: "#6c757d", fontSize: "12px" }}>{user.email || "No email"}</div>
                                  <div style={{ color: "#adb5bd", fontSize: "11px" }}>ID: {user.id}</div>
                                </div>
                              </div>
                            </td>
                            <td className="hidden-mobile" style={{ color: "#6c757d", fontSize: "13.5px" }}>
                              {user.joinDate
                                ? new Date(user.joinDate).toLocaleDateString()
                                : user.createdAt
                                ? new Date(user.createdAt).toLocaleDateString()
                                : "—"}
                            </td>
                            <td>
                              <StatusBadge user={user} />
                            </td>
                            <td className="text-end">
                              <button
                                style={{
                                  width: 34,
                                  height: 34,
                                  borderRadius: 8,
                                  border: "1px solid #e9ecef",
                                  background: "#fff",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  cursor: "pointer",
                                  marginRight: 6,
                                }}
                              >
                                <i className="bi bi-eye" style={{ color: "#6c757d" }}></i>
                              </button>
                              <button
                                style={{
                                  width: 34,
                                  height: 34,
                                  borderRadius: 8,
                                  border: "1px solid #e9ecef",
                                  background: "#fff",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  cursor: "pointer",
                                }}
                                onClick={() => setConfirmUser(user)}
                                disabled={deletingId === user.id}
                              >
                                {deletingId === user.id ? (
                                  <span className="spinner-border spinner-border-sm text-danger"></span>
                                ) : (
                                  <i className="bi bi-trash" style={{ color: "#dc3545" }}></i>
                                )}
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" style={{ textAlign: "center", padding: "40px 20px", color: "#6c757d" }}>
                            <i className="bi bi-search" style={{ fontSize: 28, display: "block", marginBottom: "10px" }}></i>
                            <div>No users found matching your criteria</div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="pagination-wrapper">
                  <small className="text-muted">
                    Showing {filtered.length === 0 ? 0 : (page - 1) * ITEMS_PER_PAGE + 1}–
                    {Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} users
                  </small>
                  <div className="pagination-buttons">
                    <button
                      className="pagination-button"
                      disabled={page === 1}
                      onClick={() => setPage((p) => p - 1)}
                    >
                      <i className="bi bi-chevron-left"></i>
                    </button>
                    {pageNumbers().map((n) => (
                      <button
                        key={n}
                        className={`pagination-button ${page === n ? "active" : ""}`}
                        onClick={() => setPage(n)}
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      className="pagination-button"
                      disabled={page === totalPages}
                      onClick={() => setPage((p) => p + 1)}
                    >
                      <i className="bi bi-chevron-right"></i>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserManagement;
