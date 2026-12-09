const projects = {
  pinkish: {
    kicker: '01 / Full-stack progressive web app',
    title: 'Pinkish Flower Shop',
    sections: [
      ['Problem & Context', 'Pinkish combines flower shopping with bouquet customization. Customers can build a bouquet in Craft Studio, create a Money Bouquet, and ask for support in the same application.'],
      ['System Architecture & Stack', 'React and TypeScript power the interface, Vite handles the build, and Firebase supports live application data. The site is built as a progressive web app.'],
      ['Key Engineering Challenges', 'Craft Studio and the Money Bouquet builder each require their own customization flow. The application also integrates AI support alongside the shopping experience.'],
      ['Outcome & Links', 'The application is available at pinkish.app. Its two builders and support integration can be explored in the live site.']
    ],
    links: [{ label: 'Visit pinkish.app ↗', href: 'https://pinkish.app' }, { label: 'GitHub profile ↗', href: 'https://github.com/iSkaDoodle' }]
  },
  macro: {
    kicker: '02 / Desktop automation',
    title: 'Link Start Macro / Mobile Portfolio Connector',
    sections: [
      ['Problem & Context', 'Desktop automation must respond to what is on screen rather than assume every action happens at a fixed time and position. Link Start Macro connects screen observations to repeatable actions.'],
      ['System Architecture & Stack', 'Python coordinates a deterministic finite-state machine. Computer vision scans regions of interest, OCR reads on-screen content, and a calibrated coordinate pipeline maps detections to actions.'],
      ['Key Engineering Challenges', 'The state machine defines when an action can run. ROI scanning limits visual inspection to the relevant area, while calibration handles the relationship between detected and clickable coordinates.'],
      ['Outcome & Links', 'The project combines visual detection, text recognition, and state control in one desktop automation engine. A public project repository was not supplied, so the GitHub link opens Daniel’s profile.']
    ],
    links: [{ label: 'GitHub profile ↗', href: 'https://github.com/iSkaDoodle' }]
  },
  sonlight: {
    kicker: 'Main Developer / Rental web prototype',
    title: 'SONLIGHT',
    sections: [
      ['Problem & Context', 'SONLIGHT is a light-and-sound rental prototype for people planning events. It brings shop browsing, equipment selection, and booking details into a connected set of pages. I was the Main Developer and built most of the codebase and core features.'],
      ['System Architecture & Stack', 'The site uses static HTML pages, CSS, and vanilla JavaScript. Shop data, the selected shop, account details, and booking details are handled in the browser with localStorage. There is no server-side booking system in the published source.'],
      ['Key Engineering Challenges', 'The shop page filters listings by rating and indoor or outdoor equipment. Selecting a shop stores its details for the shop and booking pages; the booking form then prepares a client-side confirmation and receipt.'],
      ['Outcome & Links', 'A published, multi-page coursework prototype that demonstrates client-side navigation and state passed between pages. Explore the live site and inspect the source code below.']
    ],
    links: [{ label: 'Live Site ↗', href: 'https://iskadoodle.github.io/SONLIGHT/' }, { label: 'GitHub Repo ↗', href: 'https://github.com/iSkaDoodle/SONLIGHT' }]
  },
  projectp: {
    kicker: '03 / Interactive motion portfolio',
    title: 'Project P',
    sections: [
      ['Problem & Context', 'A portfolio can show motion work directly, through interaction, instead of describing it only with static images.'],
      ['System Architecture & Stack', 'Project P uses vanilla HTML5 and Tailwind CSS for the page, Canvas for particle systems, custom CSS clip-path geometry for shapes, and Web Audio for synchronized sound effects.'],
      ['Key Engineering Challenges', 'The interaction coordinates Canvas particles, clipped CSS shapes, and audio cues so movement and sound respond together.'],
      ['Outcome & Links', 'An interactive motion portfolio that demonstrates these techniques in one experience. A public demo or repository URL was not supplied.']
    ],
    links: []
  }
};

const pinkishPreview = document.querySelector('.browser-viewport img');
pinkishPreview.addEventListener('error', () => { pinkishPreview.hidden = true; });

const flowDescriptions = {
  roi: 'Scan a defined screen region.',
  vision: 'Locate visual targets and read text with OCR.',
  state: 'Advance only when the expected state is detected.',
  action: 'Map the result to calibrated screen coordinates.'
};
document.querySelectorAll('[data-flow]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-flow]').forEach(node => {
      node.setAttribute('aria-pressed', String(node === button));
    });
    document.getElementById('flow-detail').textContent = flowDescriptions[button.dataset.flow];
  });
});

const dialog = document.getElementById('project-dialog');
const closeButton = dialog.querySelector('.dialog-close');
const sectionsContainer = document.getElementById('dialog-sections');
const linksContainer = document.getElementById('dialog-links');
let opener = null;

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
const closeMenu = () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('span').textContent = '+';
  navigation.classList.remove('is-open');
};
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.querySelector('span').textContent = open ? '+' : '−';
  navigation.classList.toggle('is-open', !open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeMenu();
});
window.matchMedia('(min-width: 651px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    opener = button;
    document.getElementById('dialog-kicker').textContent = project.kicker;
    document.getElementById('dialog-title').textContent = project.title;
    sectionsContainer.replaceChildren();
    project.sections.forEach(([heading, body]) => {
      const section = document.createElement('section');
      const title = document.createElement('h3');
      const copy = document.createElement('p');
      title.textContent = heading;
      copy.textContent = body;
      section.append(title, copy);
      sectionsContainer.append(section);
    });
    linksContainer.replaceChildren();
    project.links.forEach(({ label, href }) => {
      const link = document.createElement('a');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label;
      linksContainer.append(link);
    });
    dialog.showModal();
    closeButton.focus();
  });
});

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => opener?.focus());

const copyButton = document.getElementById('copy-email');
const copyToast = document.getElementById('copy-toast');
let toastTimer;
function showToast(message) {
  copyToast.textContent = message;
  copyToast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { copyToast.hidden = true; }, 3000);
}
copyButton.addEventListener('click', async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText('basilandj@gmail.com');
    copied = true;
  } catch {
    const helper = document.createElement('textarea');
    helper.value = 'basilandj@gmail.com';
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    try { copied = document.execCommand('copy'); } catch {}
    helper.remove();
  }
  showToast(copied ? 'Copied!' : 'Copy unavailable. Use the email link above.');
});

document.getElementById('year').textContent = new Date().getFullYear();
