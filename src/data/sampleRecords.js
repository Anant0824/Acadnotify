export const sampleNotices = [
  {
    id: 'sample-notice-1',
    title: 'Mid-semester examination timetable',
    description: 'The mid-semester timetable is available. Check your course schedule and contact your department office if you notice a clash.',
    category: 'Examinations', department: 'CSE', year: 'All years', section: 'All sections', audience: 'Students',
    published: '2026-11-25', expires: '2026-12-18', priority: 'High', urgent: true, pinned: true,
    status: 'Published', attachment: 'Mid-semester-timetable.pdf', language: 'English',
    summary: 'Review the mid-semester timetable and report any clashes to your department office.',
  },
  {
    id: 'sample-notice-2',
    title: 'Winter project showcase registrations',
    description: 'Student teams can register for the winter project showcase. Submit your project title, team members and a short abstract by the registration deadline.',
    category: 'Events', department: 'College-wide', year: 'All years', section: 'All sections', audience: 'Students',
    published: '2026-11-23', expires: '2026-12-05', priority: 'Normal', urgent: false, pinned: false,
    status: 'Published', attachment: 'Showcase-guidelines.pdf', language: 'English',
    summary: 'Register your team and submit a short project abstract by December 5.',
  },
  {
    id: 'sample-notice-3',
    title: 'Placement readiness workshop',
    description: 'The placement cell is hosting a resume and interview preparation workshop for students. Seats are limited; register through your department placement coordinator.',
    category: 'Placement', department: 'CSE', year: '3rd year', section: 'All sections', audience: 'Students',
    published: '2026-11-21', expires: '2026-12-02', priority: 'Normal', urgent: false, pinned: false,
    status: 'Published', attachment: '', language: 'English',
    summary: 'Register for the placement readiness workshop through your department coordinator.',
  },
];

export const sampleEvents = [
  {
    id: 'sample-event-1', title: 'Winter project showcase',
    description: 'Student teams present their projects to faculty, peers and invited industry guests.',
    date: '2026-12-08', time: '10:00 AM', venue: 'Main Auditorium', department: 'College-wide',
    registered: 0, capacity: 160,
  },
  {
    id: 'sample-event-2', title: 'CSE research and innovation seminar',
    description: 'A department seminar featuring current student and faculty research projects.',
    date: '2026-12-12', time: '2:00 PM', venue: 'CSE Seminar Hall', department: 'CSE',
    registered: 0, capacity: 80,
  },
];

export const sampleNotifications = [
  { id: 'sample-notification-1', title: 'Mid-semester timetable published', detail: 'The CSE examination timetable is ready to review.', time: 'Yesterday', unread: true },
  { id: 'sample-notification-2', title: 'Project showcase registrations open', detail: 'Register your team by December 5.', time: '3 days ago', unread: false },
];
