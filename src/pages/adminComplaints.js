(function (global) {
  function renderAdminComplaints(container, session, onDataChanged) {
    const { escapeHtml, formatDate, renderStatusBadge, renderPriorityBadge } =
      global.PortalHelpers;
    const { CATEGORIES, STATUSES } = global.PortalSeed;

    let searchQuery = '';
    let categoryFilter = 'All';
    let statusFilter = 'All';

    function renderTable() {
      const all = global.PortalStore.getComplaints();
      const filtered = all.filter((c) => {
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          c.id.toLowerCase().includes(q) ||
          c.studentId.toLowerCase().includes(q) ||
          c.studentName.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q);
        const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        return matchesSearch && matchesCategory && matchesStatus;
      });

      const countEl = document.getElementById('admin-cmp-count');
      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${all.length} total complaints`;
      }

      const tbody = document.getElementById('admin-cmp-tbody');
      if (!tbody) return;

      if (filtered.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="7">
              <div class="empty-state">
                <h4>No complaints match the current filters</h4>
                <p>Try searching by a different Student ID or Complaint ID.</p>
              </div>
            </td>
          </tr>
        `;
        return;
      }

      tbody.innerHTML = filtered
        .map(
          (c) => `
        <tr>
          <td class="complaint-id-cell">${escapeHtml(c.id)}</td>
          <td>
            <div style="font-weight:600; color:var(--navy-900);">${escapeHtml(c.studentName)}</div>
            <div style="font-size:12px; color:var(--text-muted);">ID: ${escapeHtml(
              c.studentId
            )}</div>
          </td>
          <td>
            <div style="font-weight:600; color:var(--navy-900);">${escapeHtml(c.title)}</div>
            <div style="font-size:12px; color:var(--text-muted);">${escapeHtml(
              c.category
            )} &rarr; ${escapeHtml(c.department)}</div>
          </td>
          <td>${renderPriorityBadge(c.priority)}</td>
          <td>${escapeHtml(formatDate(c.submittedAt))}</td>
          <td>${renderStatusBadge(c.status)}</td>
          <td>
            <button type="button" class="btn btn-primary btn-sm admin-open-btn" data-id="${escapeHtml(
              c.id
            )}">
              Manage
            </button>
          </td>
        </tr>
      `
        )
        .join('');

      tbody.querySelectorAll('.admin-open-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          global.PortalModal.openComplaintModal(btn.dataset.id, session, () => {
            renderTable();
            if (typeof onDataChanged === 'function') onDataChanged();
          });
        });
      });
    }

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">All Student Grievances</h3>
            <p class="card-subtitle" id="admin-cmp-count">Loading...</p>
          </div>
        </div>

        <div class="toolbar">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" id="admin-cmp-search" placeholder="Search by Student ID, Complaint ID, or title..." />
          </div>

          <select id="admin-cmp-category" class="filter-select" aria-label="Filter by Category">
            <option value="All">All Categories</option>
            ${CATEGORIES.map(
              (cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`
            ).join('')}
          </select>

          <select id="admin-cmp-status" class="filter-select" aria-label="Filter by Status">
            <option value="All">All Statuses</option>
            ${STATUSES.map(
              (s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`
            ).join('')}
          </select>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Student</th>
                <th>Complaint &amp; Department</th>
                <th>Priority</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="admin-cmp-tbody"></tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('admin-cmp-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderTable();
    });

    document.getElementById('admin-cmp-category').addEventListener('change', (e) => {
      categoryFilter = e.target.value;
      renderTable();
    });

    document.getElementById('admin-cmp-status').addEventListener('change', (e) => {
      statusFilter = e.target.value;
      renderTable();
    });

    renderTable();
  }

  global.PortalAdminComplaints = { renderAdminComplaints };
})(window);
