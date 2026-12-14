export const SKILL_CATEGORIES: { title: string; skills: string[] }[] = [
  {
    title: 'Backend Development',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'Spring Expression Language', 'Spring Data JPA'],
  },
  {
    title: 'Database',
    skills: ['PostgreSQL', 'SQL', 'Database Design'],
  },
  {
    title: 'Frontend',
    skills: ['Angular', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Tools & Engineering',
    skills: ['Git', 'GitHub', 'GitHub Actions', 'ActiveMQ', 'Application Security'],
  },
  {
    title: 'Computer Science',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'System Design',
      'Software Engineering Fundamentals',
    ],
  },
];

export const BEYOND_IDE = {
  intro:
    'Problem-solving doesn’t stop at work. I sharpen my fundamentals through structured practice and open-source activity.',
  items: [
    {
      id: 'leetcode',
      title: 'LeetCode',
      description: 'Practicing data structures and algorithms through regular problem solving.',
      hrefKey: 'leetcode',
    },
    {
      id: 'codechef',
      title: 'CodeChef',
      description: 'Competitive programming practice and contest participation.',
      hrefKey: 'codechef',
    },
    {
      id: 'github',
      title: 'GitHub',
      description: 'Personal projects, experiments, and continuous contribution.',
      hrefKey: 'github',
    },
    {
      id: 'dsa',
      title: 'DSA Journey',
      description:
        'A deliberate, ongoing study of data structures and algorithms — depth over shortcuts.',
      hrefKey: null,
    },
  ],
};
