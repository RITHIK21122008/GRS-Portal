(function (global) {
  const STANDARD_STEPS = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];

  function renderTimeline(status) {
    if (status === 'Rejected') {
      const steps = ['Submitted', 'Under Review', 'Rejected'];
      return `
        <div class="progress-stepper" aria-label="Complaint Progress">
          ${steps
            .map((step, idx) => {
              const isRejectedStep = step === 'Rejected';
              const cls = isRejectedStep ? 'rejected' : 'done';
              const icon = isRejectedStep ? '✕' : '✓';
              return `
                <div class="step-item ${cls}">
                  <div class="step-circle">${icon}</div>
                  <div class="step-title">${step}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    const activeIdx = STANDARD_STEPS.indexOf(status);
    const currentIdx = activeIdx === -1 ? 0 : activeIdx;

    return `
      <div class="progress-stepper" aria-label="Complaint Progress">
        ${STANDARD_STEPS.map((step, idx) => {
          let cls = '';
          let symbol = idx + 1;
          if (idx < currentIdx || (step === 'Resolved' && currentIdx === 3)) {
            cls = 'done';
            symbol = '✓';
          } else if (idx === currentIdx) {
            cls = 'active';
            symbol = idx + 1;
          }
          return `
            <div class="step-item ${cls}">
              <div class="step-circle">${symbol}</div>
              <div class="step-title">${step}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  global.PortalTimeline = { renderTimeline };
})(window);
