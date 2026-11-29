(function (global) {
  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function openComplaintModal(complaintId, session, onUpdated) {
    const complaint = global.PortalStore.getComplaintById(complaintId);
    if (!complaint) return;

    const {
      escapeHtml,
      formatDateTime,
      renderStatusBadge,
      renderPriorityBadge
    } = global.PortalHelpers;
    const { DEPARTMENTS, STATUSES } = global.PortalSeed;
    const isAdmin = session.role === 'admin';

    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="modal-backdrop" id="complaint-modal-backdrop">
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <div class="modal-header">
            <div>
              <h3>Complaint Tracking — ${escapeHtml(complaint.id)}</h3>
            </div>
            <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close">&times;</button>
          </div>
          <div class="modal-body">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:12px;">
              <div>
                <h4 style="margin:0 0 6px; font-size:17px; color:var(--navy-900);">${escapeHtml(
                  complaint.title
                )}</h4>
                <div style="font-size:12.5px; color:var(--text-muted);">
                  Submitted by <strong>${escapeHtml(complaint.studentName)}</strong> (${escapeHtml(
      complaint.studentId
    )})
                </div>
              </div>
              <div style="display:flex; gap:8px; align-items:center;">
                ${renderPriorityBadge(complaint.priority)}
                ${renderStatusBadge(complaint.status)}
              </div>
            </div>

            ${global.PortalTimeline.renderTimeline(complaint.status)}

            <div class="detail-grid">
              <div class="detail-item">
                <label>Complaint ID</label>
                <span>${escapeHtml(complaint.id)}</span>
              </div>
              <div class="detail-item">
                <label>Category</label>
                <span>${escapeHtml(complaint.category)}</span>
              </div>
              <div class="detail-item">
                <label>Assigned Department</label>
                <span>${escapeHtml(complaint.department)}</span>
              </div>
              <div class="detail-item">
                <label>Location</label>
                <span>${escapeHtml(complaint.location || 'Not specified')}</span>
              </div>
              <div class="detail-item">
                <label>Submission Date</label>
                <span>${escapeHtml(formatDateTime(complaint.submittedAt))}</span>
              </div>
              <div class="detail-item">
                <label>Last Updated</label>
                <span>${escapeHtml(formatDateTime(complaint.lastUpdated))}</span>
              </div>
            </div>

            <div style="margin-bottom:16px;">
              <div class="form-label" style="margin-bottom:6px;">Complaint Description</div>
              <div style="padding:12px 14px; background:var(--bg-subtle); border:1px solid var(--border-color); border-radius:8px; color:var(--text-primary);">
                ${escapeHtml(complaint.description)}
              </div>
            </div>

            ${
              complaint.attachment
                ? `<div style="margin-bottom:16px; font-size:13px;">
                    <strong>Attachment:</strong>
                    <span class="badge prio-medium">${escapeHtml(
                      complaint.attachment.name
                    )} (${escapeHtml(complaint.attachment.size)})</span>
                   </div>`
                : ''
            }

            <div style="margin-bottom:20px;">
              <div class="form-label" style="margin-bottom:6px;">Admin Remarks &amp; Resolution Details</div>
              <div style="padding:12px 14px; background:${
                complaint.status === 'Rejected' ? '#fef2f2' : '#eff6ff'
              }; border:1px solid ${
      complaint.status === 'Rejected' ? '#fecaca' : '#bfdbfe'
    }; border-radius:8px; color:var(--navy-900);">
                ${escapeHtml(complaint.adminRemarks || 'No remarks added yet.')}
              </div>
            </div>

            ${
              isAdmin
                ? `
              <form id="admin-update-form" style="border-top:1px solid var(--border-color); padding-top:18px; margin-bottom:20px;">
                <h4 style="margin:0 0 12px; color:var(--navy-900);">Update Complaint Progress</h4>
                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label" for="admin-dept-select">Assign Department</label>
                    <select id="admin-dept-select" class="form-control">
                      ${DEPARTMENTS.map(
                        (d) =>
                          `<option value="${escapeHtml(d)}" ${
                            d === complaint.department ? 'selected' : ''
                          }>${escapeHtml(d)}</option>`
                      ).join('')}
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="admin-status-select">Complaint Status</label>
                    <select id="admin-status-select" class="form-control">
                      ${STATUSES.map(
                        (s) =>
                          `<option value="${escapeHtml(s)}" ${
                            s === complaint.status ? 'selected' : ''
                          }>${escapeHtml(s)}</option>`
                      ).join('')}
                    </select>
                  </div>
                  <div class="form-group full-width">
                    <label class="form-label" for="admin-remarks-input">
                      Remarks / Resolution Notes <span class="req" id="remarks-req-star">*</span>
                    </label>
                    <textarea id="admin-remarks-input" class="form-control" rows="3" placeholder="Enter action taken, department notes, or rejection explanation...">${escapeHtml(
                      complaint.adminRemarks || ''
                    )}</textarea>
                    <span class="form-error" id="admin-remarks-error"></span>
                  </div>
                </div>
                <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:14px;">
                  <button type="button" class="btn btn-outline" id="modal-cancel-btn">Close</button>
                  <button type="submit" class="btn btn-primary">Save &amp; Update Status</button>
                </div>
              </form>
            `
                : ''
            }

            <div>
              <div class="form-label" style="margin-bottom:10px;">Status History &amp; Activity Log</div>
              <div class="activity-list">
                ${(complaint.history || [])
                  .slice()
                  .reverse()
                  .map(
                    (item) => `
                  <div class="activity-item">
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                      ${renderStatusBadge(item.status)}
                      <span style="font-size:12px; color:var(--text-muted);">${escapeHtml(
                        formatDateTime(item.date)
                      )}</span>
                    </div>
                    <div style="font-size:13px; margin-top:4px; color:var(--text-primary);">${escapeHtml(
                      item.note
                    )}</div>
                    <div style="font-size:11.5px; color:var(--text-muted);">Updated by: ${escapeHtml(
                      item.by
                    )}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('complaint-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'complaint-modal-backdrop') closeModal();
    });

    const cancelBtn = document.getElementById('modal-cancel-btn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    const adminForm = document.getElementById('admin-update-form');
    if (adminForm) {
      adminForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const department = document.getElementById('admin-dept-select').value;
        const status = document.getElementById('admin-status-select').value;
        const remarks = document.getElementById('admin-remarks-input').value.trim();
        const errEl = document.getElementById('admin-remarks-error');

        if (status === 'Rejected' && remarks.length < 10) {
          errEl.textContent =
            'Please provide a clear explanation (at least 10 characters) when rejecting a complaint.';
          return;
        }
        errEl.textContent = '';

        global.PortalStore.updateComplaintByAdmin(
          complaint.id,
          { department, status, adminRemarks: remarks },
          session.user
        );

        closeModal();
        global.PortalToast.showToast(
          `Complaint ${complaint.id} updated to "${status}".`,
          'success'
        );
        if (typeof onUpdated === 'function') onUpdated();
      });
    }
  }

  global.PortalModal = { openComplaintModal, closeModal };
})(window);
