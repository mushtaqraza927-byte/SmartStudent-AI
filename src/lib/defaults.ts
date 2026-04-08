export const defaultUser = { 
  name: "Alex Johnson", 
  parentName: "Robert Johnson", 
  email: "alex@student.edu", 
  phone: "+1 234 567 8900",
  avatar: ""
};

export const defaultMarks = [
  { sem: 1, sgpa: 8.5, credits: 24, active: true },
  { sem: 2, sgpa: 7.8, credits: 24, active: true },
  { sem: 3, sgpa: 9.1, credits: 24, active: true },
  { sem: 4, sgpa: 8.2, credits: 24, active: true },
  { sem: 5, sgpa: 0, credits: 24, active: false },
  { sem: 6, sgpa: 0, credits: 24, active: false },
  { sem: 7, sgpa: 0, credits: 24, active: false },
  { sem: 8, sgpa: 0, credits: 24, active: false }
];

export const defaultTimetable = [
  { id: "1", title: "Morning Study", startHour: 7, endHour: 9, color: "blue", category: "study" },
  { id: "2", title: "Lecture", startHour: 10, endHour: 12, color: "purple", category: "class" },
  { id: "3", title: "Break", startHour: 13, endHour: 14, color: "green", category: "break" },
  { id: "4", title: "Project Work", startHour: 15, endHour: 18, color: "orange", category: "project" }
];

const today = new Date();
const history = Array.from({ length: 7 }).map((_, i) => {
  const d = new Date(today);
  d.setDate(d.getDate() - (6 - i));
  return {
    date: d.toISOString().split('T')[0],
    hoursCompleted: Math.floor(Math.random() * 6) + 2
  };
});

export const defaultDailyCheck = { 
  targetHours: 6, 
  history 
};

export const defaultSettings = { 
  theme: 'dark' as const, 
  reduceMotion: false 
};
