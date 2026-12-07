const { projects, notes, github, linkedin, email } = portfolio;
const uoftPrograms = [
  { title: 'Robotics for Sustainable Economic Growth Around the World', month: 'July 2025', slug: 'autonomous-line-following-robot', summary: 'My team built and programmed an autonomous line-following robot.', contributions: ['Arduino programming and C++ control logic; motor control, sensor integration and PID-style movement adjustments', 'Team coordination, role assignment, testing and troubleshooting'] },
  { title: 'Exploring the Engineering Toolkit: Virtual Reality', month: 'July 2025', slug: 'vr-game-prototype', summary: 'I built a JavaScript VR game prototype inspired by Clash Royale with more than 1,000 lines of JavaScript.', contributions: ['3D visuals, programmed interactions and game logic', 'Debugging, user experience and virtual-environment design'] },
  { title: 'Exploring the Brain: From Neurons to Prosthetics', month: 'August 2025', slug: 'prosthetic-hand-prototype', summary: 'I designed and programmed a servo-actuated prosthetic-hand prototype with Arduino.', contributions: ['Neuroengineering activities on how electrical signals, nerves and muscles drive movement', 'Robotic actuation and assistive technology'] }
];
const projectRoute = project => '#projects/' + project.slug.toLowerCase();
const formatDate = date => new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date));
const time = date => `<time datetime="${date}">${formatDate(date)}</time>`;
const tagList = tags => `<ul class="tags" aria-label="Technologies">${tags.map(tag => `<li>${tag}</li>`).join('')}</ul>`;
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const cta = (href, label, primary = false) => `<a class="button${primary ? ' primary' : ''}" href="${href}">${label} ${arrow}</a>`;
const external = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span><span class="sr"> (opens in a new tab)</span></a>`;
const heading = (label, title, text = '') => `<header class="page-heading"><p class="meta">${label}</p><h1 tabindex="-1">${title}</h1>${text ? `<p class="lead">${text}</p>` : ''}</header>`;
const crumb = (href, label) => `<a class="back" href="${href}">← ${label}</a>`;
const image = ([src, alt], lazy = true) => `<img src="${src}" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
const gallery = images => `<div class="gallery" aria-label="Image gallery">${images.map((item, i) => `<figure><button class="gallery-thumb" type="button" data-src="${item[0]}" data-caption="${item[1]}" aria-label="Enlarge image ${i + 1}: ${item[1]}">${image(item)}</button><figcaption>${item[1]}</figcaption></figure>`).join('')}</div>`;
const itemImage = (project, useCover = true) => `<div class="project-art ${useCover && project.cover ? 'photo' : project.slug === 'mooncake' ? 'diagram' : ''}">${useCover && project.cover ? image(project.cover) : project.images?.length ? image(project.images[0]) : `<!-- PLACEHOLDER: project photo --><span role="img" aria-label="${project.title}">${project.title.split(/\s+/).map(word => word[0]).join('')}</span>`}</div>`;
const noteDate = note => note.dateLabel || time(note.date);
const projectMeta = project => `${project.label}${project.date ? ' · ' + project.date.slice(0, 4) : ''}`;
const sequence = (records, current, href) => `<div class="sequence">${records[current - 1] ? cta(href(records[current - 1]), '← ' + records[current - 1].title) : '<span>Start of sequence</span>'}${records[current + 1] ? cta(href(records[current + 1]), records[current + 1].title) : '<span>End of sequence</span>'}</div>`;

const views = {
  home() {
    return `<section class="home-hero">
      <div class="hero-copy">
        <p class="meta"><span class="signal"></span> Engineering I · McMaster University</p>
        <h1 tabindex="-1">Hi, I’m Hamez<span class="punct">.</span><br><em>I build things<br class="wide-only"> that move.</em></h1>
        <p class="lead">I’m an Engineering I student at McMaster University, most interested in robotics and embedded systems, where sensors, code and motors have to work together. I’ve built Arduino robots in C++ with infrared and ultrasonic sensors, a simulated rover in Python and ROS 2, and I prototype with CAD and 3D printing. My 2-person team also won the McMaster Re-Engineering competition finals with a lunar rescue litter concept.</p>
        <p class="lead">I want to build a career in embedded systems and hardware, writing the code that makes physical machines work, and grow that into robotics engineering, building autonomous systems that sense, decide and move in the real world.</p>
        <div class="actions">${cta('#projects', 'Explore my projects', true)}${cta('#resume', 'Resume')}${cta('#contact', 'Contact')}</div>
        <div class="interest" id="interest"><span class="meta">On my workbench</span><div><button id="interest-button" type="button" aria-label="Next workbench topic"><span>Robotics</span> <span aria-hidden="true">↻</span></button><button id="interest-pause" type="button" aria-pressed="false" aria-label="Pause topic rotation">Ⅱ</button></div></div>
      </div>
      <div class="sky-panel">
        <figure class="hero-photo"><img src="assets/hamez-portrait.jpg" alt="Hamez Sheikh presenting at the McMaster Re-Engineering Competition finals" width="620" height="775" decoding="async"></figure>
        <div class="sky-caption"><span id="sky-label"></span><time id="local-clock"></time></div>
      </div>
    </section>
    <section class="home-work" aria-labelledby="work-heading">
      <header class="section-head"><h2 id="work-heading">From the workbench</h2><a href="#projects">View work index ${arrow}</a></header>
      <div class="home-grid">
        <div class="carousel" aria-label="Featured work"><div id="feature-slide"></div><div class="carousel-controls"><fieldset><legend class="sr">Select featured project</legend>${projects.map((p, i) => `<label title="${p.title}"><input type="radio" name="feature" value="${i}" aria-label="${p.title}" ${i === 0 ? 'checked' : ''}><span aria-hidden="true"></span></label>`).join('')}</fieldset><button id="feature-pause" type="button" aria-label="Pause featured rotation" aria-pressed="false">Ⅱ</button><span id="feature-position" class="meta"></span></div></div>
        <div class="snapshot"><h3>At a glance</h3><a href="#projects/mooncake"><small>McMaster Re-Engineering finals</small><strong>Winners with Mooncake ${arrow}</strong></a><a href="#experience"><small>McMaster University</small><strong>Engineering I ${arrow}</strong></a><a href="#logbook"><small>Notes and images</small><strong>Robotics and prototyping ${arrow}</strong></a><div class="social-shortcuts">${external(github, 'GitHub')}${external(linkedin, 'LinkedIn')}</div></div>
      </div>
    </section>
    <div class="metrics" aria-label="Project and competition highlights">
      ${[[1,'st','at the McMaster finals','#projects/mooncake'],[4,'','original public repositories','#projects'],[2,'','days of finals presentations','#projects/mooncake:presentations']].map(([value, suffix, label, href]) => `<a href="${href}"><span class="sr">${value}${suffix}</span><strong aria-hidden="true" data-count="${value}" data-suffix="${suffix}">${value}${suffix}</strong><span>${label} ${arrow}</span></a>`).join('')}
    </div>
    ${portfolio.workbenchNote ? `<aside class="workbench-note"><p class="meta">Workbench note · ${time(portfolio.release)}</p><p>${portfolio.workbenchNote}</p><a href="#logbook/notes/when-range-data-goes-stale">Read the rover note ${arrow}</a></aside>` : ''}
    <section id="contact-block" class="contact-section" aria-labelledby="contact-title">
      <p class="meta">Contact</p>
      <h2 id="contact-title">Say <em>hello.</em></h2>
      <div class="contact-layout">
        <div>
          <p class="contact-intro">I'm open to internships, project collaborations and good conversations about robotics. Pick a channel or send a note.</p>
          <dl class="contact-details">
            <div><dt>Email</dt><dd><button type="button" class="copy-email" data-copy="hamezsheikhh@gmail.com" aria-label="Copy email address hamezsheikhh@gmail.com">hamezsheikhh@gmail.com <span class="copy-hint" aria-hidden="true">Copy</span></button></dd></div>
            <div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/hamezsheikh/">linkedin.com/in/hamezsheikh</a></dd></div>
            <div><dt>GitHub</dt><dd><a href="https://github.com/hamez-sheikh">github.com/hamez-sheikh</a></dd></div>
            <div><dt>Location</dt><dd>Hamilton, ON</dd></div>
          </dl>
        </div>
        <form id="contact-form" novalidate>
          <div class="contact-names">
            <div><label for="contact-first">First name</label><input id="contact-first" name="first" autocomplete="given-name" placeholder="Alex" aria-describedby="contact-first-error" required><p class="field-error" id="contact-first-error"></p></div>
            <div><label for="contact-last">Last name</label><input id="contact-last" name="last" autocomplete="family-name" placeholder="Lee" aria-describedby="contact-last-error" required><p class="field-error" id="contact-last-error"></p></div>
          </div>
          <div><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" aria-describedby="contact-email-error" required><p class="field-error" id="contact-email-error"></p></div>
          <div><label for="contact-message">Message</label><textarea id="contact-message" name="message" placeholder="Your message" aria-describedby="contact-message-error" required></textarea><p class="field-error" id="contact-message-error"></p></div>
          <div class="hp" aria-hidden="true"><label for="contact-honey">Leave unchecked</label><input id="contact-honey" name="botcheck" type="checkbox" tabindex="-1" autocomplete="off"></div>
          <button type="submit">Send message</button>
          <p id="contact-status" role="status" aria-live="polite" tabindex="-1"></p>
          <p id="contact-fallback" hidden><button type="button" class="copy-email" data-copy="hamezsheikhh@gmail.com">Copy email</button></p>
        </form>
      </div>
    </section>`;
  },
  about() {
    return `${heading('About', 'Hi, I’m Hamez.', 'I’m in Engineering I at McMaster University, where I started in September 2026. Give me a sensor, some code and something that moves, and I’ll see what I can make them do together.')}
    <div class="split">
      <section class="panel"><h2>From sensors to motion</h2><p>I like building robots that have something to figure out. On my Arduino car, that’s when to turn away from an obstacle. In my Python and ROS 2 rover simulation, it’s also when to stop because the sensor has gone quiet. I use CAD and 3D printing for hands-on prototypes.</p><h3>How I work</h3><ul><li>I start with what the sensor can tell me, whether it’s an echo, a line or a color.</li><li>I keep the rover’s decision logic in plain Python so I can test it on its own.</li><li>I share flowcharts and demo videos so you can follow the decisions and see the hardware move.</li></ul>${cta('#logbook', 'Open the logbook')}<details><summary>A small note from the workbench</summary><p>The <a href="${projectRoute(projects[2])}">conveyor flowchart</a> is a good place to see how the sensor readings become a physical action.</p></details></section>
      <figure class="portrait"><img src="assets/hamez-portrait.jpg" alt="Hamez Sheikh presenting at the McMaster Re-Engineering Competition finals" width="480" height="600" decoding="async"></figure>
    </div>
    <a class="award panel" href="#projects/mooncake"><span class="award-number">1st</span><span><strong>McMaster Re-Engineering finals</strong><small>My teammate Aarav and I won the finals and a prize with our lunar rescue litter concept.</small></span>${arrow}</a>`;
  },
  experience() {
    return `${heading('Experience', 'Learning by building.', 'I’ve wired and tested robots with classmates, written code to steer them and presented a rescue litter designed for the Moon. I bring that hands-on work with me into Engineering I.')}
    <div class="split"><div class="timeline">
      <h2>Education</h2><a href="#about"><span class="meta">McMaster University · September 2026 to present</span><strong>B.Eng. Engineering I</strong><span>I’m using Engineering I to build on what I’ve learned from robotics and hands-on prototypes.</span></a>
      <p><strong>Milton District High School</strong><br><span class="meta">September 2022 to June 2026</span></p>
      <h2>Teams & competition</h2><a href="#projects/mooncake"><span class="meta">McMaster Re-Engineering finals</span><strong>Bad Boys · Winners</strong><span>I presented Mooncake on both days of the finals and our team won the competition and a prize.</span></a><p>Presenting Mooncake gave me practice explaining how the wheels, brakes and cost fit into the same rescue plan.</p>
      <h2>Milton District High School activities</h2>
      <ul><li>Robotics Club</li><li>Programming Club</li><li>DECA · Top 10 overall at Ontario Regionals and Top 15 in role-play at Ontario Provincials</li></ul><p>I got practice tracking down faults with a team and explaining my reasoning under time pressure.</p>
      <h2>Volunteer experience</h2>
      <p><strong>Volunteer Tutor</strong><br>PL Robertson Elementary School · November 2025 to April 2026<br>I tutored a Grade 5 student weekly in math and English.</p><p>Tutoring gave me practice breaking down a concept into steps someone else could work through on their own.</p>
      <h2>University Engineering Program</h2>
      <p class="meta">University of Toronto</p><p>I got to work with feedback in different forms, from steering a robot back onto a line to refining how a player interacts with a virtual world.</p>
      ${uoftPrograms.map(program => `<article><h3><a href="#projects/${program.slug}">${program.title}</a></h3><p class="meta">${program.month}</p><p>${program.summary}</p><ul>${program.contributions.map(item => `<li>${item}</li>`).join('')}</ul></article>`).join('')}
    </div><aside class="panel toolkit"><h2>My toolkit</h2><p>I reach for Python to test rover logic on its own and Arduino and C++ to put a sensor and a motor on the same bench.</p><h3>Software</h3>${tagList(['Python', 'ROS 2', 'rclpy', 'colcon', 'pytest', 'C++', 'HTML', 'JavaScript', 'Canvas'])}<h3>Hardware</h3>${tagList(['Arduino', 'IR and ultrasonic sensors', 'Servos', 'DC motors', 'Prototyping'])}<h3>Challenge framework</h3><p>I forked AntWorld, which uses C++20, CMake and CTest.</p><a href="#projects:fork">See the fork in my index ${arrow}</a></aside></div>`;
  },
  projects(filter) {
    const usedCategories = new Set(projects.flatMap(project => project.categories));
    usedCategories.add('Software');
    const preferredCategories = ['Robotics', 'Hardware', 'Software', 'Mechanical Design'];
    const categories = ['All', ...preferredCategories.filter(label => usedCategories.has(label)),
      ...[...usedCategories].filter(label => !preferredCategories.includes(label))];
    const current = categories.find(label => filterKey(label) === filter) || 'All';
    const showFork = current === 'All' || current === 'Software';
    const visible = projects.slice(1).concat(projects[0]).filter(project => current === 'All' || project.categories.includes(current));
    return `${heading('Projects', 'The work index.', 'Four original builds and a lunar rescue design concept.')}
    ${filters('projects', categories, current, visible.length + Number(showFork), 'project')}
    <div class="project-grid">${visible.map(project => `<article class="project-card">${itemImage(project)}<div class="card-body"><p class="meta">${projectMeta(project)}${project.categories.length ? ' · ' + project.categories.join(' / ') : ''}</p><h2><a href="${projectRoute(project)}">${project.title}</a></h2><p>${project.summary}</p><button type="button" data-preview="${projects.indexOf(project)}">Quick preview ${arrow}</button></div></article>`).join('') || (showFork ? '' : '<p>No projects match this filter.</p>')}</div>
    ${showFork ? `<section class="panel fork" id="fork"><p class="meta">Fork · ${time('2026-10-01')}</p><h2>AntWorld Development Challenge</h2><p>I forked the C++20 framework for a simulation with eight ants, food, pheromones and terrain energy costs. The supplied applicant function has no implemented algorithm.</p>${tagList(['C++20', 'CMake', 'CTest'])}${external(github + '/CAV-EIC-Y1-Dev-Challenge', 'View fork on GitHub')}</section>` : ''}`;
  },
  project(project) {
    const repo = github + '/' + project.slug;
    return `${crumb('#projects', 'Projects')}${heading(projectMeta(project), project.title, project.summary)}
    <div class="split case-grid"><div>${itemImage(project)}</div><section class="panel"><h2>How it works</h2><p>${project.detail}</p><p class="meta">Repository opened ${time(project.date)}</p>${tagList(project.tags)}<div class="actions">${external(repo, 'View repository')}${external(project.video || repo + '/blob/main/' + project.videoFile, 'Watch demo video')}</div></section></div>
    <section><header class="section-head"><h2>Build gallery</h2><a href="#logbook/albums/${project.slug.toLowerCase()}">Open album ${arrow}</a></header>${gallery(project.images)}</section>`;
  },
  mooncake(fromProjects) {
    return `${fromProjects ? crumb('#projects', 'Projects') : ''}${heading('Re-Engineering · McMaster finals', 'Mooncake.', 'In November 2026, our 2-person team, Aarav Singla and I, redesigned a rescue litter wheel for lunar medical evacuation. We competed as Bad Boys, won the McMaster Re-Engineering competition finals and took home a prize.')}
    <div class="split case-grid"><div>${itemImage(projects[0], false)}<p class="caption">Concept sketch by Bad Boys · Hamez Sheikh and Aarav Singla</p></div>
    <section class="panel" id="presentations"><p class="meta">Competition result</p><h2>Winners</h2><p><strong>Day 1.</strong> I presented our concept to the Re-Engineering competition lead.</p><p><strong>Day 2.</strong> I presented it to industry professionals.</p><a href="#logbook/trips/mooncake-finals">Finals archive ${arrow}</a></section></div>
    <div class="split case-reading"><section><h2>One rescuer, no rover</h2><p>We designed around a fully suited astronaut of up to 343 kg, a route of about 2 km and slopes up to 20°. We started with Cascade Rescue’s 7 kg Terra Tamer, a single pneumatic wheel with a disc brake, and a Ferno Model 71 basket stretcher rated for 272 kg.</p><p>The Earth setup depends on help with side-to-side balance. We also had to account for an astronaut’s life-support backpack, abrasive dust, vacuum, extreme temperatures and reduced traction.</p></section>
    <section><h2>Five design changes</h2><ol><li>Two 660 mm airless wheels on an 850 mm track, with titanium tread and proposed superelastic nickel-titanium spokes inspired by NASA.</li><li>A low aluminum bed with titanium rails, restraints and backpack clearance.</li><li>Spring-applied hub brakes to hold the litter stationary.</li><li>A forward tow frame, hip harness and glove-accessible controls.</li><li>Protected hubs and bearings to reduce dust ingress.</li></ol></section></div>
    <section><header class="section-head"><h2>Design sketches</h2><a href="#logbook/albums/mooncake">Open album ${arrow}</a></header>${gallery(projects[0].images)}</section>
    <div class="split case-reading"><section><h2>Mass and cost estimates</h2><p>We estimated 28 kg for the litter, including 4 kg of contingency, and about 371 kg loaded. At lunar gravity (1.62 m/s²), that’s about 601 N versus 3,640 N on Earth. The mass and inertia stay the same.</p>
    <table><caption>Preliminary costs in US dollars</caption><thead><tr><th scope="col">Item</th><th scope="col">Estimate</th></tr></thead><tbody>
    <tr><th scope="row">Terra Tamer + Ferno basket</th><td>$2,485 + $1,579 = $4,064</td></tr><tr><th scope="row">Custom wheels</th><td>$3,000 to $6,000</td></tr><tr><th scope="row">Bed and frame</th><td>$1,500 to $3,000</td></tr><tr><th scope="row">Brakes and hubs</th><td>$700 to $1,400</td></tr><tr><th scope="row">Harness, restraints and fittings</th><td>$400 to $800</td></tr><tr><th scope="row">Fabrication and assembly</th><td>$2,500 to $5,000</td></tr><tr><th scope="row">Mooncake subtotal</th><td>$8,100 to $16,200</td></tr></tbody></table>
    <p class="caption">Mooncake comes to roughly two to four times the Earth baseline. The report rounds the low estimate to $8,000. Both estimates exclude qualification, testing and operations. Custom wheels are the largest cost and a major technical uncertainty.</p></section>
    <section><h2>What we’d test next</h2><p>The wide, low bed aims to reduce tipping and patient movement. The harness and protected hubs aim to reduce fatigue and failures. Our concept adds bulk, cost and weight. A lone rescuer may struggle uphill and the holding brake leaves controlled descent unresolved.</p><p>We’d weigh the design, explore a folding frame, test spoke loading, fatigue and temperature behavior, and check brakes and hubs in dust, cold and vacuum. We’d also check suited loading, restraints and glove fit, and measure traction and stopping on simulated regolith and slopes. NEEMO 23 was an external rehearsal we used as precedent. Our estimates and the full slope and distance envelope still need validation.</p>
    </section></div>
    <section><header class="section-head"><h2>At the finals</h2><a href="#logbook/trips/mooncake-finals">Finals archive ${arrow}</a></header>${gallery(projects[0].photos)}</section>`;
  },
  logbook(filter) {
    const categories = ['All', ...new Set(notes.map(note => note.category))];
    const current = categories.find(label => filterKey(label) === filter) || 'All';
    const visible = notes.filter(note => current === 'All' || note.category === current);
    return `${heading('Logbook', 'Field notes & images.', 'I keep notes on things like getting a conveyor’s timing right and giving a rover a reason to stop. I’ve put the photos and drawings here too.')}
    <section><h2 style="position:relative">Field notes<a href="flashcards/" aria-label="Study" style="position:absolute;right:0;bottom:0;width:6px;height:6px;border-radius:50%;background:var(--muted);opacity:.18"></a></h2>${filters('logbook', categories, current, visible.length, 'note')}
    <div class="note-index">${visible.map(note => {
      const firstParagraph = note.paragraphs[0] || '';
      const teaser = firstParagraph.match(/^.*?[.!](?=\s|$)/)?.[0] || firstParagraph;
      return `<a href="${noteRoute(note)}"><span class="note-meta"><span class="meta">${noteDate(note)} · ${note.category} · ${readTime(note)} min read</span>${note.mood ? `<span class="note-mood">${note.mood}</span>` : ''}</span><strong>${note.title} ${arrow}</strong>${teaser ? `<span class="note-teaser">${teaser}</span>` : ''}</a>`;
    }).join('') || '<p>No notes match this filter.</p>'}</div></section>
    <section><header class="section-head"><h2>Photography & drawings</h2></header><div class="project-grid">${projects.map(project => `<a class="album-card project-card" href="${albumRoute(project)}">${itemImage(project)}<span class="card-body"><span class="meta">${project.date ? time(project.date) + ' · ' : ''}${project.images.length} images</span><strong>${project.title} ${arrow}</strong></span></a>`).join('')}
    <a class="album-card project-card finals-card" href="#logbook/trips/mooncake-finals"><div class="project-art photo"><img src="assets/re-eng/mooncake-presenting-team.jpg" alt="Presenting at the Re-Engineering finals" loading="lazy" decoding="async"></div><span class="card-body"><span class="meta">McMaster University · 2 days</span><strong>Re-Engineering finals ${arrow}</strong></span></a></div></section>`;
  },
  note(note, index) {
    const project = projects[note.project];
    return `${crumb('#logbook', 'Logbook')}${heading('Field note · ' + note.category, note.title)}
    <article class="prose">
      <header class="note-meta note-strip"><span class="meta">${noteDate(note)} · ${readTime(note)} min read</span>${note.mood ? `<span class="note-mood">${note.mood}</span>` : ''}</header>
      <div class="note-copy">${note.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}</div>
      ${note.tools?.length ? `<section><h2>On the bench</h2>${tagList(note.tools)}</section>` : ''}
      ${note.lesson ? `<aside class="note-lesson"><h2>Lesson</h2><p>${note.lesson}</p></aside>` : ''}
      <a href="${projectRoute(project)}">Read the case study ${arrow}</a>
    </article>${sequence(notes, index, noteRoute)}`;
  },
  album(project, index) {
    return `${crumb('#logbook', 'Logbook')}${heading('Album · ' + project.images.length + ' images', project.title, project.date ? time(project.date) : 'Concept drawings by Bad Boys')}
    <div class="album-hero">${itemImage(project, false)}</div><section><header class="section-head"><h2>Contact sheet</h2><a href="${projectRoute(project)}">Case study ${arrow}</a></header>${gallery(project.images)}</section>${sequence(projects, index, albumRoute)}`;
  },
  finals(day) {
    const base = '#logbook/trips/mooncake-finals';
    const days = [{ title: 'Day 1', slug: 'day-1', audience: 'the Re-Engineering competition lead' }, { title: 'Day 2', slug: 'day-2', audience: 'industry professionals' }];
    const index = days.findIndex(entry => entry.slug === day);
    if (day && index < 0) return views.missing('#logbook', 'Logbook');
    return `${crumb(day ? base : '#logbook', day ? 'Finals overview' : 'Logbook')}
    ${heading('McMaster University · Re-Engineering finals', day ? days[index].title : 'Two days at the finals.', day ? `I presented Mooncake to ${days[index].audience}.` : 'I presented our lunar rescue litter concept across two days. Our team, Bad Boys, won the finals and a prize.')}
    <div class="album-hero">${itemImage(projects[0])}</div>
    ${day ? `<p class="caption">Mooncake concept drawing by Bad Boys.</p>${sequence(days, index, entry => base + '/' + entry.slug)}` : `<div class="timeline">${days.map(entry => `<a href="${base}/${entry.slug}"><strong>${entry.title}</strong><span>Presentation to ${entry.audience}</span></a>`).join('')}</div>`}
    <p class="actions"><a href="#projects/mooncake">Mooncake case study ${arrow}</a><a href="#logbook/albums/mooncake">Design album · ${projects[0].images.length} images ${arrow}</a></p>`;
  },
  resume() {
    return `${heading('Resume', 'Hamez Sheikh')}
    <div class="actions"><a class="button primary" href="assets/Hamez_Sheikh_Resume.pdf" download target="_blank" rel="noopener">Download PDF</a></div>
    <div class="resume-sections">
      <section class="panel">
        <h2>Education</h2>
        <h3>McMaster University</h3>
        <p class="meta">Hamilton, ON | September 2026 - Present</p>
        <p>Bachelor of Engineering (B.Eng.), Engineering I</p>
        <h3>Milton District High School</h3>
        <p class="meta">September 2022 to June 2026</p>
      </section>
      <section class="panel">
        <h2>Skills</h2>
        <p><strong>Programming &amp; Frameworks:</strong> Python, C++, JavaScript, HTML, ROS 2 Jazzy</p>
        <p><strong>Embedded Systems &amp; Hardware:</strong> Arduino, Sensor Interfacing, PWM Motor Control, Circuit Prototyping, Soldering</p>
        <p><strong>Development &amp; Testing:</strong> Git, GitHub, colcon, pytest, Visual Studio Code, Arduino IDE</p>
        <p><strong>CAD &amp; Fabrication:</strong> Autodesk Inventor, AutoCAD, Tinkercad, 3D Printing</p>
      </section>
      <section class="panel">
        <h2>Projects</h2>
        <article class="resume-entry">
          <h3>ROS 2 Autonomous Rover Controller</h3>
          <p class="meta">Python, ROS 2 Jazzy, Linux, pytest | July 2026</p>
          <ul>
            <li>Developed a modular rover-control system with separate ROS 2 nodes for simulated range sensing, motion control, and system monitoring</li>
            <li>Implemented obstacle-avoidance logic that converts sensor measurements into forward and turning velocity commands in real time</li>
            <li>Built a fail-safe watchdog that stops the rover when sensor data becomes stale, verified through automated tests and terminal demonstrations</li>
          </ul>
        </article>
        <article class="resume-entry">
          <h3>Autonomous Line-Following Robot</h3>
          <p class="meta">Arduino, C++, IR Sensors, Motor Shield, 4x DC Motors | July 2025</p>
          <ul>
            <li>Built one four-wheel robot at the University of Toronto Robotics for Sustainable Economic Growth Around the World program.</li>
            <li>Coded embedded C++ control logic to process IR sensor input and regulate four DC motors for real-time path correction</li>
            <li>Led a 4-person team in integrating sensors, a motor shield, and a custom 4WD chassis while troubleshooting electrical and mechanical issues</li>
            <li>Achieved a 38-second course completion by calibrating a PID-style feedback loop for responsive speed and alignment adjustments</li>
          </ul>
        </article>
        <article class="resume-entry">
          <h3>Automated Recycling Conveyor Belt</h3>
          <p class="meta">Arduino, C++, Color Sensor, L298N Driver, Servo Motor | January 2026</p>
          <ul>
            <li>Designed a 20cm belt-drive system using an L298N driver and DC motor, with a servo-actuated gate for material separation</li>
            <li>Developed embedded sorting logic that interprets TCS3200 color data and routes items into three distinct material bins</li>
            <li>Achieved throughput of 12 items/min by calibrating PWM motor speeds and servo timing for reliable high-frequency sorting cycles</li>
          </ul>
        </article>
      </section>
      <section class="panel">
        <h2>University Engineering Program</h2>
        <p class="meta">University of Toronto</p>
        ${uoftPrograms.map(program => `<article class="resume-entry"><h3><a href="#projects/${program.slug}">${program.title}</a></h3><p class="meta">${program.month}</p><p>${program.summary}</p></article>`).join('')}
      </section>
      <section class="panel">
        <h2>Leadership and Activities</h2>
        <article class="resume-entry">
          <h3>Re-Engineering Competition, Winner</h3>
          <p class="meta">McMaster University | Nov 2026</p>
          <ul>
            <li>Won the finals with a 2-person team, redesigning a rescue litter wheel for lunar medical evacuation</li>
            <li>Proposed airless NiTi-spoke wheels, a titanium-aluminium litter, and spring-applied brakes, with a cost analysis</li>
            <li>Presented the design to industry professionals in the finals and was awarded a cash prize</li>
          </ul>
        </article>
        <article class="resume-entry">
          <h3>Robotics Club, Member</h3>
          <p class="meta">Milton District High School | September 2025 - June 2026</p>
          <ul>
            <li>Collaborated on the design, wiring, assembly, and testing of competition robots using mechanical and electronic components</li>
            <li>Supported hardware fabrication and system integration through 3D printing, soldering, troubleshooting, and iterative prototyping</li>
            <li>Tested integrated mechanical, electrical, and software subsystems to identify faults and improve robot reliability</li>
          </ul>
        </article>
        <article class="resume-entry">
          <h3>Programming Club, Member</h3>
          <p class="meta">Milton District High School | September 2022 - June 2026</p>
          <ul>
            <li>Solved weekly algorithmic challenges in C++ and JavaScript to improve code efficiency and structured problem-solving</li>
            <li>Collaborated with peers to debug logic errors and develop scripts for data processing and mathematical computation</li>
            <li>Represented the school in the Beaver Computing Challenge, applying computational thinking under timed conditions</li>
          </ul>
        </article>
        <article class="resume-entry">
          <h3>DECA, Member</h3>
          <p class="meta">Milton District High School | September 2024 - June 2026</p>
          <ul>
            <li>Analyzed financial datasets and business cases to develop viable solutions under strict competition time constraints</li>
            <li>Delivered data-driven case solutions and professional presentations, achieving a Top 10 overall finish at Ontario DECA Regionals</li>
            <li>Demonstrated analytical reasoning and technical communication, achieving a Top 15 role-play score at Ontario DECA Provincials</li>
          </ul>
        </article>
      </section>
      <section class="panel">
        <h2>Volunteer</h2>
        <article class="resume-entry">
          <h3>Volunteer Tutor</h3>
          <p class="meta">PL Robertson Elementary School | Milton, ON | November 2025 - April 2026</p>
          <ul>
            <li>Tutored a Grade 5 student weekly in Mathematics and English using structured lessons and targeted problem-solving exercises</li>
            <li>Simplified complex concepts to strengthen the student&#39;s analytical reasoning and independent learning skills</li>
            <li>Fostered academic confidence through personalized one-on-one support and measurable learning objectives</li>
          </ul>
        </article>
      </section>
    </div>`;
  },
  missing(href = '#home', label = 'Home') {
    return `${heading('404', 'Off the map.', 'I couldn’t find that page in the portfolio.')}${cta(href, 'Back to ' + label, true)}${href !== '#home' ? cta('#home', 'Home') : ''}`;
  }
};

function filterKey(label) {
  return label.toLowerCase().replaceAll(' ', '-');
}
function filters(section, labels, current, count, noun) {
  return `<div class="filter-bar" role="group" aria-label="Filter ${noun}s">${labels.map(label => `<a href="#${section}${label === 'All' ? '' : '?filter=' + filterKey(label)}" ${label === current ? 'aria-current="true"' : ''}>${label}</a>`).join('')}<span role="status">${count} ${noun}${count === 1 ? '' : 's'}</span></div>`;
}
function readTime(note) {
  return Math.max(1, Math.ceil(note.paragraphs.join(' ').split(/\s+/).length / 220));
}
function noteRoute(note) {
  return '#logbook/notes/' + note.slug;
}
function albumRoute(project) {
  return '#logbook/albums/' + project.slug.toLowerCase();
}

