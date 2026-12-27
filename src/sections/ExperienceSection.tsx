import React from 'react'
import { PORTFOLIO_DATA } from '../constants/portfolioData'
import { SectionHead } from '../components/SectionHead'
import Coderzlogo from '../assets/Coderz-logo.svg'

// ─── Flow map node types ───────────────────────────────────────────────────
type NodeKind = 'edu' | 'intern'

interface FlowNode {
  kind: NodeKind
  period: string
  title: string
  subtitle: string
  location: string
  technologies?: string[]
  logo?: string
}

const KIND_META: Record<NodeKind, { label: string; color: string; icon: string }> = {
  edu: { label: 'EDUCATION', color: 'var(--cream)', icon: '🎓' },
  intern: { label: 'INTERNSHIP --> JOB', color: 'var(--lime)', icon: '💼' },
  // job:    { label: 'JOB',         color: 'var(--mint)',  icon: '💼' },
}

// ─── Code card: each line rendered with syntax colours ────────────────────
type CodeLineType = 'tag' | 'key' | 'arr-open' | 'arr-item' | 'arr-close' | 'comment'

interface CodeLine {
  type: CodeLineType
  text: string
  value?: string
}

const CODE_LINES: CodeLine[] = [
  { type: 'comment', text: '// dinesh.config.tsx' },
  { type: 'tag', text: '<DevProfile' },
  { type: 'key', text: '  name', value: '"Dinesh S"' },
  { type: 'key', text: '  role', value: '"Software Developer"' },
  { type: 'key', text: '  base', value: '"Chennai, India 📍"' },
  { type: 'key', text: '  exp', value: '"1 yr in production"' },
  { type: 'arr-open', text: '  focus={[' },
  { type: 'arr-item', text: '    "React Native",' },
  { type: 'arr-item', text: '    "React.js",' },
  { type: 'arr-item', text: '    "Next.js",' },
  { type: 'arr-close', text: '  ]}' },
  { type: 'key', text: '  status', value: '"open to work 🟢"' },
  { type: 'tag', text: '/>' },
]

export const ExperienceSection: React.FC = () => {
  const { experience, education, meta } = PORTFOLIO_DATA

  // Build ordered flow: education oldest-first → experience
  const flowNodes: FlowNode[] = [
    ...education.slice().reverse().map((edu) => ({
      kind: 'edu' as NodeKind,
      period: edu.period,
      title: edu.degree,
      subtitle: edu.institution,
      location: edu.location,
    })),
    ...experience.map((exp) => {
      const isIntern = exp.role.toLowerCase().includes('intern')
      return {
        kind: (isIntern ? 'intern' : 'job') as NodeKind,
        period: exp.period,
        title: exp.role,
        subtitle: exp.company,
        location: exp.location,
        technologies: exp.technologies,
        logo: Coderzlogo,
      }
    }),
  ]

  return (
    <section className="experience" id="experience">
      <SectionHead
        title="Experience & Education"
        note="// track record & credentials"
      />

      <div className="exp-layout">

        {/* ── LEFT: Flow map ── */}
        <div className="exp-layout_flow">
          {/* Legend */}
          <div className="flowmap-legend">
            {(Object.entries(KIND_META) as [NodeKind, typeof KIND_META[NodeKind]][]).map(([k, m]) => (
              <span key={k} className="flowmap-legend_item">
                <span className="flowmap-legend_dot" style={{ background: m.color }} />
                {m.label}
              </span>
            ))}
          </div>

          {/* Flow map */}
          <div className="flowmap">
            {flowNodes.map((node, idx) => {
              const nodeMeta = KIND_META[node.kind]
              const isLast = idx === flowNodes.length - 1
              return (
                <React.Fragment key={idx}>
                  <div className={`flowmap-node flowmap-node--${node.kind} reveal`}>
                    <div className="flowmap-node_spine">
                      <div className="flowmap-node_dot" style={{ background: nodeMeta.color }}>
                        <span className="flowmap-node_icon">{nodeMeta.icon}</span>
                      </div>
                      {!isLast && <div className="flowmap-node_line" />}
                    </div>

                    <div className="flowmap-node_card">
                      <div className="flowmap-node_card-top">
                        <div className="flowmap-node_meta">
                          <span className="flowmap-node_kind-badge" style={{ background: nodeMeta.color }}>
                            {nodeMeta.label}
                          </span>
                          <span className="flowmap-node_period">{node.period}</span>
                        </div>
                        {node.logo && (
                          <div className="flowmap-node_logo">
                            <img src={node.logo} alt={node.subtitle} loading="eager" />
                          </div>
                        )}
                      </div>

                      <h4 className="flowmap-node_title">{node.title}</h4>
                      <p className="flowmap-node_subtitle">{node.subtitle} · {node.location}</p>

                      {node.technologies && node.technologies.length > 0 && (
                        <div className="flowmap-node_stack">
                          {node.technologies.map((tech) => (
                            <span key={tech} className="tag tag--sm">{tech}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </React.Fragment>
              )
            })}
          </div>
        </div>

        {/* ── RIGHT: Sidebar ── */}
        <aside className="exp-layout_sidebar">

          {/* Status pulse badge */}
          <div className="exp-sidebar_status reveal">
            <span className="exp-sidebar_status-dot" />
            <span className="exp-sidebar_status-text">Open to opportunities</span>
          </div>

          {/* ── Creative: JSX DevProfile code card ── */}
          <div className="dev-code-card reveal">
            {/* window chrome */}
            <div className="dev-code-card_bar">
              <span className="dev-code-card_dot dev-code-card_dot--red" />
              <span className="dev-code-card_dot dev-code-card_dot--yellow" />
              <span className="dev-code-card_dot dev-code-card_dot--green" />
              <span className="dev-code-card_filename">dinesh.config.tsx</span>
            </div>

            {/* code body */}
            <pre className="dev-code-card_pre">
              {CODE_LINES.map((line, i) => (
                <div key={i} className={`dev-code-line dev-code-line--${line.type}`}>
                  <span className="dev-code-line_num">{i + 1}</span>
                  <span className="dev-code-line_body">
                    {line.type === 'key' ? (
                      <>
                        <span className="syn-attr">{line.text}</span>
                        <span className="syn-eq">=</span>
                        <span className="syn-str">{line.value}</span>
                      </>
                    ) : line.type === 'arr-item' ? (
                      <span className="syn-str">{line.text}</span>
                    ) : line.type === 'comment' ? (
                      <span className="syn-comment">{line.text}</span>
                    ) : line.type === 'tag' || line.type === 'arr-open' || line.type === 'arr-close' ? (
                      <span className="syn-tag">{line.text}</span>
                    ) : (
                      <span>{line.text}</span>
                    )}
                  </span>
                </div>
              ))}
            </pre>
          </div>

          {/* CTA */}
          <div className="exp-sidebar_cta reveal">
            <p className="exp-sidebar_section-label">// LET'S CONNECT</p>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
              meta.email.trim()
            )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="exp-cta-btn">
              <span>Hire me</span>
              <span className="exp-cta-btn_arr">→</span>
            </a>
            <a href={meta.linkedIn} target="_blank" rel="noopener noreferrer" className="exp-cta-btn exp-cta-btn--ghost">
              <span>LinkedIn</span>
              <span className="exp-cta-btn_arr">↗</span>
            </a>
          </div>

        </aside>
      </div>
    </section>
  )
}
