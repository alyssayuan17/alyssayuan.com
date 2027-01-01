type Project = Readonly<{
  name: string;
  url: `https://${string}`;
  description: string;
  award?: string;
}>;

type Experience = Readonly<{
  company: string;
  period: string;
  logo: string;
  jobTitle: string;
  team: string;
}>;

const projects = [
  {
    name: 'YourCall',
    url: 'https://github.com/reneeyyx/YourCall',
    description: 'iMessage-based procurement assistant',
    award: 'hack the north 2026 winner',
  },
  {
    name: 'Synthframe',
    url: 'https://github.com/alyssayuan17/synthframe',
    description: 'Sketches to editable wireframes',
    award: 'mchacks 2026 winner',
  },
  {
    name: 'medisyn',
    url: 'https://github.com/hallechan/medisyn',
    description: 'Personalized symptom assessment',
    award: 'technova 2025 winner',
  },
] satisfies readonly Project[];

const experience = [
  {
    company: 'TD',
    logo: new URL('./logos/td.ico', import.meta.url).href,
    period: 'jan - apr 2027',
    jobTitle: 'Software Engineering Intern',
    team: 'insurance & mortgage digital tools',
  },
  {
    company: 'Scotiabank',
    logo: new URL('./logos/scotia.ico', import.meta.url).href,
    period: 'may - aug 2026',
    jobTitle: 'Software Engineering Intern',
    team: 'scotiaonline digital banking modernization',
  },
  {
    company: 'WAT.ai',
    logo: new URL('./logos/watai.png', import.meta.url).href,
    period: 'sep 2025 - apr 2026',
    jobTitle: 'Machine Learning Engineer',
    team: 'pianofi · ai-powered transcription',
  },
] satisfies readonly Experience[];

function element<Tag extends keyof HTMLElementTagNameMap>(
  tag: Tag,
  { className, text }: { className?: string; text?: string } = {},
): HTMLElementTagNameMap[Tag] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function entry(title: HTMLElement, description: string, logo: string): HTMLLIElement {
  const item = element('li', { className: 'entry' });
  const heading = element('h3');
  const icon = element('img');
  icon.src = logo;
  icon.alt = '';
  heading.append(icon, title);
  item.append(heading, element('p', { text: description }));
  return item;
}

const projectStar = new URL("./logos/star.svg", import.meta.url).href;

function renderProject(project: Project): HTMLLIElement {
  const link = element('a', { text: `${project.name} ` });
  link.href = project.url;
  const arrow = element('span', { className: 'arrow', text: '↗' });
  arrow.setAttribute('aria-hidden', 'true');
  link.append(arrow);
  const item = entry(link, project.description, projectStar);
  if (project.award) item.append(element('p', { text: project.award }));
  return item;
}

function renderExperience(role: Experience): HTMLLIElement {
  const title = element('span', { text: `${role.company} ` });
  title.append(element('span', { className: 'time', text: role.period }));
  const item = entry(title, role.jobTitle, role.logo);
  item.append(element('p', { className: 'team', text: role.team }));
  return item;
}

function renderList<T>(
  id: string,
  items: readonly T[],
  render: (item: T) => HTMLLIElement,
): void {
  document.getElementById(id)?.replaceChildren(...items.map(render));
}

renderList('project-list', projects, renderProject);
renderList('experience-list', experience, renderExperience);
