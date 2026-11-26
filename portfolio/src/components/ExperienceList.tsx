import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { X } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

type TabKind = 'all' | 'experiencia' | 'formacao';

export function ExperienceList() {
  const [tab, setTab] = useState<TabKind>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [photoPreview, setPhotoPreview] = useState<{ src: string; alt: string } | null>(null);

  const items = useMemo(
    () => (tab === 'all' ? EXPERIENCES : EXPERIENCES.filter((item) => item.type === tab)),
    [tab]
  );

  useEffect(() => {
    if (!photoPreview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photoPreview]);

  return (
    <section id="trajetoria" className="block-section">
      <div className="wrap">
        <div className="block-head">
          <div>
            <h2 className="block-title">Experiência &amp; Formação</h2>
            <p className="block-desc">
              Empresas e instituições pelas quais atuei e estudei.
            </p>
          </div>

          <LayoutGroup id="exp-tabs">
            <div className="segmented" role="tablist" aria-label="Filtrar trajetória">
              {[
                { id: 'all' as const, label: 'Tudo' },
                { id: 'experiencia' as const, label: 'Experiência' },
                { id: 'formacao' as const, label: 'Formação' },
              ].map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`segmented__btn pressable ${active ? 'is-active' : ''}`}
                    onClick={() => setTab(t.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="exp-seg"
                        className="segmented__bg"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                    {t.label}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <LayoutGroup id="exp-rows">
          <div className="exp-list" onMouseLeave={() => setHoveredId(null)}>
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                className="exp-row"
                onMouseEnter={() => setHoveredId(item.id)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.04, 0.16),
                  ease: [0.23, 1, 0.32, 1],
                }}
              >
                {hoveredId === item.id && (
                  <motion.div
                    layoutId="exp-hover-row"
                    className="exp-row__hover"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}

                <div className="exp-row__left">
                  {item.logo ? (
                    <div
                      className={`exp-logo-plate ${
                        item.logoPlate === 'light' ? 'exp-logo-plate--light' : 'exp-logo-plate--dark'
                      }`}
                    >
                      <img src={item.logo} alt={`Logotipo ${item.organization}`} />
                    </div>
                  ) : (
                    <div className="exp-logo-plate exp-logo-plate--mono">
                      <span>{item.monogram ?? item.organization.slice(0, 2).toUpperCase()}</span>
                    </div>
                  )}

                  <div style={{ minWidth: 0 }}>
                    <div className="exp-row__head">
                      <span className="exp-row__org">{item.organization}</span>
                      <span className="exp-row__role">{item.role}</span>
                      <span className="exp-row__period">{item.period}</span>
                    </div>
                    <p className="exp-row__desc">{item.description}</p>
                  </div>
                </div>

                {item.photo && (
                  <button
                    type="button"
                    className="exp-photo-thumb pressable"
                    onClick={() =>
                      setPhotoPreview({
                        src: item.photo!,
                        alt: item.photoAlt || item.organization,
                      })
                    }
                    aria-label={`Ampliar foto de ${item.organization}`}
                  >
                    <img src={item.photo} alt={item.photoAlt || item.organization} />
                  </button>
                )}
              </motion.article>
            ))}
          </div>
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {photoPreview && (
          <motion.div
            className="modal-scrim"
            onClick={() => setPhotoPreview(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={photoPreview.alt}
          >
            <motion.div
              className="modal-card"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            >
              <div className="project-tile__top" style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '0.94rem', fontWeight: 500 }}>{photoPreview.alt}</span>
                <button
                  type="button"
                  className="icon-square pressable"
                  onClick={() => setPhotoPreview(null)}
                  aria-label="Fechar foto"
                >
                  <X size={16} />
                </button>
              </div>
              <img
                src={photoPreview.src}
                alt={photoPreview.alt}
                style={{
                  width: '100%',
                  maxHeight: '64svh',
                  objectFit: 'contain',
                  borderRadius: '10px',
                  border: '1px solid var(--border-hairline)',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
