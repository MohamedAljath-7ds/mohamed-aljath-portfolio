export const EXPERIENCE = {
  company: 'Tata Consultancy Services',
  shortCompany: 'TCS',
  role: 'Java Developer',
  domain: 'Enterprise Healthcare Applications',
  summary:
    'Working on enterprise healthcare applications across backend development, production deployments, application security, and technical problem-solving.',
  tech: [
    'Java',
    'Spring Boot',
    'Spring Expression Language (SpEL)',
    'SQL',
    'REST APIs',
    'ActiveMQ',
    'Git',
    'GitHub Actions',
    'Application Security',
  ],
  contributions: [
    {
      id: 'jxpath-spel',
      title: 'JXPath to SpEL Migration',
      description:
        'Migrated existing JXPath expressions to Spring Expression Language (SpEL), replacing the application’s expression evaluation approach while preserving behavior across dependent modules.',
      tags: ['Java', 'SpEL', 'Refactoring'],
    },
    {
      id: 'sqli-mitigation',
      title: 'SQL Injection Mitigation',
      description:
        'Implemented SQL injection mitigation across vulnerable query paths, moving toward secure, parameterized query handling as part of the application’s security posture.',
      tags: ['Security', 'SQL', 'Spring'],
    },
    {
      id: 'prod-deployment',
      title: 'Production Deployment',
      description:
        'Contributed to production deployments involving speech translation functionality, working through release activities and validating behavior in the production environment.',
      tags: ['Deployment', 'Release'],
    },
    {
      id: 'app-security',
      title: 'Application Security',
      description:
        'Worked on security vulnerability remediation and release-related activities, collaborating with security teams on application security requirements.',
      tags: ['Security', 'Collaboration'],
    },
    {
      id: 'prod-engineering',
      title: 'Production Engineering',
      description:
        'Participated in production deployment verification and application-related technical investigations, tracking issues to resolution.',
      tags: ['Debugging', 'Support'],
    },
    {
      id: 'messaging',
      title: 'Enterprise Messaging & Communication',
      description:
        'Gained exposure to ActiveMQ-based messaging infrastructure and adapter-based patterns for external system communication in an enterprise landscape.',
      tags: ['ActiveMQ', 'Integration'],
    },
  ],
};
