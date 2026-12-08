import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Lock, X } from 'lucide-react';
import {
  PROJECTS,
  TECH_ICONS,
  type ProjectItem,
  type ProjectStatusKind,
} from '../data/portfolioData';

type StatusFilter = 'all' | ProjectStatusKind;

const FILTERS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'Todos (7)' },
  { id: 'in_dev', label: 'Em dev (1)' },
  { id: 'prod_private', label: 'Produção (1)' },
  { id: 'live_study', label: 'No ar · Estudos (3)' },
  { id: 'offline_built', label: 'Fora do ar (2)' },
];

function TechBadge({ label }: { label: string }) {
  const icon = TECH_ICONS[label];
  return (
    <span className="tag-pill">
      {icon && (
        <img
          src={icon.src}
          alt=""
          data-icon-invert={icon.invertOnDark ? 'true' : undefined}
        />
      )}
      <span>{label}</span>
    </span>
  );
}

function StatusBadge({
  kind,
  label,
}: {
  kind: ProjectStatusKind;
  label: string;
}) {
  return (
    <span className={`status-pill status-pill--${kind}`}>
      {kind === 'prod_private' ? (
        <Lock size={10} />
      ) : (
        <span className="status-pill__dot" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}

function ProjectVisualSlot({
  project,
  modalView = false,
}: {
  project: ProjectItem;
  modalView?: boolean;
}) {
  if (project.previewImage) {
    return (
      <img
        src={project.previewImage}
        alt={project.name}
        className="project-tile__thumb"
        style={
          modalView ? { height: '200px', marginTop: '14px', objectPosition: 'center top' } : undefined
        }
      />
    );
  }

  return (
    <div
      className="project-tile__techpanel"
      style={modalView ? { height: '180px', marginTop: '14px' } : undefined}
    >
      <div className="project-tile__techgrid">
        {project.stack.slice(0, 6).map((tech) => {
          const icon = TECH_ICONS[tech];
          if (!icon) return null;
          return (
            <div key={tech} className="project-tile__techbox" title={tech}>
              <img
                src={icon.src}
                alt={tech}
                data-icon-invert={icon.invertOnDark ? 'true' : undefined}
              />
            </div>
          );
        })}
      </div>
      <span className="project-tile__techcaption">{project.stack.slice(0, 4).join(' · ')}</span>
    </div>
  );
}

export function ProjectsGrid() {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visible = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.statusKind === filter)),
    [filter]
  );

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="projetos" className="block-section">
      <div className="wrap">
        <div className="block-head">
          <div>
            <h2 className="block-title">Projetos</h2>
            <p className="block-desc">
              Separação transparente entre projeto em desenvolvimento, produção privada, estudos no ar e sistemas desenvolvidos fora do ar.
            </p>
          </div>

          <LayoutGroup id="projects-filter">
            <div className="segmented" role="tablist" aria-label="Filtrar projetos por situação">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`segmented__btn pressable ${active ? 'is-active' : ''}`}
                    onClick={() => setFilter(f.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="proj-seg"
                        className="segmented__bg"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                    {f.label}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <LayoutGroup id="projects-cards">
          <div className="projects-grid">
            {visible.map((project, idx) => {
              const isWide = Boolean(project.featured && filter === 'all');

              return (
                <motion.button
                  key={project.id}
                  layoutId={`project-card-${project.id}`}
                  type="button"
                  className={`project-tile pressable ${isWide ? 'project-tile--wide' : ''}`}
                  onClick={() => setSelected(project)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  {isWide ? (
                    <>
                      <div>
                        <div className="project-tile__top">
                          <span className="project-tile__name">{project.name}</span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                            }}
                          >
                            <span className="project-tile__year">{project.period}</span>
                            <ArrowUpRight size={15} color="var(--ink-faint)" />
                          </span>
                        </div>
                        <div style={{ marginTop: '8px' }}>
                          <StatusBadge kind={project.statusKind} label={project.statusLabel} />
                        </div>
                        <p className="project-tile__summary">{project.summary}</p>
                        <div className="tag-row" style={{ marginTop: '14px' }}>
                          {project.stack.map((tech) => (
                            <TechBadge key={tech} label={tech} />
                          ))}
                        </div>
                      </div>

                      {project.previewImage && (
                        <img
                          src={project.previewImage}
                          alt={project.name}
                          className="project-tile__thumb"
                        />
                      )}
                    </>
                  ) : (
                    <>
                      <div style={{ width: '100%' }}>
                        <div className="project-tile__top">
                          <span className="project-tile__name">{project.name}</span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                            }}
                          >
                            <span className="project-tile__year">{project.period}</span>
                            <ArrowUpRight size={15} color="var(--ink-faint)" />
                          </span>
                        </div>

                        <div style={{ marginTop: '8px' }}>
                          <StatusBadge kind={project.statusKind} label={project.statusLabel} />
                        </div>

                        {project.previewImage ? (
                          <img
                            src={project.previewImage}
                            alt={project.name}
                            className="project-tile__thumb"
                          />
                        ) : (
                          <ProjectVisualSlot project={project} />
                        )}

                        <p className="project-tile__summary">{project.summary}</p>
                      </div>

                      <div className="tag-row">
                        {project.stack.map((tech) => (
                          <TechBadge key={tech} label={tech} />
                        ))}
                      </div>
                    </>
                  )}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {selected && (
              <motion.div
                className="modal-scrim"
                onClick={() => setSelected(null)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-project-title"
              >
                <motion.div
                  layoutId={`project-card-${selected.id}`}
                  className="modal-card"
                  onClick={(e) => e.stopPropagation()}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                >
                  <div className="project-tile__top">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                        <StatusBadge kind={selected.statusKind} label={selected.statusLabel} />
                        <span className="project-tile__year">{selected.period}</span>
                      </div>
                      <h3
                        id="modal-project-title"
                        style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.025em' }}
                      >
                        {selected.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      className="icon-square pressable"
                      onClick={() => setSelected(null)}
                      aria-label="Fechar detalhes"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <ProjectVisualSlot project={selected} modalView />

                  <p style={{ marginTop: '14px', fontSize: '0.96rem', color: 'var(--ink-main)' }}>
                    {selected.details}
                  </p>

                  <ul className="modal-highlights">
                    {selected.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="tag-row" style={{ marginTop: '18px' }}>
                    {selected.stack.map((tech) => (
                      <TechBadge key={tech} label={tech} />
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: '20px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '10px',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    {!selected.repoUrl ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '12px',
                          color: 'var(--ink-faint)',
                        }}
                      >
                        <Lock size={13} />
                        <span>Código em repositório privado</span>
                      </span>
                    ) : (
                      <span />
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      {selected.liveUrl && (
                        <a
                          href={selected.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-outline pressable"
                        >
                          <span>{selected.statusKind === 'live_study' ? 'Abrir versão de estudo' : 'Visitar site'}</span>
                          <ExternalLink size={15} />
                        </a>
                      )}

                      {selected.repoUrl && (
                        <a
                          href={selected.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-solid pressable"
                        >
                          <Github size={15} />
                          <span>Código no GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  );
}
