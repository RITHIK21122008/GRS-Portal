(function (global) {
  function renderStudentDashboard(container, session, navigate) {
    const { escapeHtml, formatDate, renderStatusBadge, renderPriorityBadge } =
      global.PortalHelpers;
    const student = session.user;
    const myComplaints = global.PortalStore.getComplaints().filter(
      (c) => c.studentId === student.id
    );

    const total = myComplaints.length;
    const pending = myComplaints.filter(
      (c) => c.status === 'Submitted' || c.status === 'In Progress'
    ).length;
    const underReview = myComplaints.filter((c) => c.status === 'Under Review').length;
    const resolved = myComplaints.filter((c) => c.status === 'Resolved').length;

    const recent = myComplaints.slice(0, 6);

    container.innerHTML = `
      <div class="welcome-banner">
        <div>
          <h2>Welcome back, ${escapeHtml(student.name)}</h2>
          <p>Track your active grievances, department responses, and resolution progress.</p>
          <div class="welcome-meta">
            <span class="welcome-pill">Reg. ID: ${escapeHtml(student.id)}</span>
            <span class="welcome-pill">${escapeHtml(student.program)}</span>
            <span class="welcome-pill">${escapeHtml(student.semester)}</span>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-white" id="dash-new-complaint-btn">
            + Register New Complaint
          </button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Total Complaints</div>
            <div class="kpi-value">${total}</div>
            <div class="kpi-sub">All grievances submitted</div>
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
            <div class="kpi-label">Pending Complaints</div>
            <div class="kpi-value">${pending}</div>
            <div class="kpi-sub">Submitted &amp; In Progress</div>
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
            <div class="kpi-sub">Being evaluated by GRS</div>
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
            <div class="kpi-sub">Successfully closed</div>
          </div>
          <div class="kpi-icon green">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Full-Width Recent Complaint Activity -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Recent Complaint Activity</h3>
            <p class="card-subtitle">Full overview of your latest grievances — click Track to inspect the live progress timeline</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="dash-view-notifs-btn">
              Notifications &amp; Activity
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="view-all-my-complaints-btn">
              View All Complaints
            </button>
          </div>
        </div>
        ${recent.length === 0
        ? `<div class="empty-state">
                <h4>No complaints registered yet</h4>
                <p>Use "Register New Complaint" to submit your first grievance.</p>
              </div>`
        : `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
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
                    <td style="font-weight:600; color:var(--navy-900);">${escapeHtml(c.title)}</td>
                    <td>${escapeHtml(c.category)}</td>
                    <td>${escapeHtml(c.department)}</td>
                    <td>${renderPriorityBadge(c.priority)}</td>
                    <td>${escapeHtml(formatDate(c.submittedAt))}</td>
                    <td>${renderStatusBadge(c.status)}</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm track-btn" data-id="${escapeHtml(
              c.id
            )}">
                        Track
                      </button>
                    </td>
                  </tr>
                `
          )
          .join('')}
              </tbody>
            </table>
          </div>
        `
      }
      </div>
    `;

    document.getElementById('dash-new-complaint-btn').addEventListener('click', () => {
      navigate('register-complaint');
    });

    document.getElementById('view-all-my-complaints-btn').addEventListener('click', () => {
      navigate('my-complaints');
    });

    document.getElementById('dash-view-notifs-btn').addEventListener('click', () => {
      navigate('notifications');
    });

    container.querySelectorAll('.track-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.PortalModal.openComplaintModal(btn.dataset.id, session, () => {
          renderStudentDashboard(container, session, navigate);
        });
      });
    });
  }

  global.PortalStudentDashboard = { renderStudentDashboard };
})(window);
