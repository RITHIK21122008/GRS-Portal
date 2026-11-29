(function (global) {
  const CATEGORIES = [
    'Academic & Curriculum',
    'Examination & Evaluation',
    'Hostel & Mess',
    'IT & Portal Services',
    'Accounts & Scholarship',
    'Campus Infrastructure',
    'Library & Labs',
    'Transport & Security'
  ];

  const DEPARTMENTS = [
    'Academic Affairs',
    'Examination Cell',
    'Hostel Administration',
    'IT & Network Services',
    'Accounts & Finance',
    'Estate & Maintenance',
    'Central Library',
    'Campus Security & Transport'
  ];

  const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];

  const STATUSES = [
    'Submitted',
    'Under Review',
    'In Progress',
    'Resolved',
    'Rejected'
  ];

  const SEED_STUDENTS = [
    {
      id: '12204511',
      password: 'student123',
      name: 'Aarav Sharma',
      email: 'aarav.12204511@university.edu',
      program: 'B.Tech Computer Science & Engineering',
      semester: '6th Semester',
      phone: '+91 98765 43210',
      residence: 'Boys Hostel BH-3, Room 412',
      mentor: 'Dr. R. K. Bansal'
    },
    {
      id: '12208934',
      password: 'student123',
      name: 'Priya Verma',
      email: 'priya.12208934@university.edu',
      program: 'MBA (Business Analytics)',
      semester: '3rd Semester',
      phone: '+91 98123 77890',
      residence: 'Girls Hostel GH-2, Room 208',
      mentor: 'Prof. Ananya Iyer'
    },
    {
      id: '12301105',
      password: 'student123',
      name: 'Rohan Mehta',
      email: 'rohan.12301105@university.edu',
      program: 'B.Sc Information Technology',
      semester: '4th Semester',
      phone: '+91 99100 55432',
      residence: 'Day Scholar (Route 07)',
      mentor: 'Prof. Vikram Joshi'
    }
  ];

  const SEED_ADMINS = [
    {
      id: 'ADMIN01',
      password: 'admin123',
      name: 'Dr. Kavita Rao',
      designation: 'Chief Grievance Redressal Officer',
      department: 'Central GRS Desk',
      email: 'grievance.officer@university.edu'
    },
    {
      id: 'ADMIN02',
      password: 'admin123',
      name: 'Mr. Sanjay Kulkarni',
      designation: 'Deputy Registrar (Student Welfare)',
      department: 'Student Welfare & Administration',
      email: 'welfare.admin@university.edu'
    }
  ];

  const SEED_COMPLAINTS = [
    {
      id: 'CMP-2026-1042',
      studentId: '12204511',
      studentName: 'Aarav Sharma',
      title: 'Wi-Fi Connectivity Drop in Boys Hostel BH-3 (4th Floor)',
      category: 'IT & Portal Services',
      department: 'IT & Network Services',
      location: 'BH-3, 4th Floor Wing B',
      priority: 'High',
      description:
        'Campus Wi-Fi access point AP-BH3-402 disconnects every 15 minutes during evening hours, affecting online assignment submissions and lab work.',
      attachment: { name: 'wifi-speedtest-log.png', size: '248 KB' },
      status: 'In Progress',
      submittedAt: '2026-11-22T10:15:00',
      lastUpdated: '2026-11-27T14:40:00',
      adminRemarks:
        'Network engineering team inspected the switch; faulty PoE injector identified and replacement scheduled.',
      history: [
        {
          status: 'Submitted',
          date: '2026-11-22T10:15:00',
          note: 'Complaint registered by student.',
          by: 'Aarav Sharma (12204511)'
        },
        {
          status: 'Under Review',
          date: '2026-11-23T09:30:00',
          note: 'Assigned to IT & Network Services for hardware diagnostics.',
          by: 'Dr. Kavita Rao (ADMIN01)'
        },
        {
          status: 'In Progress',
          date: '2026-11-27T14:40:00',
          note: 'Network engineering team inspected the switch; faulty PoE injector identified and replacement scheduled.',
          by: 'Dr. Kavita Rao (ADMIN01)'
        }
      ]
    },
    {
      id: 'CMP-2026-1048',
      studentId: '12204511',
      studentName: 'Aarav Sharma',
      title: 'Attendance Discrepancy in CSE-304 Operating Systems',
      category: 'Academic & Curriculum',
      department: 'Academic Affairs',
      location: 'Block 34, Room 205',
      priority: 'Medium',
      description:
        'Attended extra tutorial sessions on Nov 18 and Nov 19, but attendance is still marked absent on the academic portal.',
      attachment: null,
      status: 'Under Review',
      submittedAt: '2026-11-25T16:20:00',
      lastUpdated: '2026-11-26T11:10:00',
      adminRemarks:
        'Forwarded to Head of Department (CSE) for verification against faculty register.',
      history: [
        {
          status: 'Submitted',
          date: '2026-11-25T16:20:00',
          note: 'Complaint registered by student.',
          by: 'Aarav Sharma (12204511)'
        },
        {
          status: 'Under Review',
          date: '2026-11-26T11:10:00',
          note: 'Forwarded to Head of Department (CSE) for verification against faculty register.',
          by: 'Dr. Kavita Rao (ADMIN01)'
        }
      ]
    },
    {
      id: 'CMP-2026-1019',
      studentId: '12204511',
      studentName: 'Aarav Sharma',
      title: 'Semester Fee Receipt Not Generated After UPI Payment',
      category: 'Accounts & Scholarship',
      department: 'Accounts & Finance',
      location: 'Online Fee Portal',
      priority: 'Urgent',
      description:
        'Paid ₹62,500 via UPI on Nov 10; amount debited from bank account but receipt status still shows pending.',
      attachment: { name: 'upi-txn-receipt.pdf', size: '412 KB' },
      status: 'Resolved',
      submittedAt: '2026-11-11T09:05:00',
      lastUpdated: '2026-11-14T17:00:00',
      adminRemarks:
        'Reconciled with bank settlement batch #8841. Official fee receipt #REC-2026-9912 has been generated and emailed.',
      history: [
        {
          status: 'Submitted',
          date: '2026-11-11T09:05:00',
          note: 'Complaint registered by student.',
          by: 'Aarav Sharma (12204511)'
        },
        {
          status: 'Under Review',
          date: '2026-11-11T15:20:00',
          note: 'Forwarded to Accounts & Finance reconciliation desk.',
          by: 'Dr. Kavita Rao (ADMIN01)'
        },
        {
          status: 'In Progress',
          date: '2026-11-13T11:45:00',
          note: 'Awaiting gateway settlement confirmation.',
          by: 'Mr. Sanjay Kulkarni (ADMIN02)'
        },
        {
          status: 'Resolved',
          date: '2026-11-14T17:00:00',
          note: 'Reconciled with bank settlement batch #8841. Official fee receipt #REC-2026-9912 has been generated and emailed.',
          by: 'Mr. Sanjay Kulkarni (ADMIN02)'
        }
      ]
    },
    {
      id: 'CMP-2026-1053',
      studentId: '12204511',
      studentName: 'Aarav Sharma',
      title: 'Request for Lab Locker Key Replacement Without Fine',
      category: 'Library & Labs',
      department: 'Central Library',
      location: 'Block 38, IoT Lab',
      priority: 'Low',
      description:
        'Lost locker key inside campus; requesting waiver of standard ₹250 replacement charge.',
      attachment: null,
      status: 'Rejected',
      submittedAt: '2026-11-18T13:10:00',
      lastUpdated: '2026-11-20T10:30:00',
      adminRemarks:
        'Rejected: As per Lab Equipment Policy Section 4.2, lost key replacements require the standard administrative fee at the Accounts counter.',
      history: [
        {
          status: 'Submitted',
          date: '2026-11-18T13:10:00',
          note: 'Complaint registered by student.',
          by: 'Aarav Sharma (12204511)'
        },
        {
          status: 'Under Review',
          date: '2026-11-19T10:00:00',
          note: 'Reviewed by Lab Coordinator.',
          by: 'Dr. Kavita Rao (ADMIN01)'
        },
        {
          status: 'Rejected',
          date: '2026-11-20T10:30:00',
          note: 'Rejected: As per Lab Equipment Policy Section 4.2, lost key replacements require the standard administrative fee at the Accounts counter.',
          by: 'Dr. Kavita Rao (ADMIN01)'
        }
      ]
    },
    {
      id: 'CMP-2026-1061',
      studentId: '12204511',
      studentName: 'Aarav Sharma',
      title: 'Broken Water Cooler Filter on Block 33 Ground Floor',
      category: 'Campus Infrastructure',
      department: 'Estate & Maintenance',
      location: 'Block 33, Ground Floor',
      priority: 'Medium',
      description:
        'The drinking water cooler near Lecture Hall 33-102 is dispensing warm water with low flow rate.',
      attachment: null,
      status: 'Submitted',
      submittedAt: '2026-11-28T11:45:00',
      lastUpdated: '2026-11-28T11:45:00',
      adminRemarks: 'Awaiting initial review by GRS Desk.',
      history: [
        {
          status: 'Submitted',
          date: '2026-11-28T11:45:00',
          note: 'Complaint registered by student.',
          by: 'Aarav Sharma (12204511)'
        }
      ]
    },
    {
      id: 'CMP-2026-1057',
      studentId: '12208934',
      studentName: 'Priya Verma',
      title: 'Re-evaluation Result Pending for MBA-512 Financial Modeling',
      category: 'Examination & Evaluation',
      department: 'Examination Cell',
      location: 'Examination Block 30',
      priority: 'High',
      description:
        'Applied for answer script re-evaluation on Nov 02; status still shows pending ahead of placement registration.',
      attachment: { name: 'reeval-acknowledgement.pdf', size: '185 KB' },
      status: 'Under Review',
      submittedAt: '2026-11-24T14:00:00',
      lastUpdated: '2026-11-26T09:15:00',
      adminRemarks: 'Controller of Examinations office has prioritized the script for review.',
      history: [
        {
          status: 'Submitted',
          date: '2026-11-24T14:00:00',
          note: 'Complaint registered by student.',
          by: 'Priya Verma (12208934)'
        },
        {
          status: 'Under Review',
          date: '2026-11-26T09:15:00',
          note: 'Controller of Examinations office has prioritized the script for review.',
          by: 'Dr. Kavita Rao (ADMIN01)'
        }
      ]
    },
    {
      id: 'CMP-2026-1064',
      studentId: '12301105',
      studentName: 'Rohan Mehta',
      title: 'Bus Route 07 Morning Pickup Delay Near Sector 14',
      category: 'Transport & Security',
      department: 'Campus Security & Transport',
      location: 'Bus Route 07 - Sector 14 Stop',
      priority: 'Medium',
      description:
        'University bus has been arriving 20 minutes late for the past 4 days, causing students to miss the 9:00 AM lecture.',
      attachment: null,
      status: 'Submitted',
      submittedAt: '2026-11-29T08:50:00',
      lastUpdated: '2026-11-29T08:50:00',
      adminRemarks: 'Awaiting initial review by GRS Desk.',
      history: [
        {
          status: 'Submitted',
          date: '2026-11-29T08:50:00',
          note: 'Complaint registered by student.',
          by: 'Rohan Mehta (12301105)'
        }
      ]
    }
  ];

  const SEED_NOTIFICATIONS = [
    {
      id: 'NOTIF-1',
      recipientId: '12204511',
      title: 'Status Updated: CMP-2026-1042',
      message:
        'Your complaint "Wi-Fi Connectivity Drop in Boys Hostel BH-3" is now In Progress. Network team identified a faulty PoE injector.',
      date: '2026-11-27T14:40:00',
      read: false,
      complaintId: 'CMP-2026-1042'
    },
    {
      id: 'NOTIF-2',
      recipientId: '12204511',
      title: 'Complaint Under Review: CMP-2026-1048',
      message:
        'Your attendance discrepancy complaint has been forwarded to HOD (CSE) for verification.',
      date: '2026-11-26T11:10:00',
      read: false,
      complaintId: 'CMP-2026-1048'
    },
    {
      id: 'NOTIF-3',
      recipientId: '12204511',
      title: 'Complaint Resolved: CMP-2026-1019',
      message:
        'Fee receipt #REC-2026-9912 has been generated and emailed to your university address.',
      date: '2026-11-14T17:00:00',
      read: true,
      complaintId: 'CMP-2026-1019'
    },
    {
      id: 'NOTIF-4',
      recipientId: 'ADMIN',
      title: 'New Grievance: CMP-2026-1064',
      message:
        'Rohan Mehta (12301105) submitted a Medium priority complaint in Transport & Security.',
      date: '2026-11-29T08:50:00',
      read: false,
      complaintId: 'CMP-2026-1064'
    },
    {
      id: 'NOTIF-5',
      recipientId: 'ADMIN',
      title: 'New Grievance: CMP-2026-1061',
      message:
        'Aarav Sharma (12204511) submitted a Medium priority complaint in Campus Infrastructure.',
      date: '2026-11-28T11:45:00',
      read: false,
      complaintId: 'CMP-2026-1061'
    }
  ];

  global.PortalSeed = {
    CATEGORIES,
    DEPARTMENTS,
    PRIORITIES,
    STATUSES,
    SEED_STUDENTS,
    SEED_ADMINS,
    SEED_COMPLAINTS,
    SEED_NOTIFICATIONS
  };
})(window);
