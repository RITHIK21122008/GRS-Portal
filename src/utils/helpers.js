(function (global) {
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(isoString) {
    if (!isoString) return '—';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  function formatDateTime(isoString) {
    if (!isoString) return '—';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function getStatusClass(status) {
    switch (status) {
      case 'Submitted':
        return 'status-submitted';
      case 'Under Review':
        return 'status-under-review';
      case 'In Progress':
        return 'status-in-progress';
      case 'Resolved':
        return 'status-resolved';
      case 'Rejected':
        return 'status-rejected';
      default:
        return 'status-submitted';
    }
  }

  function getPriorityClass(priority) {
    switch (priority) {
      case 'Low':
        return 'prio-low';
      case 'Medium':
        return 'prio-medium';
      case 'High':
        return 'prio-high';
      case 'Urgent':
        return 'prio-urgent';
      default:
        return 'prio-low';
    }
  }

  function renderStatusBadge(status) {
    return `<span class="badge ${getStatusClass(status)}"><span class="badge-dot"></span>${escapeHtml(
      status
    )}</span>`;
  }

  function renderPriorityBadge(priority) {
    return `<span class="badge ${getPriorityClass(priority)}">${escapeHtml(priority)}</span>`;
  }

  function getInitials(name) {
    if (!name) return 'U';
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  function formatFileSize(bytes) {
    if (!bytes) return '0 KB';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  global.PortalHelpers = {
    escapeHtml,
    formatDate,
    formatDateTime,
    getStatusClass,
    getPriorityClass,
    renderStatusBadge,
    renderPriorityBadge,
    getInitials,
    formatFileSize
  };
})(window);
