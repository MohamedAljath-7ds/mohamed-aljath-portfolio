export interface CaseStudy {
  id: string;
  title: string;
  problem: string;
  whyItMattered: string;
  contribution: string;
  tech: string[];
  lesson: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'jxpath-spel',
    title: 'JXPath to SpEL Migration',
    problem:
      'The application evaluated expressions through JXPath, an approach that had to be replaced in favor of Spring Expression Language (SpEL) as part of the platform’s direction.',
    whyItMattered:
      'The expression engine sat underneath real business logic. Changing it carelessly risked breaking behavior across dependent modules — so compatibility and maintainability mattered as much as the replacement itself.',
    contribution:
      'Personally worked on migrating JXPath expressions to SpEL, replacing the existing expression evaluation approach and adapting application-level code to the new engine while preserving expected behavior.',
    tech: ['Java', 'Spring Expression Language (SpEL)', 'JXPath'],
    lesson:
      'Migrations are rarely a syntax swap. Understanding every consumer of the old system is the real work — the rewrite is the easy part.',
  },
  {
    id: 'sqli-mitigation',
    title: 'SQL Injection Mitigation',
    problem:
      'Parts of the application were exposed to SQL injection risk and needed secure query handling before the risk could reach production.',
    whyItMattered:
      'In an enterprise healthcare application, a query-level vulnerability is not an abstract threat — it is a direct risk to sensitive data and to the trust the platform depends on.',
    contribution:
      'Personally implemented SQL injection mitigation, reworking query paths toward secure, parameterized handling and treating application security as a first-class engineering concern.',
    tech: ['SQL', 'Java', 'Application Security'],
    lesson:
      'Security fixes are engineering work, not patches. Understanding how an attack path exists teaches you more about the system than the fix itself.',
  },
  {
    id: 'prod-deployment',
    title: 'Production Deployment & Validation',
    problem:
      'Releasing speech translation functionality to production required coordinated release activities and confidence that the feature actually worked in the production environment.',
    whyItMattered:
      'A deployment is where all the abstractions — builds, environments, configuration — stop being theoretical. Any gap between "works locally" and "works in production" becomes visible here.',
    contribution:
      'Contributed to production deployments involving speech translation functionality, working through release-related activities and validating the feature in production.',
    tech: ['GitHub Actions', 'Git', 'Enterprise Tooling'],
    lesson:
      'Shipping is a skill of its own. Deployment discipline — verification, rollback awareness, release hygiene — is engineering, not ceremony.',
  },
  {
    id: 'messaging',
    title: 'Enterprise Messaging & Application Communication',
    problem:
      'Enterprise systems rarely talk in simple request/response. The application landscape relied on message-driven and adapter-based communication with external systems.',
    whyItMattered:
      'Understanding how applications exchange information asynchronously is foundational to designing distributed systems — and it is invisible unless you deliberately go looking for it.',
    contribution:
      'Worked with ActiveMQ-based messaging infrastructure and adapter-based external communication patterns, building a working understanding of message-driven architecture in an enterprise setting.',
    tech: ['ActiveMQ', 'Integration Patterns', 'Enterprise Architecture'],
    lesson:
      'Distributed systems knowledge starts with the messaging you already have. Reading production architecture beats any textbook diagram.',
  },
];
