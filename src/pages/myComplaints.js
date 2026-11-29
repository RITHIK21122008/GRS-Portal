(function (global) {
  function renderMyComplaints(container, session, navigate) {
    const { escapeHtml, formatDate, renderStatusBadge, renderPriorityBadge } =
      global.PortalHelpers;
    const { CATEGORIES, STATUSES } = global.PortalSeed;

    let searchQuery = '';
    let categoryFilter = 'All';
    let statusFilter = 'All';

    function renderList() {
      const allMine = global.PortalStore.getComplaints().filter(
        (c) => c.studentId === session.user.id
      );

      const filtered = allMine.filter((c) => {
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.department.toLowerCase().includes(q);
        const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        return matchesSearch && matchesCategory && matchesStatus;
      });

      const tbody = document.getElementById('my-complaints-tbody');
      const countEl = document.getElementById('my-complaints-count');
      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${allMine.length} complaints`;
      }

      if (!tbody) return;

      if (filtered.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="7">
              <div class="empty-state">
                <h4>No matching complaints found</h4>
                <p>Try clearing your search or filter criteria.</p>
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
            <div style="font-weight:600; color:var(--navy-900);">${escapeHtml(c.title)}</div>
            <div style="font-size:12px; color:var(--text-muted);">${escapeHtml(
              c.department
            )}</div>
          </td>
          <td>${escapeHtml(c.category)}</td>
          <td>${renderPriorityBadge(c.priority)}</td>
          <td>${escapeHtml(formatDate(c.submittedAt))}</td>
          <td>${renderStatusBadge(c.status)}</td>
          <td>
            <button type="button" class="btn btn-primary btn-sm open-detail-btn" data-id="${escapeHtml(
              c.id
            )}">
              View &amp; Track
            </button>
          </td>
        </tr>
      `
        )
        .join('');

      tbody.querySelectorAll('.open-detail-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          global.PortalModal.openComplaintModal(btn.dataset.id, session, renderList);
        });
      });
    }

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">My Submitted Complaints</h3>
            <p class="card-subtitle" id="my-complaints-count">Loading...</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="my-cmp-new-btn">
            + New Complaint
          </button>
        </div>

        <div class="toolbar">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" id="my-cmp-search" placeholder="Search by Complaint ID (e.g. CMP-2026-1042) or title..." />
          </div>

          <select id="my-cmp-category" class="filter-select" aria-label="Filter by Category">
            <option value="All">All Categories</option>
            ${CATEGORIES.map(
              (cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`
            ).join('')}
          </select>

          <select id="my-cmp-status" class="filter-select" aria-label="Filter by Status">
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
                <th>Title &amp; Department</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="my-complaints-tbody"></tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('my-cmp-new-btn').addEventListener('click', () => {
      navigate('register-complaint');
    });

    document.getElementById('my-cmp-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderList();
    });

    document.getElementById('my-cmp-category').addEventListener('change', (e) => {
      categoryFilter = e.target.value;
      renderList();
    });

    document.getElementById('my-cmp-status').addEventListener('change', (e) => {
      statusFilter = e.target.value;
      renderList();
    });

    renderList();
  }

  global.PortalMyComplaints = { renderMyComplaints };
})(window);
