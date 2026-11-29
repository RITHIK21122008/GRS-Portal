(function (global) {
  const ROUTE_META = {
    'student-dashboard': {
      title: 'Student Dashboard',
      subtitle: 'Overview of your grievances and recent GRS activity'
    },
    'register-complaint': {
      title: 'Register a Complaint',
      subtitle: 'Submit a new grievance to the concerned university department'
    },
    'my-complaints': {
      title: 'My Complaints',
      subtitle: 'Search, filter, and track progress of all your submitted grievances'
    },
    'student-profile': {
      title: 'Student Profile',
      subtitle: 'Manage your contact details and portal security'
    },
    notifications: {
      title: 'Recent Complaint Activity & Notifications',
      subtitle: 'Full recent complaint activity, status updates, and grievance alerts'
    },
    'admin-dashboard': {
      title: 'Administrator Dashboard',
      subtitle: 'Central Grievance Redressal overview and department queue'
    },
    'admin-complaints': {
      title: 'Manage Complaints',
      subtitle: 'Review, assign departments, update progress, and resolve grievances'
    },
    'admin-categories': {
      title: 'Grievances by Category',
      subtitle: 'Category-wise breakdown and filtered grievance queue'
    },
    'admin-profile': {
      title: 'Administrator Profile',
      subtitle: 'Manage your GRS officer details and portal security'
    }
  };

  let activeRoute = null;

  function getUnreadCount(session) {
    const recipientId = session.role === 'admin' ? 'ADMIN' : session.user.id;
    return global.PortalStore.getNotifications(recipientId).filter((n) => !n.read).length;
  }

  function renderPortal() {
    const session = global.PortalStore.getSession();
    if (!session) {
      activeRoute = null;
      global.PortalLoginPage.renderLoginPage((newSession) => {
        activeRoute =
          newSession.role === 'admin' ? 'admin-dashboard' : 'student-dashboard';
        renderPortal();
      });
      return;
    }

    const defaultRoute =
      session.role === 'admin' ? 'admin-dashboard' : 'student-dashboard';
    if (!activeRoute || !ROUTE_META[activeRoute]) {
      activeRoute = defaultRoute;
    }

    // Enforce role separation between student and admin routes
    if (session.role === 'student' && activeRoute.startsWith('admin-')) {
      activeRoute = 'student-dashboard';
    }
    if (session.role === 'admin' && activeRoute.startsWith('student-')) {
      activeRoute = 'admin-dashboard';
    }

    const unreadCount = getUnreadCount(session);
    const meta = ROUTE_META[activeRoute];

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="portal-shell">
        ${global.PortalSidebar.renderSidebar({
          role: session.role,
          activeRoute,
          unreadCount
        })}
        <div class="main-wrapper">
          ${global.PortalTopbar.renderTopbar({
            title: meta.title,
            subtitle: meta.subtitle,
            session,
            unreadCount
          })}
          <main class="page-content" id="page-content"></main>
        </div>
      </div>
    `;

    bindShellEvents(session);
    renderActivePage(session);
  }

  function navigate(route) {
    activeRoute = route;
    renderPortal();
  }

  function bindShellEvents(session) {
    const sidebar = document.getElementById('portal-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const mobileBtn = document.getElementById('mobile-menu-btn');

    function closeMobileSidebar() {
      if (sidebar) sidebar.classList.remove('open');
      if (backdrop) backdrop.classList.remove('open');
    }

    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('open');
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeMobileSidebar);
    }

    document.querySelectorAll('.nav-item[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeMobileSidebar();
        navigate(btn.dataset.route);
      });
    });

    document.getElementById('topbar-notif-btn').addEventListener('click', () => {
      navigate('notifications');
    });

    document.getElementById('topbar-profile-btn').addEventListener('click', () => {
      navigate(session.role === 'admin' ? 'admin-profile' : 'student-profile');
    });

    document.getElementById('sidebar-logout-btn').addEventListener('click', () => {
      global.PortalStore.clearSession();
      global.PortalToast.showToast('You have been signed out.', 'info');
      renderPortal();
    });
  }

  function renderActivePage(session) {
    const container = document.getElementById('page-content');
    if (!container) return;

    switch (activeRoute) {
      case 'student-dashboard':
        global.PortalStudentDashboard.renderStudentDashboard(container, session, navigate);
        break;
      case 'register-complaint':
        global.PortalRegisterComplaint.renderRegisterComplaint(container, session, navigate);
        break;
      case 'my-complaints':
        global.PortalMyComplaints.renderMyComplaints(container, session, navigate);
        break;
      case 'student-profile':
        global.PortalStudentProfile.renderStudentProfile(container, session, renderPortal);
        break;
      case 'notifications':
        global.PortalNotificationsPage.renderNotificationsPage(container, session, renderPortal);
        break;
      case 'admin-dashboard':
        global.PortalAdminDashboard.renderAdminDashboard(container, session, navigate);
        break;
      case 'admin-complaints':
        global.PortalAdminComplaints.renderAdminComplaints(container, session, renderPortal);
        break;
      case 'admin-categories':
        global.PortalAdminCategories.renderAdminCategories(container, session, renderPortal);
        break;
      case 'admin-profile':
        global.PortalAdminProfile.renderAdminProfile(container, session, renderPortal);
        break;
      default:
        navigate(session.role === 'admin' ? 'admin-dashboard' : 'student-dashboard');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    global.PortalStore.initStore();
    renderPortal();
  });
})(window);
