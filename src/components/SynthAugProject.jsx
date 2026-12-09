const repository = 'https://github.com/mayur212626/fall-2026-group7';
const results = [
  { label: 'Training runs', value: '2,968' },
  { label: 'Pretrained gain', value: '+14.2 pts' },
  { label: 'From scratch', value: '9 / 10' },
];

function SynthArtwork() {
  return <svg viewBox="0 0 600 360" role="img" aria-label="Original chrome and teal sculpture of generated image tiles resolving out of diffusion noise">
    <defs>
      <linearGradient id="synth-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#faf9f7"/><stop offset=".3" stopColor="#9fb4ae"/><stop offset=".52" stopColor="#f1f5f3"/><stop offset=".66" stopColor="#5d6f69"/><stop offset="1" stopColor="#a7bfb7"/></linearGradient>
      <linearGradient id="synth-tile" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#bfe3d8"/><stop offset=".6" stopColor="#6fae9d"/><stop offset="1" stopColor="#3b574f"/></linearGradient>
      <radialGradient id="synth-shadow"><stop stopColor="#29403a" stopOpacity=".24"/><stop offset="1" stopColor="#29403a" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="305" cy="304" rx="205" ry="30" fill="url(#synth-shadow)"/>
    <g opacity=".15" fill="none" stroke="currentColor"><path d="M50 300H555M305 30V325" strokeDasharray="3 8"/><ellipse cx="305" cy="272" rx="240" ry="48"/></g>
    {/* resolved tile stack on the left, diffusing into sampled noise on the right */}
    <g className="synth-tile-stack">
      {[2, 1, 0].map(layer => <g key={layer} transform={`translate(0 ${layer * 30})`} style={{ '--layer': layer }}>
        <path d="M150 120L270 70L390 120V140L270 190L150 140Z" fill="url(#synth-tile)" stroke="#e6f1ec" strokeWidth=".7"/>
        <path d="M150 120L270 70L390 120L270 170Z" fill="url(#synth-metal)" stroke="#eef5f2" strokeWidth=".7"/>
        <path d="M186 120L270 85L354 120L270 155Z" fill="none" stroke="#49665d" strokeOpacity=".55"/>
        <path d="M214 120L270 97L326 120L270 143Z" fill="#2f433d"/>
      </g>)}
    </g>
    {/* sampled points condensing from noise into a new tile */}
    <g className="synth-noise">
      {Array.from({ length: 34 }, (_, i) => {
        const a = i * 2.39996, r = 12 + i * 2.5;
        const x = 452 + Math.cos(a) * r * 0.9, y = 150 + Math.sin(a) * r * 0.62;
        return <circle key={i} cx={x} cy={y} r={i < 10 ? 2.6 : 1.5} fill={i % 5 === 0 ? '#6fae9d' : '#9fb4ae'} opacity={0.9 - i * 0.02} />;
      })}
      <path d="M452 118L486 136L452 154L419 136Z" fill="url(#synth-tile)" stroke="#e6f1ec" strokeWidth=".8" opacity=".92"/>
    </g>
    <path className="synth-flow" d="M392 130H452" fill="none" stroke="#6fae9d" strokeWidth="1.5" strokeDasharray="3 9"/>
    <text x="150" y="330" fill="currentColor" fontSize="9" letterSpacing="1">REAL · FEW-SHOT</text>
    <text x="408" y="330" fill="currentColor" fontSize="9" letterSpacing="1">GENERATED</text>
  </svg>;
}

function SynthEvidence() {
  return <div className="project-visual synth-evidence">
    <div className="visual-topline"><span className="visual-window-dots" aria-hidden="true"><i/><i/><i/></span><span>SYNTHAUG / RESULTS LAB</span><span className="visual-index">01</span></div>
    <div className="synth-results">
      <div className="graphic-heading"><span>PAPER RESULTS</span><span>Measured in the submitted paper</span></div>
      <dl className="synth-result-grid">{results.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      <ul className="synth-result-notes">
        <li><strong>+14.2 pts</strong> — ViT-B/16 from ImageNet weights, 5 real images per class, CIFAR-100 test accuracy over real images only.</li>
        <li><strong>9 / 10</strong> — from-scratch settings where RandAugment beats generated images.</li>
      </ul>
      <p className="visual-footnote">Submitted to the International Journal of Computer Vision (Dec 2026); not yet peer reviewed.</p>
      <a className="synth-report-link" href={repository} target="_blank" rel="noopener noreferrer">Inspect the code and protocol ↗</a>
    </div>
  </div>;
}

export default function SynthAugProject({ project }) {
  const move = event => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'paused') return;
    const r = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--art-x', `${((event.clientX - r.left) / r.width - .5) * 9}deg`);
    event.currentTarget.style.setProperty('--art-y', `${((event.clientY - r.top) / r.height - .5) * -9}deg`);
  };
  return <article id="project-synth-aug-bench" className="project-panel synth-project" style={{ '--project-accent': '#7cc6b4' }} aria-labelledby="synth-project-title">
    <header className="project-art-cover cover-synth-aug-bench" onPointerMove={move} onPointerLeave={event => { event.currentTarget.style.setProperty('--art-x', '0deg'); event.currentTarget.style.setProperty('--art-y', '0deg'); }}><div className="cover-editorial"><span className="cover-number">/ 01</span><p>Generated images.<br/><em>Under trial.</em></p><h3 id="synth-project-title">{project.title}</h3></div><div className="cover-art"><SynthArtwork/></div><div className="cover-bottom"><span>Computer vision / Generative AI</span><span>Capstone / George Washington University</span></div></header>
    <div className="project-overview"><p className="eyebrow"><span>01</span> / Behind the experiment</p><p className="project-summary">{project.description}</p><ul className="tech-tags" aria-label="Technologies">{project.techTags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="evidence-summary"><p className="verification-label"><span/>Paper results</p><dl className="evidence-metrics"><div><dt>Training runs</dt><dd>2,968</dd></div><div><dt>Pretrained gain</dt><dd>+14.2 pts</dd></div></dl><p>ViT-B/16 from ImageNet weights, 5 real images per class, over six standard augmentations with paired seeds. Full numbers in the Results Lab.</p><a href={repository} target="_blank" rel="noopener noreferrer">View source results ↗</a></div>
      <p className="synth-authors">With Manoj Kodihalli Venkatesh · advised by Dr. Amir Jafari.</p><div className="project-links"><a href={project.links.github} target="_blank" rel="noopener noreferrer">View code ↗</a><a className="demo-link" href="https://lnkd.in/p/eRF9eKGr" target="_blank" rel="noopener noreferrer">Watch the 1-minute video ↗</a></div>
    </div>
    <SynthEvidence/>
    <details className="case-study"><summary><span>Inside the project</span><span className="case-hint">Problem / decisions / limitations</span><span className="case-plus" aria-hidden="true">+</span></summary><div className="case-body">
      <div><h4>01 / The problem</h4><p>Text-to-image models make labeled images almost free, but earlier studies compare against different baselines and mix pretrained and scratch models, so it is unclear when generated images actually help.</p></div>
      <div><h4>02 / Design decisions</h4><p>One fixed recipe; every condition changes one thing versus a real-only control; equal training steps; gains counted only when all seeds agree; the test set is scored once, after the protocol was frozen.</p></div>
      <div><h4>03 / What to know</h4><p>One dataset per domain; 3 to 5 seeds resolve only effects larger than the seed-to-seed spread; the LoRA follow-up was chosen after seeing results and is reported as a follow-up.</p></div>
    </div></details>
  </article>;
}
