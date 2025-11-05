
const employees = [
  {
    id: 1,
    firstname: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Prepare project report",
        description: "Summarize Q3 performance and submit the report to management.",
        date: "2025-11-10",
        category: "Documentation",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Fix login bug",
        description: "Resolve authentication error in employee portal.",
        date: "2025-11-06",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Team meeting",
        description: "Weekly sync-up with the development team.",
        date: "2025-11-05",
        category: "Meeting",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 2,
    firstname: "Ishita",
    email: "employee2@example.com",
    password: "123",
    taskCount: { active: 2, newTask: 0, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Update client database",
        description: "Add new client information and verify contact details.",
        date: "2025-11-07",
        category: "Data Entry",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Check server status",
        description: "Monitor API uptime and log response times.",
        date: "2025-11-04",
        category: "Maintenance",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Create UI mockups",
        description: "Design mockups for the admin dashboard UI revamp.",
        date: "2025-11-12",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
  },
  {
    id: 3,
    firstname: "Rohan",
    email: "employee3@example.com",
    password: "123",
    taskCount: { active: 1, newTask: 2, completed: 0, failed: 0 },
    tasks: [
      {
        title: "Email marketing campaign",
        description: "Draft and send promotional emails for the upcoming event.",
        date: "2025-11-08",
        category: "Marketing",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Clean data logs",
        description: "Remove duplicate entries and archive old logs.",
        date: "2025-11-03",
        category: "Data Cleaning",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Write test cases",
        description: "Add unit tests for new API endpoints.",
        date: "2025-11-09",
        category: "Testing",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 4,
    firstname: "Priya",
    email: "employee4@example.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 0, failed: 1 },
    tasks: [
      {
        title: "Backup production database",
        description: "Perform a full backup and verify restore points.",
        date: "2025-11-02",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
      {
        title: "Setup development environment",
        description: "Configure local environment for the new intern batch.",
        date: "2025-11-11",
        category: "Setup",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Security audit",
        description: "Check for outdated dependencies and vulnerabilities.",
        date: "2025-11-13",
        category: "Security",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 5,
    firstname: "Tejas",
    email: "employee5@example.com",
    password: "123",
    taskCount: { active: 2, newTask: 0, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Client feedback session",
        description: "Discuss feature improvements based on client suggestions.",
        date: "2025-11-09",
        category: "Meeting",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Optimize queries",
        description: "Improve SQL performance for inventory management reports.",
        date: "2025-11-10",
        category: "Database",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Document API endpoints",
        description: "Create Swagger documentation for all API routes.",
        date: "2025-11-15",
        category: "Documentation",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
  },
];


// Admin data
const admin = {
  id: 1,
  email: "admin@example.com",
  password: "123",
};

//  Functions
export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  
  return{employees,admin};
};
