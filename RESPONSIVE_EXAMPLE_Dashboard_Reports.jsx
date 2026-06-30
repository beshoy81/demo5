/**
 * AdminDashboardPage & ReportsPage - Responsive Examples
 * توضيح كيفية تطبيق الـ responsive design على الصفحات الأخرى
 */

// ============================================================
// ADMIN DASHBOARD - Responsive Layout
// ============================================================

/*
import React, { useState, useEffect } from 'react';
import '../../styles/responsive-admin.css';

const AdminDashboardPage = () => {
  const [dashData, setDashData] = useState({
    totalListings: 245,
    pendingApproval: 12,
    activeUsers: 1234,
    totalRenters: 890,
    totalHosts: 344,
    revenueMTD: 25000,
    newBookings: 145
  });

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <nav className="sidebar-nav">
          <button className="nav-link active">
            <i className="bi bi-grid"></i>
            <span>Dashboard</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-people"></i>
            <span>Users</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-building"></i>
            <span>Properties</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-cash-stack"></i>
            <span>Financials</span>
          </button>
        </nav>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Platform overview and key metrics</p>
        </div>

        {/* Stats Grid - Responsive */}
        <div className="dashboard-grid">
          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#eef2ff', color: '#3454d1' }}>
              <i className="bi bi-building"></i>
            </div>
            <div>
              <div className="stats-label">Total Listings</div>
              <div className="stats-value">{dashData.totalListings}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#fff4db', color: '#b7791f' }}>
              <i className="bi bi-hourglass-split"></i>
            </div>
            <div>
              <div className="stats-label">Pending Approval</div>
              <div className="stats-value">{dashData.pendingApproval}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#e9f9ef', color: '#198754' }}>
              <i className="bi bi-people-fill"></i>
            </div>
            <div>
              <div className="stats-label">Active Users</div>
              <div className="stats-value">{dashData.activeUsers}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#eef2ff', color: '#3454d1' }}>
              <i className="bi bi-person-check"></i>
            </div>
            <div>
              <div className="stats-label">Total Renters</div>
              <div className="stats-value">{dashData.totalRenters}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#e9f9ef', color: '#198754' }}>
              <i className="bi bi-house-check"></i>
            </div>
            <div>
              <div className="stats-label">Total Hosts</div>
              <div className="stats-value">{dashData.totalHosts}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#e9f9ef', color: '#198754' }}>
              <i className="bi bi-cash-stack"></i>
            </div>
            <div>
              <div className="stats-label">Revenue MTD</div>
              <div className="stats-value">${(dashData.revenueMTD / 1000).toFixed(0)}K</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#eef2ff', color: '#3454d1' }}>
              <i className="bi bi-calendar-check"></i>
            </div>
            <div>
              <div className="stats-label">New Bookings</div>
              <div className="stats-value">{dashData.newBookings}</div>
            </div>
          </div>
        </div>

        {/* Charts Section - Responsive Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '24px' }}>
          {/* Revenue Chart */}
          <div className="card">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Revenue Trend</h5>
              <div style={{ height: '200px', background: '#f9fafb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-muted">Chart placeholder</span>
              </div>
            </div>
          </div>

          {/* Top Cities */}
          <div className="card">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Top Cities</h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { city: 'Cairo', count: 345 },
                  { city: 'Alexandria', count: 234 },
                  { city: 'Giza', count: 189 }
                ].map(item => (
                  <div key={item.city}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px' }}>
                      <span>{item.city}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div style={{ height: '8px', background: '#f0f0f0', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${(item.count / 345) * 100}%`, height: '100%', background: '#3454d1' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pending Listings Table */}
        <div className="card">
          <div className="card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h5 className="fw-bold mb-0">Pending Listings for Approval</h5>
              <button className="btn btn-sm btn-outline-primary">View All</button>
            </div>

            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Property Name</th>
                    <th className="hidden-mobile">Type</th>
                    <th className="hidden-mobile">Location</th>
                    <th>Status</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Luxury Apartment - Downtown</td>
                    <td className="hidden-mobile">Apartment</td>
                    <td className="hidden-mobile">Cairo</td>
                    <td><span className="badge" style={{ background: '#fff4db', color: '#b7791f' }}>Pending</span></td>
                    <td className="text-end">
                      <button className="btn btn-xs">Review</button>
                    </td>
                  </tr>
                  <tr>
                    <td>Modern Villa</td>
                    <td className="hidden-mobile">Villa</td>
                    <td className="hidden-mobile">Giza</td>
                    <td><span className="badge" style={{ background: '#fff4db', color: '#b7791f' }}>Pending</span></td>
                    <td className="text-end">
                      <button className="btn btn-xs">Review</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
*/


// ============================================================
// REPORTS PAGE - Responsive Layout
// ============================================================

/*
import React, { useState } from 'react';
import '../../styles/responsive-admin.css';

const ReportsPage = () => {
  const [reportData, setReportData] = useState({
    totalRevenue: 125000,
    totalTransactions: 1234,
    avgTransactionValue: 101.45,
    successRate: 98.5,
    topCities: [
      { name: 'Cairo', bookings: 456, revenue: 45000 },
      { name: 'Alexandria', bookings: 234, revenue: 23400 },
      { name: 'Giza', bookings: 189, revenue: 18900 }
    ]
  });

  const transactions = [
    { id: 1, date: '2024-03-20', desc: 'Apartment Booking', amount: 500, status: 'Success' },
    { id: 2, date: '2024-03-19', desc: 'Cancellation Refund', amount: -250, status: 'Completed' },
    { id: 3, date: '2024-03-18', desc: 'Room Booking', amount: 150, status: 'Success' }
  ];

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <nav className="sidebar-nav">
          <button className="nav-link">
            <i className="bi bi-grid"></i>
            <span>Dashboard</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-people"></i>
            <span>Users</span>
          </button>
          <button className="nav-link active">
            <i className="bi bi-graph-up"></i>
            <span>Reports</span>
          </button>
          <button className="nav-link">
            <i className="bi bi-gear"></i>
            <span>Settings</span>
          </button>
        </nav>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Financial reports and platform analytics</p>
        </div>

        {/* Date Range Filter */}
        <div className="card" style={{ marginBottom: '20px' }}>
          <div className="card-body">
            <div className="search-bar">
              <input type="date" className="search-input" placeholder="From date" />
              <input type="date" className="search-input" placeholder="To date" />
              <button className="btn btn-primary">Apply Filter</button>
              <button className="btn btn-outline-secondary">Export CSV</button>
            </div>
          </div>
        </div>

        {/* Stats Cards Grid - Responsive */}
        <div className="dashboard-grid">
          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#e9f9ef', color: '#198754' }}>
              <i className="bi bi-cash-stack"></i>
            </div>
            <div>
              <div className="stats-label">Total Revenue</div>
              <div className="stats-value">${(reportData.totalRevenue / 1000).toFixed(0)}K</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#eef2ff', color: '#3454d1' }}>
              <i className="bi bi-arrow-left-right"></i>
            </div>
            <div>
              <div className="stats-label">Transactions</div>
              <div className="stats-value">{reportData.totalTransactions}</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#e9f9ef', color: '#198754' }}>
              <i className="bi bi-percent"></i>
            </div>
            <div>
              <div className="stats-label">Success Rate</div>
              <div className="stats-value">{reportData.successRate}%</div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-icon" style={{ background: '#eef2ff', color: '#3454d1' }}>
              <i className="bi bi-calculator"></i>
            </div>
            <div>
              <div className="stats-label">Avg Transaction</div>
              <div className="stats-value">${reportData.avgTransactionValue}</div>
            </div>
          </div>
        </div>

        {/* Charts Grid - Responsive */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '24px' }}>
          {/* Revenue Trend Chart */}
          <div className="card">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Revenue Trend</h5>
              <div style={{ height: '250px', background: '#f9fafb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-muted">Chart Visualization</span>
              </div>
            </div>
          </div>

          {/* Top Cities */}
          <div className="card">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Top Performing Cities</h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {reportData.topCities.map((city, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                      <span className="fw-bold">{city.name}</span>
                      <span className="text-muted">${city.revenue / 1000}K</span>
                    </div>
                    <div style={{ height: '8px', background: '#e9ecef', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${(city.revenue / 45000) * 100}%`, height: '100%', background: '#3454d1' }}></div>
                    </div>
                    <small className="text-muted" style={{ display: 'block', marginTop: '4px' }}>{city.bookings} bookings</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="card">
          <div className="card-body">
            <h5 className="fw-bold mb-3">Recent Transactions</h5>

            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th className="hidden-mobile">Payment Method</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(tx => (
                    <tr key={tx.id}>
                      <td style={{ fontWeight: 500 }}>{tx.date}</td>
                      <td>{tx.desc}</td>
                      <td style={{ fontWeight: 600 }}>
                        <span style={{ color: tx.amount > 0 ? '#198754' : '#dc3545' }}>
                          {tx.amount > 0 ? '+' : ''} ${Math.abs(tx.amount).toFixed(2)}
                        </span>
                      </td>
                      <td className="hidden-mobile">Credit Card</td>
                      <td>
                        <span className="badge" style={{ background: '#e9f9ef', color: '#198754' }}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination-wrapper">
              <small>Showing 1-10 of {transactions.length} transactions</small>
              <div className="pagination-buttons">
                <button className="pagination-button">&lt;</button>
                <button className="pagination-button active">1</button>
                <button className="pagination-button">2</button>
                <button className="pagination-button">&gt;</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReportsPage;
*/
