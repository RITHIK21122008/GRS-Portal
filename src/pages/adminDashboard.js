(function (global) {
  function renderAdminDashboard(container, session, navigate) {
    const { escapeHtml, formatDate, renderStatusBadge, renderPriorityBadge } =
      global.PortalHelpers;
    const all = global.PortalStore.getComplaints();

    const total = all.length;
    const newCount = all.filter((c) => c.status === 'Submitted').length;
    const underReview = all.filter((c) => c.status === 'Under Review').length;
    const pending = all.filter(
      (c) => c.status === 'Submitted' || c.status === 'Under Review' || c.status === 'In Progress'
    ).length;
    const resolved = all.filter((c) => c.status === 'Resolved').length;

    const recent = all.slice(0, 8);

    container.innerHTML = `
      <div class="welcome-banner">
        <div>
          <h2>Central GRS Administration — ${escapeHtml(session.user.name)}</h2>
          <p>${escapeHtml(session.user.designation)} &bull; ${escapeHtml(
      session.user.department
    )}</p>
          <div class="welcome-meta">
            <span class="welcome-pill">Admin ID: ${escapeHtml(session.user.id)}</span>
            <span class="welcome-pill">Active Queue: ${pending} Open Grievances</span>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-white" id="admin-manage-all-btn">
            Manage All Complaints
          </button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Total Complaints</div>
            <div class="kpi-value">${total}</div>
            <div class="kpi-sub">All university records</div>
          </div>
          <div class="kpi-icon orange">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
          </div>
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label">New Complaints</div>
            <div class="kpi-value">${newCount}</div>
            <div class="kpi-sub">Awaiting initial triage</div>
          </div>
          <div class="kpi-icon red">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label">Pending Complaints</div>
            <div class="kpi-value">${pending}</div>
            <div class="kpi-sub">Open across departments</div>
          </div>
          <div class="kpi-icon purple">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label">Under Review</div>
            <div class="kpi-value">${underReview}</div>
            <div class="kpi-sub">Assigned to departments</div>
          </div>
          <div class="kpi-icon amber">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label">Resolved Complaints</div>
            <div class="kpi-value">${resolved}</div>
            <div class="kpi-sub">Closed with resolution</div>
          </div>
          <div class="kpi-icon green">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Full-Width Incoming & Recent Grievances -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Incoming &amp; Recent Grievances</h3>
            <p class="card-subtitle">Full overview of recent student submissions — click Review to assign department, update status, or add remarks</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="admin-by-cat-btn">
              Grievances by Category
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="admin-view-table-btn">
              Full Queue
            </button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Student</th>
                <th>Grievance Title</th>
                <th>Category</th>
                <th>Department</th>
                <th>Priority</th>
                <th>Submitted On</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${recent
                .map(
                  (c) => `
                <tr>
                  <td class="complaint-id-cell">${escapeHtml(c.id)}</td>
                  <td>
                    <div style="font-weight:600;">${escapeHtml(c.studentName)}</div>
                    <div style="font-size:11.5px; color:var(--text-muted);">${escapeHtml(
                      c.studentId
                    )}</div>
                  </td>
                  <td style="font-weight:600; color:var(--navy-900);">${escapeHtml(c.title)}</td>
                  <td>${escapeHtml(c.category)}</td>
                  <td>${escapeHtml(c.department)}</td>
                  <td>${renderPriorityBadge(c.priority)}</td>
                  <td>${escapeHtml(formatDate(c.submittedAt))}</td>
                  <td>${renderStatusBadge(c.status)}</td>
                  <td>
                    <button type="button" class="btn btn-primary btn-sm admin-review-btn" data-id="${escapeHtml(
                      c.id
                    )}">
                      Review
                    </button>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('admin-manage-all-btn').addEventListener('click', () => {
      navigate('admin-complaints');
    });

    document.getElementById('admin-view-table-btn').addEventListener('click', () => {
      navigate('admin-complaints');
    });

    document.getElementById('admin-by-cat-btn').addEventListener('click', () => {
      navigate('admin-categories');
    });

    container.querySelectorAll('.admin-review-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.PortalModal.openComplaintModal(btn.dataset.id, session, () => {
          renderAdminDashboard(container, session, navigate);
        });
      });
    });
  }

  global.PortalAdminDashboard = { renderAdminDashboard };
})(window);
