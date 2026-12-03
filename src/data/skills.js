// The skills MatchMyCV recognises. `name` is how a skill is shown;
// `aliases` are other ways people write the same thing.
// Matching ignores case, so "react", "React" and "REACT" are the same,
// except `exactCase` aliases, which must match letter for letter.

export const SKILLS = [
  // Languages
  { name: 'JavaScript', aliases: ['JS', 'ES6', 'ECMAScript'] },
  { name: 'TypeScript', aliases: ['TS'] },
  { name: 'HTML', aliases: ['HTML5'] },
  { name: 'CSS', aliases: ['CSS3'] },
  { name: 'Python', aliases: [] },
  { name: 'Java', aliases: [] },
  { name: 'C#', aliases: ['C Sharp'] },
  { name: 'C++', aliases: ['CPP'] },
  { name: 'Golang', aliases: ['Go language'] },
  { name: 'SQL', aliases: [] },
  { name: 'PowerShell', aliases: [] },

  // Frontend
  { name: 'React', aliases: ['React.js', 'ReactJS', 'React JS'] },
  { name: 'Next.js', aliases: ['NextJS', 'Next JS'] },
  { name: 'Angular', aliases: ['AngularJS'] },
  { name: 'Vue', aliases: ['Vue.js', 'VueJS'] },
  { name: 'Redux', aliases: ['Redux Toolkit', 'RTK'] },
  { name: 'Zustand', aliases: [] },
  { name: 'React Query', aliases: ['TanStack Query'] },
  { name: 'React Router', aliases: [] },
  { name: 'React Hooks', aliases: ['Hooks'] },
  { name: 'Context API', aliases: [] },
  { name: 'Tailwind CSS', aliases: ['Tailwind', 'TailwindCSS'] },
  { name: 'Sass', aliases: ['SCSS'] },
  { name: 'Bootstrap', aliases: [] },
  { name: 'Material UI', aliases: ['MUI'] },
  { name: 'Responsive design', aliases: ['Responsive', 'Mobile-first'] },
  { name: 'Accessibility', aliases: ['a11y', 'WCAG', 'ARIA'] },
  { name: 'Web performance', aliases: ['Core Web Vitals', 'Lighthouse', 'Performance optimization', 'Performance optimisation'] },
  { name: 'Micro frontends', aliases: ['Micro-frontend', 'Microfrontend', 'MFE'] },
  { name: 'PWA', aliases: ['Progressive Web App'] },
  { name: 'Webpack', aliases: [] },
  { name: 'Vite', aliases: [] },
  { name: 'Storybook', aliases: [] },
  { name: 'Figma', aliases: [] },

  // Backend and APIs
  { name: 'Node.js', aliases: ['NodeJS', 'Node'] },
  { name: 'Express', aliases: ['Express.js', 'ExpressJS'] },
  // "REST" only counts in capitals, so "the rest of the team" isn't a match.
  { name: 'REST APIs', aliases: ['RESTful', 'REST API'], exactCase: ['REST'] },
  { name: 'GraphQL', aliases: [] },
  { name: 'WebSockets', aliases: ['WebSocket', 'Socket.io', 'Socket.IO'] },
  { name: 'Microservices', aliases: ['Microservice'] },
  { name: 'Spring Boot', aliases: ['Spring Framework'] },
  { name: '.NET', aliases: ['dotnet', 'ASP.NET'] },
  { name: 'Authentication', aliases: ['JWT', 'OAuth', 'OAuth2', 'SSO'] },

  // Databases
  { name: 'MongoDB', aliases: ['Mongo', 'Mongoose'] },
  { name: 'MySQL', aliases: [] },
  { name: 'PostgreSQL', aliases: ['Postgres'] },
  { name: 'Redis', aliases: [] },
  { name: 'Firebase', aliases: [] },

  // Testing
  { name: 'Jest', aliases: [] },
  { name: 'React Testing Library', aliases: ['RTL', 'Testing Library'] },
  { name: 'Vitest', aliases: [] },
  { name: 'Cypress', aliases: [] },
  { name: 'Playwright', aliases: [] },
  { name: 'Unit testing', aliases: ['Unit tests', 'TDD'] },

  // Cloud and DevOps
  { name: 'Git', aliases: ['GitHub', 'GitLab', 'Bitbucket'] },
  { name: 'CI/CD', aliases: ['CI CD', 'Continuous integration', 'GitHub Actions', 'Jenkins', 'Azure DevOps'] },
  { name: 'Docker', aliases: ['Containers'] },
  { name: 'Kubernetes', aliases: ['K8s'] },
  { name: 'AWS', aliases: ['Amazon Web Services'] },
  { name: 'Azure', aliases: ['Microsoft Azure'] },
  { name: 'GCP', aliases: ['Google Cloud'] },
  { name: 'Linux', aliases: [] },
  { name: 'Nginx', aliases: [] },
  { name: 'Vercel', aliases: [] },
  { name: 'Netlify', aliases: [] },

  // Ways of working
  { name: 'Agile', aliases: ['Scrum', 'Kanban'] },
  { name: 'Jira', aliases: [] },
  { name: 'Code review', aliases: ['Code reviews'] },
  { name: 'System design', aliases: [] },
  { name: 'Data structures', aliases: ['DSA', 'Algorithms'] },
];
