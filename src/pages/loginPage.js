(function (global) {
  let activeTab = 'student';

  function renderLoginPage(onLoginSuccess) {
    const app = document.getElementById('app');
    const isAdmin = activeTab === 'admin';

    app.innerHTML = `
      <div class="auth-page">
        <section class="auth-hero">
          <div class="auth-brand">
            <div class="brand-logo">UC</div>
            <div class="brand-text">
              <span class="brand-title" style="font-size:18px;">UniCare GRS</span>
              <span class="brand-subtitle">University Grievance Redressal System</span>
            </div>
          </div>

          <div class="auth-hero-content">
            <h1>Transparent, Fast &amp; Trackable Student Grievance Redressal</h1>
            <p>
              Submit academic, hostel, IT, examination, or campus grievances online and track every resolution stage in real time.
            </p>
            <div class="auth-features">
              <div class="auth-feature-item">
                <strong>1. Instant Ticket ID:</strong> Auto-generated complaint IDs with department routing.
              </div>
              <div class="auth-feature-item">
                <strong>2. Live Progress Timeline:</strong> Track Submitted, Under Review, In Progress &amp; Resolved stages.
              </div>
              <div class="auth-feature-item">
                <strong>3. Direct GRS Coordination:</strong> Seamless updates between students and university redressal officers.
              </div>
            </div>
          </div>

          <div class="auth-hero-footer">
            UniCare GRS Academic Portal &bull; Prototype Build &bull; LocalStorage Synced
          </div>
        </section>

        <section class="auth-form-panel">
          <div class="auth-card">
            <div class="auth-tabs" role="tablist">
              <button type="button" class="auth-tab ${!isAdmin ? 'active' : ''}" id="tab-student">
                Student Login
              </button>
              <button type="button" class="auth-tab ${isAdmin ? 'active' : ''}" id="tab-admin">
                Administrator Login
              </button>
            </div>

            <h2>${isAdmin ? 'Administrator Sign In' : 'Student Portal Sign In'}</h2>
            <p class="auth-sub">
              ${
                isAdmin
                  ? 'Access the Central GRS Desk to review, assign, and resolve grievances.'
                  : 'Use your University Registration ID and password to manage complaints.'
              }
            </p>

            <form id="login-form" novalidate>
              <div class="form-group" style="margin-bottom:14px;">
                <label class="form-label" for="login-id">
                  ${isAdmin ? 'Administrator ID or Email' : 'Student Registration ID'} <span class="req">*</span>
                </label>
                <input
                  type="text"
                  id="login-id"
                  class="form-control"
                  placeholder="${isAdmin ? 'e.g. ADMIN01' : 'e.g. 12204511'}"
                  autocomplete="username"
                />
              </div>

              <div class="form-group" style="margin-bottom:8px;">
                <label class="form-label" for="login-password">
                  Password <span class="req">*</span>
                </label>
                <input
                  type="password"
                  id="login-password"
                  class="form-control"
                  placeholder="Enter your password"
                  autocomplete="current-password"
                />
              </div>

              <div class="auth-actions-row">
                <span class="form-error" id="login-error"></span>
                <button type="button" class="link-btn" id="forgot-password-btn">
                  Forgot password?
                </button>
              </div>

              <button type="submit" class="btn btn-navy" style="width:100%; padding:11px;">
                ${isAdmin ? 'Sign In as Administrator' : 'Sign In to Student Portal'}
              </button>
            </form>

            <div class="demo-box">
              <div class="demo-box-title">Quick Demo Credentials (Click to Fill)</div>
              <div class="demo-creds-list">
                ${
                  isAdmin
                    ? `
                  <button type="button" class="demo-cred-btn" data-id="ADMIN01" data-pass="admin123">
                    <span><strong>ADMIN01</strong> &bull; Dr. Kavita Rao</span>
                    <span style="color:var(--accent-600); font-weight:600;">Use</span>
                  </button>
                  <button type="button" class="demo-cred-btn" data-id="ADMIN02" data-pass="admin123">
                    <span><strong>ADMIN02</strong> &bull; Mr. Sanjay Kulkarni</span>
                    <span style="color:var(--accent-600); font-weight:600;">Use</span>
                  </button>
                `
                    : `
                  <button type="button" class="demo-cred-btn" data-id="12204511" data-pass="student123">
                    <span><strong>12204511</strong> &bull; Aarav Sharma (5 Complaints)</span>
                    <span style="color:var(--accent-600); font-weight:600;">Use</span>
                  </button>
                  <button type="button" class="demo-cred-btn" data-id="12208934" data-pass="student123">
                    <span><strong>12208934</strong> &bull; Priya Verma</span>
                    <span style="color:var(--accent-600); font-weight:600;">Use</span>
                  </button>
                `
                }
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    document.getElementById('tab-student').addEventListener('click', () => {
      activeTab = 'student';
      renderLoginPage(onLoginSuccess);
    });

    document.getElementById('tab-admin').addEventListener('click', () => {
      activeTab = 'admin';
      renderLoginPage(onLoginSuccess);
    });

    document.querySelectorAll('.demo-cred-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('login-id').value = btn.dataset.id;
        document.getElementById('login-password').value = btn.dataset.pass;
        document.getElementById('login-error').textContent = '';
      });
    });

    document.getElementById('forgot-password-btn').addEventListener('click', () => {
      const idVal = document.getElementById('login-id').value.trim();
      global.PortalToast.showToast(
        idVal
          ? `Password reset link sent to university email for ${idVal} (Prototype).`
          : 'Enter your ID first, or use the demo credentials below (Prototype).',
        'info'
      );
    });

    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('login-id').value.trim();
      const password = document.getElementById('login-password').value;
      const errEl = document.getElementById('login-error');

      if (!id || !password) {
        errEl.textContent = 'Please enter both ID and password.';
        return;
      }

      const session = isAdmin
        ? global.PortalStore.authenticateAdmin(id, password)
        : global.PortalStore.authenticateStudent(id, password);

      if (!session) {
        errEl.textContent = 'Invalid credentials. Try the demo credentials below.';
        return;
      }

      errEl.textContent = '';
      global.PortalToast.showToast(`Welcome back, ${session.user.name}!`, 'success');
      onLoginSuccess(session);
    });
  }

  global.PortalLoginPage = { renderLoginPage };
})(window);
