/**
 * Responsive Styles for Admin Pages
 * يحتوي على media queries و styles للتوافق مع جميع أحجام الشاشات
 */

export const responsiveStyles = {
  // ============= Page Container =============
  pageContainer: {
    display: 'flex',
    backgroundColor: '#f6f8fb',
    minHeight: '100vh',
    fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    flexDirection: 'row',
    '@media (max-width: 768px)': {
      flexDirection: 'column'
    }
  },

  // ============= Sidebar =============
  sidebar: {
    width: 230,
    minHeight: '100vh',
    background: '#fff',
    borderRight: '1px solid #edf0f5',
    padding: '18px 12px',
    position: 'sticky',
    top: 0,
    display: 'flex',
    flexDirection: 'column',
    '@media (max-width: 768px)': {
      width: '100%',
      minHeight: 'auto',
      borderRight: 'none',
      borderBottom: '1px solid #edf0f5',
      padding: '12px 8px',
      flexDirection: 'row',
      overflowX: 'auto',
      position: 'relative'
    },
    '@media (max-width: 576px)': {
      padding: '8px 6px'
    }
  },

  sidebarMobile: {
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'flex',
      width: '100%',
      gap: '8px',
      overflowX: 'auto',
      paddingBottom: '8px'
    }
  },

  // ============= Main Content =============
  main: {
    flex: 1,
    padding: 28,
    '@media (max-width: 1200px)': {
      padding: 20
    },
    '@media (max-width: 768px)': {
      padding: 16
    },
    '@media (max-width: 576px)': {
      padding: 12
    }
  },

  // ============= Cards Grid =============
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
    '@media (max-width: 1024px)': {
      gridTemplateColumns: 'repeat(2, 1fr)'
    },
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '12px'
    }
  },

  // ============= Stats Cards =============
  statsCard: {
    background: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    border: '1px solid #e5e7eb',
    transition: 'all 0.2s',
    '@media (max-width: 768px)': {
      padding: '18px',
      borderRadius: '12px'
    },
    '@media (max-width: 576px)': {
      padding: '14px'
    }
  },

  // ============= Table Container =============
  tableContainer: {
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
    '@media (max-width: 768px)': {
      overflowX: 'auto',
      marginTop: '8px'
    }
  },

  // ============= Buttons =============
  button: {
    '@media (max-width: 576px)': {
      fontSize: '12px',
      padding: '6px 12px'
    }
  },

  // ============= Modal Dialog =============
  modal: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,23,42,0.5)',
    zIndex: 9000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    '@media (max-width: 576px)': {
      padding: '12px'
    }
  },

  modalContent: {
    background: '#fff',
    borderRadius: 16,
    padding: 28,
    maxWidth: 400,
    width: '100%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    '@media (max-width: 576px)': {
      padding: 16,
      borderRadius: 12
    }
  },

  // ============= Search/Filter Bar =============
  searchBar: {
    display: 'flex',
    gap: '12px',
    marginBottom: '20px',
    '@media (max-width: 768px)': {
      gap: '8px',
      marginBottom: '16px',
      flexDirection: 'column'
    }
  },

  // ============= Pagination =============
  pagination: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      gap: '12px'
    }
  },

  paginationButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    '@media (max-width: 576px)': {
      gap: '2px'
    }
  }
};

// ============= Responsive Classes Helper =============
export const getResponsiveClass = (name) => {
  const classes = {
    cardGrid: 'row g-3 g-md-2 g-sm-1',
    tableResponsive: 'table-responsive table-responsive-sm',
    containerPadding: 'p-4 p-md-3 p-sm-2',
    buttonGroup: 'd-flex gap-2 gap-md-1 flex-wrap flex-md-nowrap'
  };
  return classes[name] || '';
};

// ============= CSS Media Queries String =============
export const responsiveCSSString = `
  /* Tablet & Small Desktop */
  @media (max-width: 1024px) {
    .admin-sidebar { width: 200px; }
    .admin-main { padding: 20px; }
    .dashboard-grid { grid-template-columns: repeat(2, 1fr); }
  }

  /* Tablet */
  @media (max-width: 768px) {
    body { font-size: 14px; }
    
    .admin-container { flex-direction: column; }
    .admin-sidebar {
      width: 100% !important;
      min-height: auto;
      border-right: none;
      border-bottom: 1px solid #edf0f5;
      padding: 12px 8px;
      display: flex;
      flex-direction: row;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      position: relative;
    }
    
    .sidebar-nav {
      display: flex;
      flex-direction: row;
      overflow-x: auto;
      gap: 8px;
    }
    
    .nav-link {
      white-space: nowrap;
      flex-shrink: 0;
    }

    .admin-main {
      padding: 16px;
      flex: 1;
    }

    .dashboard-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    .stats-card {
      padding: 16px;
      border-radius: 12px;
    }

    .table-wrapper {
      font-size: 12px;
    }

    .table th {
      font-size: 11px;
      padding: 8px 4px;
    }

    .table td {
      font-size: 12px;
      padding: 8px 4px;
    }

    .hidden-mobile {
      display: none;
    }

    .modal-dialog {
      padding: 16px;
    }

    .search-bar {
      flex-direction: column;
      gap: 8px;
    }

    .search-input {
      width: 100%;
    }

    button {
      padding: 8px 12px;
      font-size: 12px;
    }
  }

  /* Mobile Phone */
  @media (max-width: 576px) {
    body { font-size: 13px; }

    .admin-main {
      padding: 12px;
    }

    .page-title {
      font-size: 18px;
    }

    .dashboard-grid {
      grid-template-columns: 1fr;
      gap: 8px;
    }

    .stats-card {
      padding: 12px;
      border-radius: 10px;
    }

    .stats-value {
      font-size: 20px;
    }

    .stats-label {
      font-size: 11px;
    }

    .card {
      padding: 12px;
      border-radius: 10px;
      margin-bottom: 12px;
    }

    .table-wrapper {
      font-size: 11px;
    }

    .table {
      font-size: 11px;
    }

    .table th {
      font-size: 10px;
      padding: 6px 2px;
    }

    .table td {
      font-size: 11px;
      padding: 6px 2px;
    }

    .avatar {
      width: 32px;
      height: 32px;
    }

    .modal-content {
      padding: 16px;
      border-radius: 12px;
    }

    .modal-header {
      gap: 8px;
    }

    .modal-icon {
      width: 40px;
      height: 40px;
      font-size: 20px;
    }

    .pagination {
      flex-direction: column;
      gap: 12px;
      font-size: 12px;
    }

    .pagination-buttons {
      gap: 2px;
    }

    .pagination-button {
      width: 28px;
      height: 28px;
      font-size: 11px;
    }

    .action-buttons {
      display: flex;
      gap: 4px;
      flex-wrap: wrap;
    }

    .action-button {
      width: 28px;
      height: 28px;
      font-size: 12px;
    }

    .search-bar {
      flex-direction: column;
      gap: 8px;
    }

    .search-input {
      width: 100%;
      font-size: 12px;
    }

    .clear-button {
      width: 100%;
    }

    button {
      padding: 6px 10px;
      font-size: 11px;
    }

    .button-group {
      gap: 6px;
      flex-wrap: wrap;
    }

    .header-buttons {
      flex-direction: column;
      gap: 8px;
    }

    .header-button {
      width: 100%;
    }

    input[type="text"],
    input[type="date"],
    select {
      font-size: 13px;
      padding: 6px 8px;
    }

    h1, h2, h3 {
      font-size: 16px;
    }

    h4, h5 {
      font-size: 14px;
    }

    .vertical-spacing {
      margin-bottom: 8px;
    }
  }

  /* Extra Small Mobile */
  @media (max-width: 360px) {
    .admin-main {
      padding: 8px;
    }

    .stats-card {
      padding: 10px;
      font-size: 12px;
    }

    .table {
      font-size: 10px;
    }

    button {
      padding: 4px 8px;
      font-size: 10px;
    }

    .avatar {
      width: 28px;
      height: 28px;
    }
  }

  /* Print Styles */
  @media print {
    .admin-sidebar { display: none; }
    .table-wrapper { overflow: visible; }
  }
`;
