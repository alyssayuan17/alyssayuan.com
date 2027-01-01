type Project = Readonly<{
  name: string;
  date: string;
  logo: string;
  url: `https://${string}`;
  description: string;
  award?: string;
}>;

type Experience = Readonly<{
  company: string;
  url?: `https://${string}`;
  period: string;
  logo: string;
  jobTitle: string;
  team: string;
}>;

const projects = [
  {
    name: 'YourCall',
    date: 'sep 2026',
    logo: new URL('./logos/yourcall.png', import.meta.url).href,
    url: 'https://devpost.com/software/yourcall-0epzc4',
    description: 'iMessage-based procurement assistant',
    award: 'hack the north 2026 winner',
  },
  {
    name: 'Synthframe',
    date: 'jan 2026',
    logo: new URL('./logos/synthframe.svg', import.meta.url).href,
    url: 'https://devpost.com/software/synthframe-3c9qkb',
    description: 'Sketches to editable wireframes',
    award: 'mchacks 2026 winner',
  },
  {
    name: 'medisyn',
    date: 'sep 2025',
    logo: new URL('./logos/medisyn.png', import.meta.url).href,
    url: 'https://devpost.com/software/medisyn',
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
    url: 'https://www.scotiabank.com/ca/en/personal/bank-your-way/app-and-online/online-banking.html',
    logo: new URL('./logos/scotia.ico', import.meta.url).href,
    period: 'may - aug 2026',
    jobTitle: 'Software Engineering Intern',
    team: 'scotiaonline digital banking modernization',
  },
  {
    company: 'PianoFi',
    url: 'https://www.pianofi.ca/',
    logo: new URL('./logos/watai.png', import.meta.url).href,
    period: 'sep 2025 - apr 2026',
    jobTitle: 'Machine Learning Engineer',
    team: 'wat.ai · ai-powered piano transcription',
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
  const frame = element('span', { className: 'entry-icon' });
  frame.append(icon);
  heading.append(frame, title);
  item.append(heading, element('p', { text: description }));
  return item;
}

function externalLink(name: string, url: string): HTMLAnchorElement {
  const link = element('a', { text: `${name} ` });
  link.href = url;
  const arrow = element('span', { className: 'arrow', text: '↗' });
  arrow.setAttribute('aria-hidden', 'true');
  link.append(arrow);
  return link;
}

function renderProject(project: Project): HTMLLIElement {
  const title = element('span', { className: 'role-heading' });
  title.append(externalLink(project.name, project.url), element('span', { className: 'time', text: project.date }));
  const item = entry(title, project.description, project.logo);
  if (project.name === 'YourCall') item.classList.add('yourcall');
  if (project.award) item.append(element('p', { text: project.award }));
  return item;
}

function renderExperience(role: Experience): HTMLLIElement {
  const title = element('span', { className: 'role-heading' });
  title.append(role.url ? externalLink(role.company, role.url) : role.company, ' ');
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

const followPointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function panGradient(event: PointerEvent) {
  if (!followPointer.matches || event.pointerType === 'touch') return;
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;
  document.body.style.setProperty('--gradient-x', `${64 + x * 70}%`);
  document.body.style.setProperty('--gradient-y', `${20 + y * 60}%`);
}

function resetGradient() {
  document.body.style.removeProperty('--gradient-x');
  document.body.style.removeProperty('--gradient-y');
}

document.addEventListener('pointermove', panGradient);
document.documentElement.addEventListener('pointerleave', resetGradient);
window.addEventListener('blur', resetGradient);
followPointer.addEventListener('change', resetGradient);
