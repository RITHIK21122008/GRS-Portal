(function (global) {
  const KEYS = {
    STUDENTS: 'uniresolve_students_v1',
    ADMINS: 'uniresolve_admins_v1',
    COMPLAINTS: 'uniresolve_complaints_v1',
    NOTIFICATIONS: 'uniresolve_notifications_v1',
    SESSION: 'uniresolve_session_v1'
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function initStore() {
    if (!localStorage.getItem(KEYS.STUDENTS)) {
      writeJson(KEYS.STUDENTS, global.PortalSeed.SEED_STUDENTS);
    }
    if (!localStorage.getItem(KEYS.ADMINS)) {
      writeJson(KEYS.ADMINS, global.PortalSeed.SEED_ADMINS);
    }
    if (!localStorage.getItem(KEYS.COMPLAINTS)) {
      writeJson(KEYS.COMPLAINTS, global.PortalSeed.SEED_COMPLAINTS);
    }
    if (!localStorage.getItem(KEYS.NOTIFICATIONS)) {
      writeJson(KEYS.NOTIFICATIONS, global.PortalSeed.SEED_NOTIFICATIONS);
    }
  }

  function getStudents() {
    return readJson(KEYS.STUDENTS, []);
  }

  function updateStudent(updatedStudent) {
    const students = getStudents().map((s) =>
      s.id === updatedStudent.id ? { ...s, ...updatedStudent } : s
    );
    writeJson(KEYS.STUDENTS, students);
    const session = getSession();
    if (session && session.role === 'student' && session.user.id === updatedStudent.id) {
      setSession({ role: 'student', user: updatedStudent });
    }
    return updatedStudent;
  }

  function getAdmins() {
    return readJson(KEYS.ADMINS, []);
  }

  function updateAdmin(updatedAdmin) {
    const admins = getAdmins().map((a) =>
      a.id === updatedAdmin.id ? { ...a, ...updatedAdmin } : a
    );
    writeJson(KEYS.ADMINS, admins);
    const session = getSession();
    if (session && session.role === 'admin' && session.user.id === updatedAdmin.id) {
      setSession({ role: 'admin', user: updatedAdmin });
    }
    return updatedAdmin;
  }

  function getComplaints() {
    const list = readJson(KEYS.COMPLAINTS, []);
    return list.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  }

  function getComplaintById(id) {
    return getComplaints().find((c) => c.id === id) || null;
  }

  function generateComplaintId() {
    const existing = new Set(getComplaints().map((c) => c.id));
    let nextNum = 1065 + existing.size;
    let candidate = `CMP-2026-${nextNum}`;
    while (existing.has(candidate)) {
      nextNum += 1;
      candidate = `CMP-2026-${nextNum}`;
    }
    return candidate;
  }

  function addComplaint(complaintData) {
    const complaints = getComplaints();
    const now = new Date().toISOString();
    const newComplaint = {
      id: complaintData.id || generateComplaintId(),
      studentId: complaintData.studentId,
      studentName: complaintData.studentName,
      title: complaintData.title,
      category: complaintData.category,
      department: complaintData.department,
      location: complaintData.location || 'Not specified',
      priority: complaintData.priority,
      description: complaintData.description,
      attachment: complaintData.attachment || null,
      status: 'Submitted',
      submittedAt: now,
      lastUpdated: now,
      adminRemarks: 'Awaiting initial review by GRS Desk.',
      history: [
        {
          status: 'Submitted',
          date: now,
          note: 'Complaint registered by student.',
          by: `${complaintData.studentName} (${complaintData.studentId})`
        }
      ]
    };

    complaints.unshift(newComplaint);
    writeJson(KEYS.COMPLAINTS, complaints);

    addNotification({
      recipientId: 'ADMIN',
      title: `New Grievance: ${newComplaint.id}`,
      message: `${newComplaint.studentName} (${newComplaint.studentId}) submitted a ${newComplaint.priority} priority complaint in ${newComplaint.category}.`,
      complaintId: newComplaint.id
    });

    addNotification({
      recipientId: newComplaint.studentId,
      title: `Complaint Registered: ${newComplaint.id}`,
      message: `Your complaint "${newComplaint.title}" has been submitted to ${newComplaint.department}.`,
      complaintId: newComplaint.id
    });

    return newComplaint;
  }

  function updateComplaintByAdmin(complaintId, updates, adminUser) {
    const complaints = getComplaints();
    const now = new Date().toISOString();
    let updatedItem = null;

    const nextList = complaints.map((c) => {
      if (c.id !== complaintId) return c;
      const noteText =
        updates.adminRemarks && updates.adminRemarks.trim()
          ? updates.adminRemarks.trim()
          : `Status updated to ${updates.status} (${updates.department}).`;

      const historyEntry = {
        status: updates.status,
        date: now,
        note: noteText,
        by: `${adminUser.name} (${adminUser.id})`
      };

      updatedItem = {
        ...c,
        department: updates.department,
        status: updates.status,
        adminRemarks: noteText,
        lastUpdated: now,
        history: [...(c.history || []), historyEntry]
      };
      return updatedItem;
    });

    if (updatedItem) {
      writeJson(KEYS.COMPLAINTS, nextList);
      addNotification({
        recipientId: updatedItem.studentId,
        title: `Status Updated: ${updatedItem.id}`,
        message: `Your complaint "${updatedItem.title}" is now ${updatedItem.status}. Remarks: ${updatedItem.adminRemarks}`,
        complaintId: updatedItem.id
      });
    }

    return updatedItem;
  }

  function getNotifications(recipientId) {
    const all = readJson(KEYS.NOTIFICATIONS, []);
    return all
      .filter((n) => n.recipientId === recipientId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  function addNotification({ recipientId, title, message, complaintId }) {
    const all = readJson(KEYS.NOTIFICATIONS, []);
    all.unshift({
      id: `NOTIF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      recipientId,
      title,
      message,
      date: new Date().toISOString(),
      read: false,
      complaintId: complaintId || null
    });
    writeJson(KEYS.NOTIFICATIONS, all);
  }

  function markNotificationRead(notifId) {
    const all = readJson(KEYS.NOTIFICATIONS, []).map((n) =>
      n.id === notifId ? { ...n, read: true } : n
    );
    writeJson(KEYS.NOTIFICATIONS, all);
  }

  function markAllNotificationsRead(recipientId) {
    const all = readJson(KEYS.NOTIFICATIONS, []).map((n) =>
      n.recipientId === recipientId ? { ...n, read: true } : n
    );
    writeJson(KEYS.NOTIFICATIONS, all);
  }

  function getSession() {
    return readJson(KEYS.SESSION, null);
  }

  function setSession(sessionObj) {
    writeJson(KEYS.SESSION, sessionObj);
  }

  function clearSession() {
    localStorage.removeItem(KEYS.SESSION);
  }

  function authenticateStudent(studentId, password) {
    const idClean = (studentId || '').trim();
    const student = getStudents().find(
      (s) => s.id.toLowerCase() === idClean.toLowerCase() && s.password === password
    );
    if (!student) return null;
    const session = { role: 'student', user: student };
    setSession(session);
    return session;
  }

  function authenticateAdmin(adminId, password) {
    const idClean = (adminId || '').trim().toLowerCase();
    const admin = getAdmins().find(
      (a) =>
        (a.id.toLowerCase() === idClean || a.email.toLowerCase() === idClean) &&
        a.password === password
    );
    if (!admin) return null;
    const session = { role: 'admin', user: admin };
    setSession(session);
    return session;
  }

  global.PortalStore = {
    initStore,
    getStudents,
    updateStudent,
    getAdmins,
    updateAdmin,
    getComplaints,
    getComplaintById,
    generateComplaintId,
    addComplaint,
    updateComplaintByAdmin,
    getNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    getSession,
    setSession,
    clearSession,
    authenticateStudent,
    authenticateAdmin
  };
})(window);
