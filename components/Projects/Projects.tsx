// components/Projects/Projects.tsx
'use client'
import { useTilt } from '@/hooks/useTilt'
import DecoCircle from '@/components/DecoCircle/DecoCircle'
import styles from './Projects.module.css'

const PROJECTS = [
  {
    name: 'CCTV-Based Crime Detection System',
    badge: '🏆 1st Place',
    desc: 'Computer vision system detecting suspicious activities in CCTV footage using ML. Won 1st place at Young Technocrats competition.',
    stack: ['Python', 'OpenCV', 'Machine Learning'],
    github: 'https://github.com/Ajay019',
  },
  {
    name: 'Leaf Disease Detection',
    badge: null,
    desc: 'Image classification for plant diseases using CNN and ANN architectures. Practical deep learning for agricultural diagnostics.',
    stack: ['Python', 'CNN', 'ANN', 'TensorFlow'],
    github: 'https://github.com/Ajay019',
  },
  {
    name: 'XML-to-JSON Converter',
    badge: null,
    desc: 'Utility converting complex XML to clean JSON — handles nested schemas and namespaces. Used in production at Kriyadocs.',
    stack: ['JavaScript', 'Node.js', 'XML'],
    github: 'https://github.com/Ajay019',
  },
]

function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
  const { style, onMouseMove, onMouseLeave } = useTilt()
  return (
    <div
      className={styles.card}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-hoverable
    >
      <div className={styles.header}>
        <div>
          <span className={styles.name}>{project.name}</span>
          {project.badge && <span className={styles.badge}>{project.badge}</span>}
        </div>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.ghLink}>↗ GitHub</a>
      </div>
      <div className={styles.desc}>{project.desc}</div>
      <div className={styles.stack}>
        {project.stack.map(t => <span key={t} className={styles.stackTag}>{t}</span>)}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className={styles.section} id="projects">
      <DecoCircle variant="outline" size={100} top={20} left={24} />
      <DecoCircle variant="dot"     size={8}   bottom={28} left={152} />

      <div className={styles.label}>
        <div className={styles.labelText}>Projects</div>
        <div className={styles.labelLine} />
      </div>

      <div className={styles.content}>
        <DecoCircle variant="mixed" size={56} top={12}   right={44} />
        <DecoCircle variant="dot"   size={7}  bottom={20} right={100} />

        {PROJECTS.map(p => <ProjectCard key={p.name} project={p} />)}
      </div>
    </section>
  )
}
