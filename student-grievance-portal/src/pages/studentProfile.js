(function (global) {
  function renderStudentProfile(container, session, onProfileUpdated) {
    const { escapeHtml, getInitials } = global.PortalHelpers;
    const student = session.user;
    const myComplaints = global.PortalStore.getComplaints().filter(
      (c) => c.studentId === student.id
    );
    const resolvedCount = myComplaints.filter((c) => c.status === 'Resolved').length;

    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Student Academic Profile</h3>
              <p class="card-subtitle">University Registration &amp; Contact Information</p>
            </div>
          </div>
          <div class="card-body">
            <div style="display:flex; align-items:center; gap:16px; margin-bottom:22px;">
              <div class="avatar-circle" style="width:60px; height:60px; font-size:22px;">
                ${escapeHtml(getInitials(student.name))}
              </div>
              <div>
                <h3 style="margin:0 0 4px; color:var(--navy-900);">${escapeHtml(student.name)}</h3>
                <div style="font-size:13px; color:var(--text-secondary);">
                  Registration ID: <strong>${escapeHtml(student.id)}</strong> &bull; ${escapeHtml(
      student.semester
    )}
                </div>
                <div style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(
                  student.program
                )}</div>
              </div>
            </div>

            <div class="detail-grid">
              <div class="detail-item">
                <label>University Email</label>
                <span>${escapeHtml(student.email)}</span>
              </div>
              <div class="detail-item">
                <label>Faculty Mentor</label>
                <span>${escapeHtml(student.mentor)}</span>
              </div>
              <div class="detail-item">
                <label>Total Grievances</label>
                <span>${myComplaints.length}</span>
              </div>
              <div class="detail-item">
                <label>Resolved Grievances</label>
                <span>${resolvedCount}</span>
              </div>
            </div>

            <form id="profile-update-form" novalidate>
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="prof-phone">Contact Number</label>
                  <input type="text" id="prof-phone" class="form-control" value="${escapeHtml(
                    student.phone
                  )}" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="prof-residence">Hostel / Residence</label>
                  <input type="text" id="prof-residence" class="form-control" value="${escapeHtml(
                    student.residence
                  )}" />
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:16px;">
                <button type="submit" class="btn btn-primary">Save Contact Details</button>
              </div>
            </form>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Portal Account Security</h3>
              <p class="card-subtitle">Change password (prototype)</p>
            </div>
          </div>
          <div class="card-body">
            <form id="password-change-form" novalidate>
              <div class="form-group" style="margin-bottom:14px;">
                <label class="form-label" for="curr-pass">Current Password</label>
                <input type="password" id="curr-pass" class="form-control" placeholder="Enter current password" />
              </div>
              <div class="form-group" style="margin-bottom:14px;">
                <label class="form-label" for="new-pass">New Password</label>
                <input type="password" id="new-pass" class="form-control" placeholder="Minimum 6 characters" />
              </div>
              <span class="form-error" id="pass-error" style="display:block; margin-bottom:12px;"></span>
              <button type="submit" class="btn btn-navy" style="width:100%;">Update Password</button>
            </form>
          </div>
        </div>
      </div>
    `;

    document.getElementById('profile-update-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('prof-phone').value.trim();
      const residence = document.getElementById('prof-residence').value.trim();

      if (!phone || !residence) {
        global.PortalToast.showToast('Contact number and residence cannot be empty.', 'error');
        return;
      }

      const updated = global.PortalStore.updateStudent({
        ...student,
        phone,
        residence
      });
      session.user = updated;
      global.PortalToast.showToast('Profile contact details updated.', 'success');
      if (typeof onProfileUpdated === 'function') onProfileUpdated();
    });

    document.getElementById('password-change-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const curr = document.getElementById('curr-pass').value;
      const next = document.getElementById('new-pass').value;
      const errEl = document.getElementById('pass-error');

      if (curr !== student.password) {
        errEl.textContent = 'Current password is incorrect.';
        return;
      }
      if (next.length < 6) {
        errEl.textContent = 'New password must be at least 6 characters.';
        return;
      }
      errEl.textContent = '';

      const updated = global.PortalStore.updateStudent({
        ...student,
        password: next
      });
      session.user = updated;
      document.getElementById('password-change-form').reset();
      global.PortalToast.showToast('Password updated successfully.', 'success');
    });
  }

  global.PortalStudentProfile = { renderStudentProfile };
})(window);
