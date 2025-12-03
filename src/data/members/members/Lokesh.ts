// Template file for member portfolios
// Copy this file, rename it, and place it in the appropriate folder (officers/, members/, or alumni/)
// Then fill in your information below

import { MemberPortfolio } from '@/types/member';

export const Lokesh: MemberPortfolio = {
  id: 'Lokesh', // e.g., 'john-doe' - used in URL: /members/your-username
  role: 'member', // 'officer' | 'member' | 'alumni'
  position: undefined, // Only for officers: 'Technical Lead', 'President', etc.
  name: 'Lokesh Bhatta',
  email: 'lokesh2068@gmail.com',
  tagline: 'Information Systems Technology Student | Tech Enthusiast', // Optional - e.g., "Data Science Student | AI Builder"
  major: 'Information system Technology', // Optional - e.g., "Applied Mathematics & Astrophysics"
  graduationDate: 'Graduating DEC 2025', // Optional - e.g., "May 2028" or "Graduating May 2028"
  bio: 'I am Lokesh Bhatta, a final-year Information Systems Technology student passionate about IT infrastructure, systems management, and hands-on problem solving. I enjoy learning new technologies, exploring system design, and building projects that strengthen my technical and analytical skills. Currently, I am expanding my knowledge in cloud computing, databases, and modern software tools as I prepare for opportunities in the tech industry.',
  profileImageUrl: '/images/members/your-image.jpg', // Optional - add image to public/images/members/
  links: {
    linkedin: 'https://www.linkedin.com/in/lokesh-bhatta/', // Optional
    github: 'https://github.com/lokesh2068', // Optional
    website: 'http://bhattalokesh.co/', // Optional
    email: 'lokesh2068@gmail.com', // Optional
  },
  experience: [
    // Optional - add your work experience
    {
      title: 'Mechanical Design Engineer',
      organization: 'Smart Solar Nepal Corporation',
      startDate: 'Mar 2021', // e.g., "2010" or "Jan 2024"
      endDate: 'Aug 2022', // Omit if current, or use "Present"
      current: false, // Set to true if this is your current position
      location: 'Kathmandu, Nepal', // Optional
      responsibilities: [
        // Key Responsibilities (optional - use this OR description)
        'Led data-driven design projects for solar photovoltaic systems, running performance simulations using PVsyst.',

        'Created detailed PV array layouts in AutoCAD and performed material take-offs (MTO) for project planning.',
        'Collaborated with cross-functional teams to analyze business requirements and deliver engineering solutions.'

      ],
      achievements: [
        // Key Achievements (optional)
        'Inducted as a member of Epsilon Pi Tau (EPT), the International Honor Society for Professions in Technology.',

        'Awarded the competitive Data Fellowship from Code for Nepal (multiple years).',
      ],
      // OR use description for general text:
      // description: [
      //   'General description point 1',
      //   'General description point 2',
      // ],
    },
  ],
  education: [
    // Optional - add your education
    {
      degree: 'Master of Science in Information System Technologies', // e.g., "Ph.D. in Applied Mathematics & Astrophysics"
      institution: 'Wilmington University',
      startYear: 2024,
      endYear: 2025,
      location: 'Wilmington, Delaware', // Optional
      current: true, // Set to true if currently enrolled
      fieldOfStudy: 'Information System Technologies', // Optional - e.g., "Applied Mathematics & Astrophysics"
      gpa: 4.0, // Optional - e.g., 4.0
      honors: [
        // Optional - array of honors/awards
        'Summa Cum Laude',
        'Outstanding Dissertation Award',
      ],
      relevantCoursework: [
        // Optional - array of relevant courses
        'Data Management',
        'Web and Data Security',
        'Cloud Management',
      ],
    },
  ],
  projects: [
    // Optional - showcase your projects
    {
      title: 'Tableau Data Analytics & Visualization Projects',
      description: 'Built multiple interactive dashboards and analytical reports using Tableau, including forecasting Japan’s birth rates, analyzing video game sales trends, and creating data stories comparing PlayStation, Nintendo, and Xbox systems. Developed calculated fields and used time-based functions to generate meaningful insights.',
      technologies: ['SAS', 'SQL', 'Tableau'], // Optional - array of technologies used
      githubUrl: 'https://github.com/yourusername/project', // Optional
      liveUrl: 'https://yourproject.com', // Optional
      imageUrl: 'https://drive.google.com/file/d/1r8bOcd9X_V6aVl8wonWFOwm8FH-kkR-2/view?usp=sharing', // Optional
    },
  ],
  skills: [
    // Skills can be categorized OR flat list
    // Option 1: Categorized skills
    {
      category: 'Programming Languages',
      items: ['Python', 'JavaScript', 'SQL'],
    },
    {
      category: 'Frameworks/Tools',
      items: ['React', 'Next.js', 'Docker'],
    },
    // Option 2: Flat list (no category)
    {
      items: ['Python', 'Machine Learning', 'Data Analysis', 'SQL'],
    },
  ],
  achievements: [
    // Optional - highlight your achievements
    {
      title: 'Induction into Epsilon Pi Tau (EPT)', // e.g., "Infinity Gauntlet Research Award"
      description: 'Recognized for academic excellence and contributions to the field of technology as a member of the international honor society.', // Optional
      date: '2025', // Optional - e.g., "2018" or "May 2018"
      organization: 'Epsilon Pi Tau – International Honor Society for Professions in Technology', // Optional - e.g., "Cosmic Research Foundation"
      link: 'https://example.com/award', // Optional - URL to learn more
    },
  ],
  interests: [
    // Optional - array of interests
    'Data Science',
    'Machine Learning',
    'Open Source',
    'Research',
  ],
};
