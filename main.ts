import resumeUrl from './resume.pdf?url';

type Project = Readonly<{
  name: string;
  url: `https://${string}`;
  description: string;
}>;

type Experience = Readonly<{
  company: string;
  period: string;
  description: string;
}>;

const projects = [
  {
    name: 'YourCall',
    url: 'https://github.com/reneeyyx/YourCall',
    description: 'Text-based procurement assistant · Hack the North winner',
  },
  {
    name: 'Synthframe',
    url: 'https://github.com/alyssayuan17/synthframe',
    description: 'Sketches to editable wireframes · McHacks winner',
  },
  {
    name: 'medisyn',
    url: 'https://github.com/hallechan/medisyn',
    description: 'Health assessment prototype · TechNova Best Overall',
  },
] satisfies readonly Project[];

const experience = [
  {
    company: 'TD',
    period: 'Winter 2027',
    description: 'Software engineering intern · Public Tools and Microsites',
  },
  {
    company: 'Scotiabank',
    period: 'Summer 2026',
    description: 'Software engineering intern · Digital banking',
  },
  {
    company: 'WAT.ai',
    period: '2025 to 2026',
    description: 'Machine learning engineer · PianoFi',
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

function entry(title: HTMLElement, description: string): HTMLLIElement {
  const item = element('li', { className: 'entry' });
  const heading = element('h3');
  heading.append(title);
  item.append(heading, element('p', { text: description }));
  return item;
}

function renderProject(project: Project): HTMLLIElement {
  const link = element('a', { text: `${project.name} ` });
  link.href = project.url;
  const arrow = element('span', { className: 'arrow', text: '↗' });
  arrow.setAttribute('aria-hidden', 'true');
  link.append(arrow);
  return entry(link, project.description);
}

function renderExperience(role: Experience): HTMLLIElement {
  const title = element('span', { text: `${role.company} ` });
  title.append(element('span', { className: 'time', text: role.period }));
  return entry(title, role.description);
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

const resumeLink = document.querySelector<HTMLAnchorElement>('a.resume');
if (resumeLink) resumeLink.href = resumeUrl;
