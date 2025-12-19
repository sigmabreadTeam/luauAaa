export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string; // Markdown or HTML
  challenge: {
    description: string;
    starterCode: string;
    expectedOutput?: string; // Simple string match or regex
    solution: string;
  };
  xp: number;
}

export interface Section {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  finalProject: Lesson; // The "Test" at the end
}

export interface Course {
  id: string;
  title: string;
  level: 'Basics' | 'Advanced' | 'Professional';
  description: string;
  sections: Section[];
}

export const COURSES: Course[] = [
  {
    id: 'basics',
    title: 'Luau Basics',
    level: 'Basics',
    description: 'Start your journey into Roblox coding. Learn variables, loops, and functions.',
    sections: [
      {
        id: 'basics-1',
        title: 'Variables & Data Types',
        description: 'Understanding how to store information.',
        lessons: [
          {
            id: 'b1-l1',
            title: 'Hello, World!',
            description: 'Your first line of code.',
            content: "In Luau, we use the `print()` function to show text in the output. Text must be inside quotes.",
            challenge: {
              description: 'Print "Hello, Roblox!" to the console.',
              starterCode: '-- Type your code below\n',
              expectedOutput: 'Hello, Roblox!',
              solution: 'print("Hello, Roblox!")'
            },
            xp: 10
          },
          {
            id: 'b1-l2',
            title: 'Variables',
            description: 'Variables are like boxes that store values.',
            content: "Use `local` to create a variable. \n\nExample:\n`local myName = \"Teta\"`\n`print(myName)`",
            challenge: {
              description: 'Create a variable named `score` with value 100, then print it.',
              starterCode: '-- Create variable and print it\n',
              expectedOutput: '100',
              solution: 'local score = 100\nprint(score)'
            },
            xp: 15
          }
        ],
        finalProject: {
          id: 'b1-project',
          title: 'Section Checkpoint: The ID Card',
          description: 'Combine variables and print to display user stats.',
          content: 'Create variables for `name`, `age`, and `role`, then print them.',
          challenge: {
            description: 'Define name="Guest", age=0, role="Player". Print them on separate lines.',
            starterCode: '',
            solution: 'local name = "Guest"\nlocal age = 0\nlocal role = "Player"\nprint(name)\nprint(age)\nprint(role)',
            expectedOutput: 'Guest\n0\nPlayer'
          },
          xp: 50
        }
      }
    ]
  },
  {
    id: 'advanced',
    title: 'Advanced Luau',
    level: 'Advanced',
    description: 'Master tables, events, and the Roblox API.',
    sections: [
      {
        id: 'adv-1',
        title: 'Tables & Dictionaries',
        description: 'Managing collections of data.',
        lessons: [
          {
            id: 'a1-l1',
            title: 'Arrays',
            description: 'Lists of items.',
            content: "Tables in Luau are versatile. \n`local fruits = {\"Apple\", \"Banana\"}`\n`print(fruits[1])`",
            challenge: {
              description: 'Create a table named `inventory` with "Sword" and "Shield". Print the first item.',
              starterCode: '',
              expectedOutput: 'Sword',
              solution: 'local inventory = {"Sword", "Shield"}\nprint(inventory[1])'
            },
            xp: 20
          }
        ],
        finalProject: {
          id: 'adv-project',
          title: 'Inventory Manager',
          description: 'Build a system to manage player items.',
          content: 'Create a dictionary for item stats.',
          challenge: {
            description: 'Create table `sword` with keys: name="Iron Sword", damage=10. Print the damage.',
            starterCode: '',
            solution: 'local sword = {name="Iron Sword", damage=10}\nprint(sword.damage)',
            expectedOutput: '10'
          },
          xp: 100
        }
      }
    ]
  },
  {
    id: 'professional',
    title: 'Professional Development',
    level: 'Professional',
    description: 'Optimization, Architecture, and Secure Coding.',
    sections: [
      {
        id: 'pro-1',
        title: 'Metatables & OOP',
        description: 'Object-Oriented Programming in Luau.',
        lessons: [
          {
            id: 'p1-l1',
            title: 'The __index Metamethod',
            description: 'Making tables look up missing keys.',
            content: "Metatables allow you to change table behavior. `__index` is key for OOP.",
            challenge: {
              description: 'Set a metatable that returns "Default" for missing keys.',
              starterCode: '',
              expectedOutput: 'Default',
              solution: 'local t = {}\nsetmetatable(t, {__index = function() return "Default" end})\nprint(t.missing)'
            },
            xp: 50
          }
        ],
        finalProject: {
          id: 'pro-project',
          title: 'Class Construction',
          description: 'Build a re-usable Car class.',
          content: 'Implement a Car class with a `Drive` method.',
          challenge: {
            description: 'Simulate a class structure (simplified). Print "Vroom".',
            starterCode: '',
            solution: 'print("Vroom")', // Simplified for this context
            expectedOutput: 'Vroom'
          },
          xp: 200
        }
      }
    ]
  }
];
