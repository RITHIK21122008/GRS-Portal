(function (global) {
  function renderRegisterComplaint(container, session, navigate) {
    const { escapeHtml, formatFileSize } = global.PortalHelpers;
    const { CATEGORIES, DEPARTMENTS, PRIORITIES } = global.PortalSeed;
    const nextId = global.PortalStore.generateComplaintId();

    let currentStep = 1;
    const formState = {
      title: '',
      category: '',
      department: '',
      priority: 'Medium',
      location: '',
      contactMode: 'Portal & Email',
      description: '',
      attachment: null
    };

    function renderWizard() {
      container.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Lodge a New Grievance (GRS Guided Submission)</h3>
              <p class="card-subtitle">Complete the 3 quick steps below to route your concern to the right university desk.</p>
            </div>
            <span class="badge status-submitted">Ticket Preview: ${escapeHtml(nextId)}</span>
          </div>

          <div class="card-body">
            <div id="submit-success-banner" style="display:none; margin-bottom:20px; padding:16px 18px; border-radius:10px; background:#dcfce7; border:1px solid #86efac; color:#14532d;"></div>

            <div class="wizard-steps-bar" role="tablist" aria-label="Registration Steps">
              <div class="wizard-step-pill ${currentStep === 1 ? 'active' : currentStep > 1 ? 'done' : ''}">
                <span class="wizard-step-num">${currentStep > 1 ? '✓' : '1'}</span>
                <span>1. Classification &amp; Routing</span>
              </div>
              <div class="wizard-step-pill ${currentStep === 2 ? 'active' : currentStep > 2 ? 'done' : ''}">
                <span class="wizard-step-num">${currentStep > 2 ? '✓' : '2'}</span>
                <span>2. Details &amp; Evidence</span>
              </div>
              <div class="wizard-step-pill ${currentStep === 3 ? 'active' : ''}">
                <span class="wizard-step-num">3</span>
                <span>3. Review &amp; Submit</span>
              </div>
            </div>

            ${currentStep === 1 ? renderStep1() : ''}
            ${currentStep === 2 ? renderStep2() : ''}
            ${currentStep === 3 ? renderStep3() : ''}
          </div>
        </div>
      `;

      bindStepEvents();
    }

    function renderStep1() {
      return `
        <form id="wizard-step1-form" novalidate>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="cmp-id">Complaint ID (Auto-Generated)</label>
              <input type="text" id="cmp-id" class="form-control" value="${escapeHtml(nextId)}" readonly />
            </div>

            <div class="form-group">
              <label class="form-label" for="cmp-category">Grievance Category <span class="req">*</span></label>
              <select id="cmp-category" class="form-control">
                <option value="">Select Category</option>
                ${CATEGORIES.map(
                  (cat) =>
                    `<option value="${escapeHtml(cat)}" ${
                      formState.category === cat ? 'selected' : ''
                    }>${escapeHtml(cat)}</option>`
                ).join('')}
              </select>
              <span class="form-error" id="err-category"></span>
            </div>

            <div class="form-group full-width">
              <label class="form-label" for="cmp-title">Grievance Subject / Title <span class="req">*</span></label>
              <input
                type="text"
                id="cmp-title"
                class="form-control"
                value="${escapeHtml(formState.title)}"
                placeholder="Brief summary (e.g., Hostel Wi-Fi outage in BH-3 4th Floor)"
                maxlength="120"
              />
              <span class="form-error" id="err-title"></span>
            </div>

            <div class="form-group full-width">
              <label class="form-label" for="cmp-department">Target Redressal Department <span class="req">*</span></label>
              <select id="cmp-department" class="form-control">
                <option value="">Select Concerned Department</option>
                ${DEPARTMENTS.map(
                  (dept) =>
                    `<option value="${escapeHtml(dept)}" ${
                      formState.department === dept ? 'selected' : ''
                    }>${escapeHtml(dept)}</option>`
                ).join('')}
              </select>
              <span class="form-error" id="err-department"></span>
            </div>

            <div class="form-group full-width">
              <label class="form-label">Select Urgency / Priority Level <span class="req">*</span></label>
              <div class="priority-pills" id="priority-pills">
                ${PRIORITIES.map(
                  (p) => `
                  <button
                    type="button"
                    class="prio-pill-btn ${formState.priority === p ? 'selected' : ''}"
                    data-prio="${escapeHtml(p)}"
                  >
                    ${escapeHtml(p)}
                  </button>
                `
                ).join('')}
              </div>
              <span class="form-error" id="err-priority"></span>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-top:24px; padding-top:18px; border-top:1px solid var(--border-color);">
            <button type="button" class="btn btn-outline" id="cancel-register-btn">Back to Dashboard</button>
            <button type="submit" class="btn btn-primary">Continue to Details &rarr;</button>
          </div>
        </form>
      `;
    }

    function renderStep2() {
      return `
        <form id="wizard-step2-form" novalidate>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="cmp-location">Campus Location (Block / Hostel / Lab)</label>
              <input
                type="text"
                id="cmp-location"
                class="form-control"
                value="${escapeHtml(formState.location)}"
                placeholder="e.g., Block 34 Room 205 or BH-3"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="cmp-contact-mode">Preferred Follow-up Mode</label>
              <select id="cmp-contact-mode" class="form-control">
                ${['Portal & Email', 'Phone Call', 'In-Person Meeting'].map(
                  (m) =>
                    `<option value="${escapeHtml(m)}" ${
                      formState.contactMode === m ? 'selected' : ''
                    }>${escapeHtml(m)}</option>`
                ).join('')}
              </select>
            </div>

            <div class="form-group full-width">
              <label class="form-label" for="cmp-description">Detailed Description <span class="req">*</span></label>
              <textarea
                id="cmp-description"
                class="form-control"
                rows="5"
                placeholder="Explain what happened, relevant dates, transaction/roll references, and what resolution you expect..."
              >${escapeHtml(formState.description)}</textarea>
              <span class="form-error" id="err-description"></span>
            </div>

            <div class="form-group full-width">
              <label class="form-label" for="cmp-attachment">Supporting Evidence / Document (Prototype — Optional)</label>
              <div class="file-drop">
                <div>
                  <input type="file" id="cmp-attachment" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" />
                  <div id="attachment-preview" style="font-size:12px; color:var(--text-muted); margin-top:6px;">
                    ${
                      formState.attachment
                        ? `Selected: ${escapeHtml(formState.attachment.name)} (${escapeHtml(
                            formState.attachment.size
                          )})`
                        : 'No file selected. Accepted: PDF, PNG, JPG, DOCX.'
                    }
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-outline btn-sm"
                  id="clear-file-btn"
                  style="display:${formState.attachment ? 'inline-flex' : 'none'};"
                >
                  Remove File
                </button>
              </div>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-top:24px; padding-top:18px; border-top:1px solid var(--border-color);">
            <button type="button" class="btn btn-outline" id="step2-back-btn">&larr; Previous Step</button>
            <button type="submit" class="btn btn-primary">Review Grievance &rarr;</button>
          </div>
        </form>
      `;
    }

    function renderStep3() {
      return `
        <div>
          <div style="margin-bottom:16px; padding:14px 16px; border-radius:10px; background:var(--accent-50); border:1px solid var(--accent-100); color:var(--navy-900); font-size:13px;">
            Please verify your grievance details below before submitting to the <strong>GRS Redressal Desk</strong>.
          </div>

          <div class="detail-grid">
            <div class="detail-item">
              <label>Ticket ID</label>
              <span>${escapeHtml(nextId)}</span>
            </div>
            <div class="detail-item">
              <label>Category</label>
              <span>${escapeHtml(formState.category)}</span>
            </div>
            <div class="detail-item">
              <label>Department</label>
              <span>${escapeHtml(formState.department)}</span>
            </div>
            <div class="detail-item">
              <label>Priority</label>
              <span>${escapeHtml(formState.priority)}</span>
            </div>
            <div class="detail-item">
              <label>Location</label>
              <span>${escapeHtml(formState.location || 'Campus / General')}</span>
            </div>
            <div class="detail-item">
              <label>Follow-up Mode</label>
              <span>${escapeHtml(formState.contactMode)}</span>
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <div class="form-label" style="margin-bottom:4px;">Grievance Title</div>
            <div style="font-weight:600; color:var(--navy-900);">${escapeHtml(formState.title)}</div>
          </div>

          <div style="margin-bottom:14px;">
            <div class="form-label" style="margin-bottom:4px;">Description</div>
            <div style="padding:12px 14px; background:var(--bg-subtle); border:1px solid var(--border-color); border-radius:8px;">
              ${escapeHtml(formState.description)}
            </div>
          </div>

          <div style="margin-bottom:18px; font-size:13px;">
            <strong>Attachment:</strong>
            ${
              formState.attachment
                ? `<span class="badge prio-medium">${escapeHtml(
                    formState.attachment.name
                  )} (${escapeHtml(formState.attachment.size)})</span>`
                : '<span style="color:var(--text-muted);">None attached</span>'
            }
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-top:24px; padding-top:18px; border-top:1px solid var(--border-color);">
            <button type="button" class="btn btn-outline" id="step3-back-btn">&larr; Edit Details</button>
            <button type="button" class="btn btn-primary" id="final-submit-btn">Submit Grievance Now</button>
          </div>
        </div>
      `;
    }

    function bindStepEvents() {
      if (currentStep === 1) {
        document.getElementById('cancel-register-btn').addEventListener('click', () => {
          navigate('student-dashboard');
        });

        document.querySelectorAll('.prio-pill-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            formState.priority = btn.dataset.prio;
            document.querySelectorAll('.prio-pill-btn').forEach((b) => b.classList.remove('selected'));
            btn.classList.add('selected');
            document.getElementById('err-priority').textContent = '';
          });
        });

        document.getElementById('wizard-step1-form').addEventListener('submit', (e) => {
          e.preventDefault();
          formState.title = document.getElementById('cmp-title').value.trim();
          formState.category = document.getElementById('cmp-category').value;
          formState.department = document.getElementById('cmp-department').value;

          const errTitle =
            formState.title.length < 6 ? 'Please enter a descriptive title (at least 6 characters).' : '';
          const errCat = !formState.category ? 'Please select a grievance category.' : '';
          const errDept = !formState.department ? 'Please select a target department.' : '';
          const errPrio = !formState.priority ? 'Please select a priority level.' : '';

          document.getElementById('err-title').textContent = errTitle;
          document.getElementById('err-category').textContent = errCat;
          document.getElementById('err-department').textContent = errDept;
          document.getElementById('err-priority').textContent = errPrio;

          if (errTitle || errCat || errDept || errPrio) {
            global.PortalToast.showToast('Please complete all required fields in Step 1.', 'error');
            return;
          }

          currentStep = 2;
          renderWizard();
        });
      } else if (currentStep === 2) {
        const fileInput = document.getElementById('cmp-attachment');
        const filePreview = document.getElementById('attachment-preview');
        const clearFileBtn = document.getElementById('clear-file-btn');

        fileInput.addEventListener('change', () => {
          const file = fileInput.files && fileInput.files[0];
          if (file) {
            formState.attachment = {
              name: file.name,
              size: formatFileSize(file.size)
            };
            filePreview.textContent = `Selected: ${formState.attachment.name} (${formState.attachment.size})`;
            clearFileBtn.style.display = 'inline-flex';
          }
        });

        clearFileBtn.addEventListener('click', () => {
          fileInput.value = '';
          formState.attachment = null;
          filePreview.textContent = 'No file selected. Accepted: PDF, PNG, JPG, DOCX.';
          clearFileBtn.style.display = 'none';
        });

        document.getElementById('step2-back-btn').addEventListener('click', () => {
          formState.location = document.getElementById('cmp-location').value.trim();
          formState.contactMode = document.getElementById('cmp-contact-mode').value;
          formState.description = document.getElementById('cmp-description').value.trim();
          currentStep = 1;
          renderWizard();
        });

        document.getElementById('wizard-step2-form').addEventListener('submit', (e) => {
          e.preventDefault();
          formState.location = document.getElementById('cmp-location').value.trim();
          formState.contactMode = document.getElementById('cmp-contact-mode').value;
          formState.description = document.getElementById('cmp-description').value.trim();

          const errDesc =
            formState.description.length < 15
              ? 'Please provide at least 15 characters describing your grievance.'
              : '';
          document.getElementById('err-description').textContent = errDesc;

          if (errDesc) {
            global.PortalToast.showToast('Please enter a detailed description.', 'error');
            return;
          }

          currentStep = 3;
          renderWizard();
        });
      } else if (currentStep === 3) {
        document.getElementById('step3-back-btn').addEventListener('click', () => {
          currentStep = 2;
          renderWizard();
        });

        document.getElementById('final-submit-btn').addEventListener('click', () => {
          const created = global.PortalStore.addComplaint({
            id: global.PortalStore.generateComplaintId(),
            studentId: session.user.id,
            studentName: session.user.name,
            title: formState.title,
            category: formState.category,
            department: formState.department,
            location: formState.location || 'Campus / General',
            priority: formState.priority,
            description: `${formState.description}\n\n[Preferred Follow-up: ${formState.contactMode}]`,
            attachment: formState.attachment
          });

          global.PortalToast.showToast(`Complaint ${created.id} submitted successfully!`, 'success');

          // Reset wizard and show confirmation banner
          currentStep = 1;
          formState.title = '';
          formState.category = '';
          formState.department = '';
          formState.priority = 'Medium';
          formState.location = '';
          formState.description = '';
          formState.attachment = null;
          renderWizard();

          const banner = document.getElementById('submit-success-banner');
          banner.style.display = 'block';
          banner.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <div>
                <strong>Grievance Submitted Successfully!</strong><br/>
                Your unique Complaint ID is <strong>${escapeHtml(created.id)}</strong>. It has been routed to <strong>${escapeHtml(
            created.department
          )}</strong>.
              </div>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn btn-navy btn-sm" id="success-track-btn">Track Now</button>
                <button type="button" class="btn btn-outline btn-sm" id="success-history-btn">View My Complaints</button>
              </div>
            </div>
          `;

          document.getElementById('success-track-btn').addEventListener('click', () => {
            global.PortalModal.openComplaintModal(created.id, session, () => {
              navigate('my-complaints');
            });
          });

          document.getElementById('success-history-btn').addEventListener('click', () => {
            navigate('my-complaints');
          });
        });
      }
    }

    renderWizard();
  }

  global.PortalRegisterComplaint = { renderRegisterComplaint };
})(window);
