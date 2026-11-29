(function (global) {
  function renderNotificationsPage(container, session, onUpdateBadge) {
    const { escapeHtml, formatDate, formatDateTime, renderStatusBadge, renderPriorityBadge } =
      global.PortalHelpers;
    const isAdmin = session.role === 'admin';
    const recipientId = isAdmin ? 'ADMIN' : session.user.id;
    const list = global.PortalStore.getNotifications(recipientId);

    const recentComplaints = isAdmin
      ? global.PortalStore.getComplaints().slice(0, 8)
      : global.PortalStore.getComplaints()
          .filter((c) => c.studentId === session.user.id)
          .slice(0, 8);

    container.innerHTML = `
      <!-- Full-Width Recent Complaint Activity Section -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Recent Complaint Activity</h3>
            <p class="card-subtitle">Complete view of recent grievance updates, assigned departments, and current status</p>
          </div>
        </div>
        ${
          recentComplaints.length === 0
            ? `<div class="empty-state">
                <h4>No recent complaint activity</h4>
                <p>Complaints will appear here as they are submitted and updated.</p>
              </div>`
            : `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Grievance Title</th>
                  <th>Department</th>
                  <th>Priority</th>
                  <th>Last Updated</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${recentComplaints
                  .map(
                    (c) => `
                  <tr>
                    <td class="complaint-id-cell">${escapeHtml(c.id)}</td>
                    <td>
                      <div style="font-weight:600; color:var(--navy-900);">${escapeHtml(c.title)}</div>
                      <div style="font-size:12px; color:var(--text-muted);">${escapeHtml(
                        c.category
                      )}</div>
                    </td>
                    <td>${escapeHtml(c.department)}</td>
                    <td>${renderPriorityBadge(c.priority)}</td>
                    <td>${escapeHtml(formatDate(c.lastUpdated))}</td>
                    <td>${renderStatusBadge(c.status)}</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm open-recent-cmp-btn" data-cid="${escapeHtml(
                        c.id
                      )}">
                        ${isAdmin ? 'Review' : 'Track'}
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

      <!-- Notifications Feed -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Notifications &amp; Activity Alerts</h3>
            <p class="card-subtitle">Real-time updates on complaint submissions and status changes</p>
          </div>
          ${
            list.some((n) => !n.read)
              ? '<button type="button" class="btn btn-outline btn-sm" id="mark-all-read-btn">Mark All as Read</button>'
              : ''
          }
        </div>
        <div class="card-body">
          ${
            list.length === 0
              ? `<div class="empty-state">
                  <h4>No notifications yet</h4>
                  <p>You are all caught up.</p>
                </div>`
              : `
            <div style="display:flex; flex-direction:column; gap:12px;">
              ${list
                .map(
                  (n) => `
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px; padding:14px 16px; border-radius:10px; border:1px solid var(--border-color); background:${
                    n.read ? '#ffffff' : 'var(--accent-50)'
                  };">
                  <div>
                    <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                      <strong style="color:var(--navy-900);">${escapeHtml(n.title)}</strong>
                      ${
                        !n.read
                          ? '<span class="badge status-submitted">Unread</span>'
                          : ''
                      }
                    </div>
                    <p style="margin:0 0 6px; color:var(--text-secondary); font-size:13.5px;">${escapeHtml(
                      n.message
                    )}</p>
                    <span style="font-size:11.5px; color:var(--text-muted);">${escapeHtml(
                      formatDateTime(n.date)
                    )}</span>
                  </div>
                  <div style="display:flex; gap:8px; flex-shrink:0;">
                    ${
                      n.complaintId
                        ? `<button type="button" class="btn btn-primary btn-sm open-notif-cmp-btn" data-cid="${escapeHtml(
                            n.complaintId
                          )}" data-nid="${escapeHtml(n.id)}">Open</button>`
                        : ''
                    }
                    ${
                      !n.read
                        ? `<button type="button" class="btn btn-outline btn-sm mark-read-btn" data-nid="${escapeHtml(
                            n.id
                          )}">Mark Read</button>`
                        : ''
                    }
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          `
          }
        </div>
      </div>
    `;

    const markAllBtn = document.getElementById('mark-all-read-btn');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        global.PortalStore.markAllNotificationsRead(recipientId);
        global.PortalToast.showToast('All notifications marked as read.', 'info');
        if (typeof onUpdateBadge === 'function') onUpdateBadge();
        renderNotificationsPage(container, session, onUpdateBadge);
      });
    }

    container.querySelectorAll('.mark-read-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.PortalStore.markNotificationRead(btn.dataset.nid);
        if (typeof onUpdateBadge === 'function') onUpdateBadge();
        renderNotificationsPage(container, session, onUpdateBadge);
      });
    });

    container.querySelectorAll('.open-notif-cmp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.PortalStore.markNotificationRead(btn.dataset.nid);
        if (typeof onUpdateBadge === 'function') onUpdateBadge();
        global.PortalModal.openComplaintModal(btn.dataset.cid, session, () => {
          if (typeof onUpdateBadge === 'function') onUpdateBadge();
          renderNotificationsPage(container, session, onUpdateBadge);
        });
      });
    });

    container.querySelectorAll('.open-recent-cmp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.PortalModal.openComplaintModal(btn.dataset.cid, session, () => {
          if (typeof onUpdateBadge === 'function') onUpdateBadge();
          renderNotificationsPage(container, session, onUpdateBadge);
        });
      });
    });
  }

  global.PortalNotificationsPage = { renderNotificationsPage };
})(window);
