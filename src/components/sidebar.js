(function (global) {
  const ICONS = {
    dashboard:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    plus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
    list:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6h11M9 12h11M9 18h11M5 6h.01M5 12h.01M5 18h.01"/></svg>',
    bell:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    user:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    chart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>',
    logout:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>'
  };

  function renderSidebar({ role, activeRoute, unreadCount }) {
    const studentItems = [
      { id: 'student-dashboard', label: 'Dashboard', icon: ICONS.dashboard },
      { id: 'register-complaint', label: 'Register Complaint', icon: ICONS.plus },
      { id: 'my-complaints', label: 'My Complaints', icon: ICONS.list },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: ICONS.bell,
        badge: unreadCount > 0 ? unreadCount : null
      },
      { id: 'student-profile', label: 'My Profile', icon: ICONS.user }
    ];

    const adminItems = [
      { id: 'admin-dashboard', label: 'Admin Dashboard', icon: ICONS.dashboard },
      { id: 'admin-complaints', label: 'Manage Complaints', icon: ICONS.shield },
      { id: 'admin-categories', label: 'Grievances by Category', icon: ICONS.chart },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: ICONS.bell,
        badge: unreadCount > 0 ? unreadCount : null
      },
      { id: 'admin-profile', label: 'My Profile', icon: ICONS.user }
    ];

    const items = role === 'admin' ? adminItems : studentItems;

    return `
      <aside class="sidebar" id="portal-sidebar">
        <div class="sidebar-brand">
          <div class="brand-logo">UC</div>
          <div class="brand-text">
            <span class="brand-title">UniCare GRS</span>
            <span class="brand-subtitle">${
              role === 'admin' ? 'Admin Redressal Desk' : 'Grievance Redressal System'
            }</span>
          </div>
        </div>
        <div class="sidebar-section-label">${
          role === 'admin' ? 'Administration' : 'Student Services'
        }</div>
        <nav class="sidebar-nav">
          ${items
            .map(
              (item) => `
              <button
                type="button"
                class="nav-item ${activeRoute === item.id ? 'active' : ''}"
                data-route="${item.id}"
              >
                ${item.icon}
                <span>${item.label}</span>
                ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
              </button>
            `
            )
            .join('')}
        </nav>
        <div class="sidebar-footer">
          <button type="button" class="logout-btn" id="sidebar-logout-btn">
            ${ICONS.logout}
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
      <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
    `;
  }

  global.PortalSidebar = { renderSidebar };
})(window);
