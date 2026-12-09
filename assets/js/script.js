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

const copyToast = document.getElementById('copy-toast');
let toastTimer;
function showToast(message) {
  copyToast.textContent = message;
  copyToast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { copyToast.hidden = true; }, 3000);
}
async function copyEmail() {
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
  showToast(copied ? 'Copied!' : 'Copy unavailable. Use the email link.');
}
document.querySelectorAll('[data-copy-email]').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', copyEmail);
});

// Add a Formspree, Web3Forms, or Worker HTTPS URL here. Web3Forms also needs its access key.
const FORM_ENDPOINT = '';
const FORM_ACCESS_KEY = '';
const CONTACT_STORAGE_KEY = 'djb-contact-flow-v1';
const contactIntents = {
  ojt: {
    label: 'IT OJT / Internship',
    badge: '✓ IT OJT / INTERNSHIP',
    context: 'Available Jan 2027 • 486 required hours • Batangas / Hybrid / Remote',
    question: 'Where should I send my CV & OJT availability details?'
  },
  collaboration: {
    label: 'Backend / Full-Stack Collaboration',
    badge: '✓ BACKEND / FULL-STACK COLLABORATION',
    context: 'Stack: TypeScript, Python, Node.js, Cloudflare Workers, SQL, React',
    question: "What's the best email to discuss your project?"
  },
  general: {
    label: 'Technical Question / General Inquiry',
    badge: '✓ TECHNICAL QUESTION / GENERAL INQUIRY',
    context: '',
    question: 'Where should I reply to you?'
  }
};

const contactFlow = document.getElementById('contact-flow');
const flowPanels = [1, 2, 3].map(step => document.getElementById(`flow-step-${step}`));
const completePanel = document.getElementById('flow-complete');
const contactInput = document.getElementById('flow-contact');
const contactError = document.getElementById('flow-contact-error');
const noteInput = document.getElementById('flow-note');
const flowStatus = document.getElementById('flow-status');
let contactState = { intent: null, contact: '', note: '', outcome: null };
try {
  const saved = JSON.parse(localStorage.getItem(CONTACT_STORAGE_KEY));
  if (saved && contactIntents[saved.intent]) {
    contactState = {
      intent: saved.intent,
      contact: typeof saved.contact === 'string' ? saved.contact.slice(0, 320) : '',
      note: typeof saved.note === 'string' ? saved.note.slice(0, 180) : '',
      outcome: ['sent', 'draft'].includes(saved.outcome) ? saved.outcome : null
    };
  }
} catch {}
let activeStep = contactState.outcome ? 4 : contactState.contact ? 3 : contactState.intent ? 2 : 1;
let sending = false;

function saveContactState() {
  try { localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(contactState)); } catch {}
}

function validReply(value) {
  const reply = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply)) return reply;
  const urlText = /^(www\.)?linkedin\.com\//i.test(reply) ? `https://${reply}` : reply;
  try {
    const url = new URL(urlText);
    if (url.protocol === 'https:' && ['linkedin.com', 'www.linkedin.com'].includes(url.hostname.toLowerCase()) && /^\/(in|company)\/[^/]+/i.test(url.pathname)) return url.href;
  } catch {}
  return null;
}

function emailDraftUrl() {
  const intent = contactIntents[contactState.intent];
  const subject = `Portfolio contact: ${intent.label}`;
  const body = ['Hello Daniel,', '', `I'm reaching out about: ${intent.label}`, `Reply to me at: ${contactState.contact}`, ...(contactState.note ? [`Note: ${contactState.note}`] : []), '', 'Thanks,'].join('\n');
  return `mailto:basilandj@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function renderContact() {
  const step = contactState.outcome ? 4 : activeStep;
  flowPanels.forEach((panel, index) => { panel.hidden = step !== index + 1; });
  completePanel.hidden = step !== 4;
  document.getElementById('flow-reset').hidden = !contactState.intent;
  document.querySelector('.flow-kicker').textContent = `CONTACT / 0${Math.min(step, 3)}`;
  document.getElementById('flow-progress-label').textContent = step === 4 ? 'Complete' : `Step ${step} of 3`;
  document.querySelectorAll('.flow-dots i').forEach((dot, index) => {
    dot.classList.toggle('is-current', step === index + 1);
    dot.classList.toggle('is-done', step > index + 1);
  });

  const confirmations = document.getElementById('flow-confirmations');
  confirmations.replaceChildren();
  if (contactState.intent) {
    const intentBadge = document.createElement('span');
    intentBadge.className = 'flow-badge';
    intentBadge.textContent = contactIntents[contactState.intent].badge;
    confirmations.append(intentBadge);
  }
  if (contactState.contact) {
    const replyBadge = document.createElement('span');
    replyBadge.className = 'flow-badge';
    replyBadge.textContent = `✓ ${contactState.contact}`;
    confirmations.append(replyBadge);
  }
  confirmations.hidden = !confirmations.childElementCount;
  if (contactState.intent) {
    const intent = contactIntents[contactState.intent];
    const context = document.getElementById('flow-context');
    context.textContent = intent.context;
    context.hidden = !intent.context;
    document.getElementById('flow-contact-label').textContent = intent.question;
  }
  contactInput.value = contactState.contact;
  noteInput.value = contactState.note;
  if (step === 4) {
    const drafted = contactState.outcome === 'draft';
    document.getElementById('flow-complete-title').textContent = drafted ? 'Email draft ready' : '✓ Sent — Response on the way';
    document.getElementById('flow-complete-copy').textContent = drafted ? 'Finish sending the draft in your email app. If it did not open, use the link below.' : 'Your message was accepted by the contact service. You can use the direct links below now.';
    const draftLink = document.getElementById('flow-draft-link');
    draftLink.hidden = !drafted;
    if (drafted) draftLink.href = emailDraftUrl();
  }
  contactFlow.hidden = false;
}

function showContactStep(step, focusTarget) {
  activeStep = step;
  renderContact();
  focusTarget?.focus();
}

document.querySelectorAll('[data-intent]').forEach(button => {
  button.addEventListener('click', () => {
    if (contactState.intent !== button.dataset.intent) {
      contactState.contact = '';
      contactState.note = '';
      contactState.outcome = null;
    }
    contactState.intent = button.dataset.intent;
    saveContactState();
    showContactStep(2, contactInput);
  });
});

document.getElementById('flow-back-2').addEventListener('click', () => showContactStep(1, document.querySelector('[data-intent]')));
document.getElementById('flow-back-3').addEventListener('click', () => showContactStep(2, contactInput));
document.getElementById('flow-reset').addEventListener('click', () => {
  contactState = { intent: null, contact: '', note: '', outcome: null };
  try { localStorage.removeItem(CONTACT_STORAGE_KEY); } catch {}
  contactError.hidden = true;
  contactInput.removeAttribute('aria-invalid');
  flowStatus.hidden = true;
  showContactStep(1, document.querySelector('[data-intent]'));
});

document.getElementById('flow-step-2').addEventListener('submit', event => {
  event.preventDefault();
  const reply = validReply(contactInput.value);
  if (!reply) {
    contactError.textContent = 'Enter a valid email address or LinkedIn profile URL.';
    contactError.hidden = false;
    contactInput.setAttribute('aria-invalid', 'true');
    contactInput.focus();
    return;
  }
  contactError.hidden = true;
  contactInput.removeAttribute('aria-invalid');
  contactState.contact = reply;
  saveContactState();
  showContactStep(3, noteInput);
});
contactInput.addEventListener('input', () => {
  contactError.hidden = true;
  contactInput.removeAttribute('aria-invalid');
});

noteInput.addEventListener('input', () => {
  contactState.note = noteInput.value;
  saveContactState();
});

document.getElementById('flow-step-3').addEventListener('submit', async event => {
  event.preventDefault();
  if (sending) return;
  contactState.note = noteInput.value.trim();
  saveContactState();
  const endpointReady = /^https:\/\//i.test(FORM_ENDPOINT) && (!FORM_ENDPOINT.includes('web3forms.com') || FORM_ACCESS_KEY);
  if (endpointReady) {
    sending = true;
    const sendButton = document.getElementById('flow-send');
    sendButton.disabled = true;
    flowStatus.textContent = 'Sending your message…';
    flowStatus.hidden = false;
    const payload = new FormData();
    payload.append('subject', `Portfolio contact: ${contactIntents[contactState.intent].label}`);
    payload.append('intent', contactIntents[contactState.intent].label);
    payload.append('contact', contactState.contact);
    payload.append('message', contactState.note || 'No additional note.');
    if (contactState.contact.includes('@')) payload.append('email', contactState.contact);
    if (FORM_ACCESS_KEY) payload.append('access_key', FORM_ACCESS_KEY);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: payload, headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!response.ok) throw new Error('Submission failed');
      if (response.headers.get('content-type')?.includes('application/json')) {
        const result = await response.json();
        if (result.success === false) throw new Error('Submission rejected');
      }
      contactState.outcome = 'sent';
      saveContactState();
      showContactStep(4, document.getElementById('flow-complete-title'));
      return;
    } catch {
      flowStatus.textContent = 'The form could not send. Opening an email draft instead.';
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      sendButton.disabled = false;
    }
  }
  contactState.outcome = 'draft';
  saveContactState();
  showContactStep(4, document.getElementById('flow-complete-title'));
  window.location.href = emailDraftUrl();
});

renderContact();

document.getElementById('year').textContent = new Date().getFullYear();
