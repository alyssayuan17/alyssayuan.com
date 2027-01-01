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
    team: 'insurance & mortgage public tools',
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

const panel = document.querySelector<HTMLElement>('.frame')!;
const desktop = matchMedia('(min-width: 701px) and (hover: hover) and (pointer: fine)');
const inset = 10;

let returnAnimation: Animation | undefined;

function resetPanel() {
  returnAnimation?.cancel();
  panel.classList.remove('adjusted');
  for (const key of ['width', 'height', 'left', 'top']) panel.style.removeProperty(key);
}

function returnToCenter() {
  if (!panel.classList.contains('adjusted')) return;
  const from = panel.getBoundingClientRect();
  resetPanel();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Animate from the previous bounds after restoring the natural layout.
  const to = panel.getBoundingClientRect();
  const x = from.left - to.left + (from.width - to.width) / 2;
  const y = from.top - to.top + (from.height - to.height) / 2;
  returnAnimation = panel.animate([
    { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width}, ${from.height / to.height})` },
    { transform: 'none' },
  ], { duration: 650, easing: 'cubic-bezier(.22, 1.28, .34, 1)' });
}

function adjustPanel(rect: DOMRect, dx: number, dy: number, resize: boolean) {
  const right = innerWidth - inset;
  const bottom = innerHeight - 36;
  const width = resize ? Math.min(right - rect.x, Math.max(520, rect.width + dx)) : rect.width;
  const height = resize ? Math.min(bottom - rect.y, Math.max(360, rect.height + dy)) : rect.height;
  const left = resize ? rect.x : Math.max(inset, Math.min(right - width, rect.x + dx));
  const top = resize ? rect.y : Math.max(36, Math.min(bottom - height, rect.y + dy));
  panel.classList.add('adjusted');
  Object.assign(panel.style, {
    left: left + 'px', top: top + 'px', width: width + 'px', height: height + 'px',
  });
}

document.addEventListener('dblclick', event => {
  if (!desktop.matches) return;
  returnToCenter();
});

for (const control of panel.querySelectorAll<HTMLButtonElement>('.frame-control')) {
  const resize = control.classList.contains('resize');
  control.onpointerdown = start => {
    if (start.button !== 0 || !start.isPrimary) return;
    panel.getAnimations().forEach(animation => animation.finish());
    const rect = panel.getBoundingClientRect();
    let dragging = false;
    control.setPointerCapture(start.pointerId);
    control.onpointermove = event => {
      if (event.pointerId !== start.pointerId || !desktop.matches || !(event.buttons & 1)) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      if (!dragging && Math.hypot(dx, dy) < 4) return;
      dragging = true;
      adjustPanel(rect, dx, dy, resize);
    };
    control.onlostpointercapture = () => { control.onpointermove = null; };
  };
  control.onkeydown = event => {
    if (['Enter', 'Escape', ' '].includes(event.key)) {
      event.preventDefault();
      returnToCenter();
      return;
    }
    const dx = Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft');
    const dy = Number(event.key === 'ArrowDown') - Number(event.key === 'ArrowUp');
    if (!dx && !dy) return;
    event.preventDefault();
    returnAnimation?.cancel();
    adjustPanel(panel.getBoundingClientRect(), dx * 12, dy * 12, resize);
  };
}
window.addEventListener('resize', resetPanel);
desktop.addEventListener('change', resetPanel);

const mobileLayout = matchMedia('(max-width: 700px)');
const contactLinks = document.querySelector<HTMLElement>('.bottom .links')!;
function placeContactLinks() {
  document.querySelector(mobileLayout.matches ? '.hero' : '.bottom')!.append(contactLinks);
}
mobileLayout.addEventListener('change', placeContactLinks);
placeContactLinks();
