(function (global) {
  function renderAdminProfile(container, session, onProfileUpdated) {
    const { escapeHtml, getInitials } = global.PortalHelpers;
    const admin = session.user;
    const allComplaints = global.PortalStore.getComplaints();
    const resolvedCount = allComplaints.filter((c) => c.status === 'Resolved').length;
    const openCount = allComplaints.filter(
      (c) => c.status === 'Submitted' || c.status === 'Under Review' || c.status === 'In Progress'
    ).length;

    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Administrator Profile</h3>
              <p class="card-subtitle">Central GRS Redressal Officer Credentials &amp; Contact Info</p>
            </div>
          </div>
          <div class="card-body">
            <div style="display:flex; align-items:center; gap:16px; margin-bottom:22px;">
              <div class="avatar-circle" style="width:60px; height:60px; font-size:22px;">
                ${escapeHtml(getInitials(admin.name))}
              </div>
              <div>
                <h3 style="margin:0 0 4px; color:var(--navy-900);">${escapeHtml(admin.name)}</h3>
                <div style="font-size:13px; color:var(--text-secondary);">
                  Admin ID: <strong>${escapeHtml(admin.id)}</strong> &bull; ${escapeHtml(
      admin.designation
    )}
                </div>
                <div style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(
                  admin.department
                )}</div>
              </div>
            </div>

            <div class="detail-grid">
              <div class="detail-item">
                <label>Official Email</label>
                <span>${escapeHtml(admin.email)}</span>
              </div>
              <div class="detail-item">
                <label>Total Grievances</label>
                <span>${allComplaints.length}</span>
              </div>
              <div class="detail-item">
                <label>Active / Open Queue</label>
                <span>${openCount}</span>
              </div>
              <div class="detail-item">
                <label>Resolved Cases</label>
                <span>${resolvedCount}</span>
              </div>
            </div>

            <form id="admin-profile-update-form" novalidate>
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="admin-prof-name">Display Name</label>
                  <input type="text" id="admin-prof-name" class="form-control" value="${escapeHtml(
                    admin.name
                  )}" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="admin-prof-dept">Assigned Office / Cell</label>
                  <input type="text" id="admin-prof-dept" class="form-control" value="${escapeHtml(
                    admin.department
                  )}" />
                </div>
                <div class="form-group full-width">
                  <label class="form-label" for="admin-prof-designation">Designation</label>
                  <input type="text" id="admin-prof-designation" class="form-control" value="${escapeHtml(
                    admin.designation
                  )}" />
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:16px;">
                <button type="submit" class="btn btn-primary">Save Profile Details</button>
              </div>
            </form>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Portal Account Security</h3>
              <p class="card-subtitle">Update administrator password (prototype)</p>
            </div>
          </div>
          <div class="card-body">
            <form id="admin-password-form" novalidate>
              <div class="form-group" style="margin-bottom:14px;">
                <label class="form-label" for="admin-curr-pass">Current Password</label>
                <input type="password" id="admin-curr-pass" class="form-control" placeholder="Enter current password" />
              </div>
              <div class="form-group" style="margin-bottom:14px;">
                <label class="form-label" for="admin-new-pass">New Password</label>
                <input type="password" id="admin-new-pass" class="form-control" placeholder="Minimum 6 characters" />
              </div>
              <span class="form-error" id="admin-pass-error" style="display:block; margin-bottom:12px;"></span>
              <button type="submit" class="btn btn-navy" style="width:100%;">Update Password</button>
            </form>
          </div>
        </div>
      </div>
    `;

    document.getElementById('admin-profile-update-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('admin-prof-name').value.trim();
      const department = document.getElementById('admin-prof-dept').value.trim();
      const designation = document.getElementById('admin-prof-designation').value.trim();

      if (!name || !department || !designation) {
        global.PortalToast.showToast('Name, office, and designation cannot be empty.', 'error');
        return;
      }

      const updated = global.PortalStore.updateAdmin({
        ...admin,
        name,
        department,
        designation
      });
      session.user = updated;
      global.PortalToast.showToast('Administrator profile updated.', 'success');
      if (typeof onProfileUpdated === 'function') onProfileUpdated();
    });

    document.getElementById('admin-password-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const curr = document.getElementById('admin-curr-pass').value;
      const next = document.getElementById('admin-new-pass').value;
      const errEl = document.getElementById('admin-pass-error');

      if (curr !== admin.password) {
        errEl.textContent = 'Current password is incorrect.';
        return;
      }
      if (next.length < 6) {
        errEl.textContent = 'New password must be at least 6 characters.';
        return;
      }
      errEl.textContent = '';

      const updated = global.PortalStore.updateAdmin({
        ...admin,
        password: next
      });
      session.user = updated;
      document.getElementById('admin-password-form').reset();
      global.PortalToast.showToast('Administrator password updated successfully.', 'success');
    });
  }

  global.PortalAdminProfile = { renderAdminProfile };
})(window);
