const employees = [ 
  {
    "id": 1,
    "firstName": "Mazhar",
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Prepare sales report",
        "description": "Compile monthly sales data and prepare a summary report.",
        "date": "2025-09-10",
        "category": "Reporting",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update client database",
        "description": "Add recent client interactions into the CRM system.",
        "date": "2025-09-11",
        "category": "Data Entry",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Team meeting",
        "description": "Weekly team sync to discuss project status.",
        "date": "2025-09-13",
        "category": "Meeting",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskStats": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 2,
    "firstName": "Shivam",
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Fix login bug",
        "description": "Resolve the issue where users cannot reset passwords.",
        "date": "2025-09-12",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code review",
        "description": "Review PR #42 for the new dashboard module.",
        "date": "2025-09-13",
        "category": "Code Review",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Write unit tests",
        "description": "Add missing tests for authentication logic.",
        "date": "2025-09-14",
        "category": "Testing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Optimize queries",
        "description": "Improve database query performance for analytics module.",
        "date": "2025-09-15",
        "category": "Database",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ],
    "taskStats": {
      "active": 2,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 3,
    "firstName": "Md irsad",
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Prepare presentation",
        "description": "Create slides for quarterly business review.",
        "date": "2025-09-16",
        "category": "Presentation",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Organize workshop",
        "description": "Coordinate with HR to schedule a training workshop.",
        "date": "2025-09-18",
        "category": "Training",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Submit expense report",
        "description": "Submit reimbursement claims for last month.",
        "date": "2025-09-19",
        "category": "Finance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ],
    "taskStats": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 4,
    "firstName": "Lavkush",
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Design mockups",
        "description": "Create UI mockups for the mobile app redesign.",
        "date": "2025-09-12",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update style guide",
        "description": "Refresh brand style guide with new typography rules.",
        "date": "2025-09-14",
        "category": "Branding",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "User testing session",
        "description": "Conduct usability testing with 5 participants.",
        "date": "2025-09-15",
        "category": "UX",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Revise wireframes",
        "description": "Update wireframes based on feedback from testing.",
        "date": "2025-09-17",
        "category": "Design",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ],
    "taskStats": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 5,
    "firstName": "Kushal",
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Backup servers",
        "description": "Ensure weekly server backup is successful.",
        "date": "2025-09-10",
        "category": "IT",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Network monitoring",
        "description": "Monitor traffic spikes and report anomalies.",
        "date": "2025-09-11",
        "category": "IT",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Install patches",
        "description": "Apply latest security patches to production servers.",
        "date": "2025-09-12",
        "category": "Security",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Disaster recovery drill",
        "description": "Run simulation for data recovery after outage.",
        "date": "2025-09-13",
        "category": "IT",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ],
    "taskStats": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  }
];

const admin = [
  {
    "id": 1,
    "firstName": "Suman",
    "email": "admin@example.com",
    "password": "123"
  }
];


export const setLocalstorage=()=>{
localStorage.setItem('employees',JSON.stringify(employees))
localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalstorage=()=>{
 const employees=JSON.parse( localStorage.getItem('employees'))
  const admin=JSON.parse( localStorage.getItem('admin'))
 return {employees,admin}
  
}