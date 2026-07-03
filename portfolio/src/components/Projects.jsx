import './Projects.css'

const projects = [
  {
    tag: 'National Project',
    title: 'Microwave Processing of Muxiang',
    period: '2024.12 - 2026.04',
    desc: 'National-level innovation project. Using microwave heating to preserve medicinal properties of Muxiang at low cost. Led a team of 4 members.',
    highlights: ['Project Lead', 'Data Collection', 'Image Analysis', 'Grant Writing'],
  },
  {
    tag: 'Provincial 3rd Prize',
    title: 'Future Aircraft Challenge',
    period: '2025.09 - 2025.12',
    desc: 'Combined microwave heating with UAV technology. Led product design and pitch presentation, winning provincial-level recognition.',
    highlights: ['System Design', 'Pitch Presentation', 'Data Analysis', 'Business Value'],
  },
  {
    tag: 'Team Lead',
    title: 'Smart Music Player',
    period: '2024.12',
    desc: 'MCU-based music player system. Developed button input modules, managed full SDLC from requirements to deployment.',
    highlights: ['MCU Development', 'System Debugging', 'Module Design', 'Team Coordination'],
  },
  {
    tag: 'Member',
    title: 'K210 Traffic Sign Recognition',
    period: '2025.05',
    desc: 'AI image recognition system on K210 platform. Handled MCU control, LED indicators, and serial communication debugging.',
    highlights: ['AI Recognition', 'K210 Platform', 'Embedded Dev', 'System Integration'],
  },
  {
    tag: 'Member',
    title: 'Smart Access Control System',
    period: '2025.12',
    desc: 'Infrared bidirectional detection, people counting, servo auto door. Core code compilation and system testing.',
    highlights: ['IR Sensing', 'Servo Control', 'Logic Design', 'System Testing'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects__hd">
          <span className="section-label">Projects</span>
          <h2 className="section-title">精选项目</h2>
          <p className="section-desc">从国家级创新项目到省级竞赛获奖，涵盖嵌入式开发、AI 图像识别、无人机应用等多个领域。</p>
        </div>
        <div className="projects__grid">
          {projects.map((p, i) => (
            <div className="project" key={i}>
              <div className="project__vis" style={{ background: getGrad(i) }}>
                <div className="project__vis-grid" />
                <span className="project__vis-tag">{p.tag}</span>
              </div>
              <div className="project__body">
                <h3 className="project__title">{p.title}</h3>
                <span className="project__period">{p.period}</span>
                <p className="project__desc">{p.desc}</p>
                <div className="project__tags">
                  {p.highlights.map((h, j) => <span key={j} className="project__tag">{h}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function getGrad(i) {
  const g = [
    'linear-gradient(135deg,#0a1628,#0d2847,#0a1628)',
    'linear-gradient(135deg,#0a0a28,#1a0d3a,#0a0a28)',
    'linear-gradient(135deg,#0a2818,#0d3a28,#0a2818)',
    'linear-gradient(135deg,#1a0a28,#2a0d3a,#1a0a28)',
    'linear-gradient(135deg,#281a0a,#3a2a0d,#281a0a)',
  ]
  return g[i % g.length]
}