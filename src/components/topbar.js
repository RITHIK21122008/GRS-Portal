(function (global) {
  function renderTopbar({ title, subtitle, session, unreadCount }) {
    const { escapeHtml, getInitials } = global.PortalHelpers;
    const isAdmin = session.role === 'admin';
    const user = session.user;

    return `
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <div class="page-heading-group">
            <h1>${escapeHtml(title)}</h1>
            <p>${escapeHtml(subtitle)}</p>
          </div>
        </div>
        <div class="topbar-right">
          <span class="role-chip ${isAdmin ? 'admin' : ''}">
            ${isAdmin ? 'Administrator' : 'Student Portal'}
          </span>
          <button type="button" class="notif-trigger" id="topbar-notif-btn" title="Notifications">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            ${unreadCount > 0 ? `<span class="notif-dot">${unreadCount}</span>` : ''}
          </button>
          <button type="button" class="profile-pill" id="topbar-profile-btn">
            <div class="avatar-circle">${escapeHtml(getInitials(user.name))}</div>
            <div class="profile-meta">
              <span class="profile-name">${escapeHtml(user.name)}</span>
              <span class="profile-id">${escapeHtml(
                isAdmin ? user.designation : `ID: ${user.id}`
              )}</span>
            </div>
          </button>
        </div>
      </header>
    `;
  }

  global.PortalTopbar = { renderTopbar };
})(window);
