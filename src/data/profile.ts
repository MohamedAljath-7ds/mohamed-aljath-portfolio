export const PROFILE = {
  name: 'Mohamed Aljath',
  title: 'Java Developer | Spring Boot | Backend Development',
  location: 'India',
  employer: 'Tata Consultancy Services',
  joined: new Date('2025-04-01'),
  email: 'mohamedaljathn@gmail.com',
  github: 'https://github.com/mohamedaljath',
  linkedin: 'https://www.linkedin.com/in/mohamed-aljath',
  leetcode: 'https://www.linkedin.com/in/mohamed-aljath-24378b250/',
  codechef: 'https://www.codechef.com/users/mohamedaljath',
};

export function experienceTime(joined: Date = PROFILE.joined): string {
  const now = new Date();
  let months =
    (now.getFullYear() - joined.getFullYear()) * 12 + (now.getMonth() - joined.getMonth());
  if (now.getDate() < joined.getDate()) months -= 1;
  months = Math.max(0, months);
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (years === 0) return rem <= 0 ? 'Just started' : `${rem} mo`;
  if (rem === 0) return `${years} yr${years > 1 ? 's' : ''}`;
  return `${years} yr${years > 1 ? 's' : ''} ${rem} mo`;
}

export function joinedLabel(joined: Date = PROFILE.joined): string {
  return joined.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}
