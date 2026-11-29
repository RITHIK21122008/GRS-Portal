(function (global) {
  function renderAdminCategories(container, session, onDataChanged) {
    const { escapeHtml, formatDate, renderStatusBadge, renderPriorityBadge } =
      global.PortalHelpers;
    const { CATEGORIES } = global.PortalSeed;

    let selectedCategory = 'All';

    function renderView() {
      const all = global.PortalStore.getComplaints();
      const total = all.length;

      const categoryStats = CATEGORIES.map((cat) => {
        const items = all.filter((c) => c.category === cat);
        const open = items.filter(
          (c) => c.status === 'Submitted' || c.status === 'Under Review' || c.status === 'In Progress'
        ).length;
        const resolved = items.filter((c) => c.status === 'Resolved').length;
        return {
          category: cat,
          count: items.length,
          open,
          resolved,
          pct: total ? Math.round((items.length / total) * 100) : 0
        };
      }).sort((a, b) => b.count - a.count);

      const filteredComplaints =
        selectedCategory === 'All'
          ? all
          : all.filter((c) => c.category === selectedCategory);

      container.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Grievances by Category</h3>
              <p class="card-subtitle">Distribution across university service categories — click any category to filter the list below</p>
            </div>
            ${
              selectedCategory !== 'All'
                ? `<button type="button" class="btn btn-outline btn-sm" id="clear-cat-filter-btn">Show All Categories</button>`
                : ''
            }
          </div>
          <div class="card-body">
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(270px, 1fr)); gap:14px;">
              ${categoryStats
                .map((stat) => {
                  const isSelected = selectedCategory === stat.category;
                  return `
                    <button
                      type="button"
                      class="cat-stat-card"
                      data-cat="${escapeHtml(stat.category)}"
                      style="text-align:left; padding:14px 16px; border-radius:12px; border:1.5px solid ${
                        isSelected ? 'var(--accent-500)' : 'var(--border-color)'
                      }; background:${
                    isSelected ? 'var(--accent-50)' : '#ffffff'
                  }; transition:all 0.18s ease; cursor:pointer;"
                    >
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                        <strong style="font-size:13.5px; color:var(--navy-900);">${escapeHtml(
                          stat.category
                        )}</strong>
                        <span class="badge status-submitted">${stat.count} (${stat.pct}%)</span>
                      </div>
                      <div style="height:8px; background:var(--bg-page); border-radius:999px; overflow:hidden; margin-bottom:8px;">
                        <div style="height:100%; width:${stat.pct}%; background:linear-gradient(90deg, var(--navy-800), var(--accent-500)); border-radius:999px;"></div>
                      </div>
                      <div style="font-size:12px; color:var(--text-muted); display:flex; justify-content:space-between;">
                        <span>Open: <strong>${stat.open}</strong></span>
                        <span>Resolved: <strong>${stat.resolved}</strong></span>
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${
                selectedCategory === 'All'
                  ? 'All Category Grievances'
                  : `${escapeHtml(selectedCategory)} — Grievances`
              }</h3>
              <p class="card-subtitle">Showing ${filteredComplaints.length} complaint(s)</p>
            </div>
          </div>
          ${
            filteredComplaints.length === 0
              ? `<div class="empty-state">
                  <h4>No complaints in this category</h4>
                  <p>Select another category above to inspect grievances.</p>
                </div>`
              : `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Complaint ID</th>
                    <th>Student</th>
                    <th>Grievance Title</th>
                    <th>Department</th>
                    <th>Priority</th>
                    <th>Submitted</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredComplaints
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
                      <td>${escapeHtml(c.department)}</td>
                      <td>${renderPriorityBadge(c.priority)}</td>
                      <td>${escapeHtml(formatDate(c.submittedAt))}</td>
                      <td>${renderStatusBadge(c.status)}</td>
                      <td>
                        <button type="button" class="btn btn-primary btn-sm cat-review-btn" data-id="${escapeHtml(
                          c.id
                        )}">
                          Manage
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

      const clearBtn = document.getElementById('clear-cat-filter-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          selectedCategory = 'All';
          renderView();
        });
      }

      container.querySelectorAll('.cat-stat-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.cat;
          selectedCategory = selectedCategory === cat ? 'All' : cat;
          renderView();
        });
      });

      container.querySelectorAll('.cat-review-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          global.PortalModal.openComplaintModal(btn.dataset.id, session, () => {
            renderView();
            if (typeof onDataChanged === 'function') onDataChanged();
          });
        });
      });
    }

    renderView();
  }

  global.PortalAdminCategories = { renderAdminCategories };
})(window);
