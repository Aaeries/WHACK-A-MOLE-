const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

menuToggle?.addEventListener('click', () => mobileNav?.classList.toggle('open'));

document.querySelectorAll('.mobile-nav a, .top-nav a').forEach(link => {
  link.addEventListener('click', () => mobileNav?.classList.remove('open'));
});

function observeVisible(elements, callback, options = {}) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) callback(entry.target, observer);
    });
  }, options);
  elements.forEach(el => observer.observe(el));
}

const navLinks = document.querySelectorAll('.top-nav a, .mobile-nav a');
observeVisible(document.querySelectorAll('section[id]'), section => {
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`);
  });
}, { rootMargin: '-30% 0px -55% 0px' });

observeVisible(document.querySelectorAll('.fade-in'), el => {
  el.classList.add('visible');
}, { threshold: 0.06 });

observeVisible(document.querySelectorAll('.dash-bars'), el => {
  el.querySelectorAll('.dash-bar-fill').forEach(bar => {
    bar.style.width = bar.dataset.width;
  });
}, { threshold: 0.2 });

document.querySelectorAll('.tabs').forEach(tabGroup => {
  const id = tabGroup.dataset.panels;
  const btns = tabGroup.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll(`[data-tab-group="${id}"]`);
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      btns.forEach(b => b.classList.toggle('active', b === btn));
      panels.forEach(p => p.classList.toggle('active', p.dataset.tab === tab));
    });
  });
});

const clockEl = document.getElementById('liveClock');
if (clockEl) {
  const tick = () => {
    clockEl.textContent = new Date().toLocaleString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric',
      year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  };
  tick();
  setInterval(tick, 1000);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const phase = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.timeline-row').forEach(row => {
      if (phase === 'all') row.classList.remove('hidden');
      else row.classList.toggle('hidden', row.dataset.phase !== phase);
    });
  });
});

const slides = [
  { title: 'Operation Insider Whack-A-Mole', body: '<p style="text-align:center;color:var(--text-dim);font-style:italic">Security Audit Findings · June 2026</p><p style="text-align:center;margin-top:1rem;color:var(--neon-pink)">UNIVERSITY SECURITY INVESTIGATION UNIT</p>' },
  { title: 'Executive Summary', items: ['High-severity insider threat: physical breach, data exfiltration, and personnel security failures', 'Recently resigned employee retained full access for 14 days after separation', 'Immediate remediation and governance reforms required'] },
  { title: 'What Happened', items: ['After-hours tailgating into Data Center server room at 11:37 PM', 'Confidential data copied to personal USB device across 5 university facilities', 'Audit logs deliberately deleted; detection delayed by systemic control gaps'] },
  { title: 'Root Causes', items: ['Broken offboarding process (HR-IT-Facilities disconnect)', 'Inadequate physical anti-tailgating controls and CCTV blind spots', 'Absent endpoint DLP and continuous monitoring', 'Stale policies and no vulnerability management program for 3+ years'] },
  { title: 'Impact', items: ['2,400+ records potentially exposed (FERPA, HR, faculty data)', 'High financial, legal, and reputational risk to the university', 'Regulatory notification obligations under active legal review'] },
  { title: 'Immediate Actions (0–30 Days)', items: ['Deactivate all residual credentials; recover university-issued devices', 'Deploy USB lockdown and endpoint DLP on all managed endpoints', 'Remediate CCTV blind spots; enable SOC alerting for after-hours access', 'Initiate legal hold and victim notification assessment'] },
  { title: 'Strategic Improvements (30–180 Days)', items: ['Mantrap installation at Tier-1 facilities', 'Automated HR-triggered deprovisioning workflow', 'Quarterly vulnerability assessments and annual third-party audit', 'Forensic readiness program and tested incident response plan'] },
  { title: 'Governance & Accountability', items: ['Establish Security Governance Committee with quarterly board reporting', 'Assign executive sponsor for security program funding', 'Track remediation milestones with board-level visibility'] },
  { title: 'Questions & Next Steps', items: ['Full forensic report delivery: July 2026', 'Remediation roadmap approval requested from university leadership', 'Budget allocation for physical and technical control upgrades'] },
];

let currentSlide = 0;
const slideViewer = document.getElementById('slideViewer');
const slideCounter = document.getElementById('slideCounter');
const slideNav = document.getElementById('slideNav');

function renderSlide(idx) {
  currentSlide = idx;
  const slide = slides[idx];
  let html = `<div class="slide-num">▶ SLIDE ${idx + 1} / ${slides.length}</div><h3>${slide.title}</h3>`;
  if (slide.items) html += '<ul>' + slide.items.map(item => `<li>${item}</li>`).join('') + '</ul>';
  else html += slide.body;
  slideViewer.innerHTML = html;
  slideCounter.textContent = `${idx + 1} / ${slides.length}`;
  slideNav?.querySelectorAll('button[data-slide]').forEach((btn, i) => btn.classList.toggle('active', i === idx));
}

if (slideViewer) {
  slides.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.textContent = String(i + 1);
    btn.dataset.slide = i;
    btn.addEventListener('click', () => renderSlide(i));
    slideNav?.appendChild(btn);
  });
  document.getElementById('slidePrev')?.addEventListener('click', () => renderSlide((currentSlide - 1 + slides.length) % slides.length));
  document.getElementById('slideNext')?.addEventListener('click', () => renderSlide((currentSlide + 1) % slides.length));
  renderSlide(0);
}

const workflowSteps = document.querySelectorAll('.workflow-step[data-step]');
let workflowIndex = 0;
if (workflowSteps.length) {
  setInterval(() => {
    workflowSteps.forEach(step => step.classList.remove('active'));
    workflowSteps[workflowIndex]?.classList.add('active');
    workflowIndex = (workflowIndex + 1) % workflowSteps.length;
  }, 2500);
}

const terminalBody = document.getElementById('terminalBody');
if (terminalBody) {
  const lines = [
    { text: '> initiating forensic_imaging.exe', cls: 'dim' },
    { text: '[OK] Write-blocker connected — READ-ONLY', cls: 'ok' },
    { text: '[OK] Bit-for-bit image — UNIV-WS-4471', cls: 'ok' },
    { text: '[OK] SHA-256: a3f8c2e91b... VERIFIED', cls: 'ok' },
    { text: '[OK] USBSTOR — 6 device connections', cls: 'ok' },
    { text: '[OK] File carving — 47 documents recovered', cls: 'ok' },
    { text: '[!] Security.evtx — DELETED (fragments recovered)', cls: 'err' },
    { text: '[*] CHAIN OF CUSTODY: ACTIVE — Transfer #001', cls: 'warn' },
    { text: '> status: INVESTIGATION_ONGOING<span class="terminal-cursor">_</span>', cls: 'ok' },
  ];
  let lineIndex = 0;
  const showNextLine = () => {
    if (lineIndex >= lines.length) return;
    const line = lines[lineIndex++];
    const row = document.createElement('div');
    row.className = 'terminal-line';
    row.innerHTML = `<span class="${line.cls}">${line.text}</span>`;
    terminalBody.appendChild(row);
    setTimeout(showNextLine, 380);
  };
  observeVisible([terminalBody], () => showNextLine(), { threshold: 0.2 });
}

document.querySelectorAll('.fp-step').forEach(step => {
  step.addEventListener('click', () => {
    document.querySelectorAll('.fp-step').forEach(s => {
      s.style.borderColor = '';
      s.style.boxShadow = '';
    });
    step.style.borderColor = 'var(--neon-green)';
    step.style.boxShadow = 'var(--glow-g)';
  });
});

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (!header) return;
  header.style.borderBottomColor = window.scrollY > 80
    ? 'rgba(0, 255, 136, 0.5)'
    : 'rgba(0, 255, 136, 0.25)';
}, { passive: true });
