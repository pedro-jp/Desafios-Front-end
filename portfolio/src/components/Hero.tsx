import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight, RotateCw } from 'lucide-react';
import { DECK_CARDS, PERSON, TECH_ICONS, type DeckSlide } from '../data/portfolioData';

interface HeroProps {
  onProjectsClick: () => void;
  onContactClick: () => void;
}

export function Hero({ onProjectsClick, onContactClick }: HeroProps) {
  const [cards, setCards] = useState<DeckSlide[]>(DECK_CARDS);

  const cycleTopCard = () => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  return (
    <section id="sobre" className="hero-section">
      <div className="wrap">
        <div className="hero-layout">
          <div>
            <motion.p
              className="hero-location"
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
            >
              {PERSON.location}
            </motion.p>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.05 }}
            >
              {PERSON.headline}{' '}
              <span className="hero-title__muted">{PERSON.subheadline}</span>
            </motion.h1>

            <motion.p
              className="hero-bio"
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            >
              {PERSON.bio}
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
            >
              <button
                type="button"
                className="btn-solid pressable"
                onClick={onProjectsClick}
              >
                <span>Ver projetos</span>
                <ArrowDownRight size={16} />
              </button>

              <button
                type="button"
                className="btn-outline pressable"
                onClick={onContactClick}
              >
                <span>Entrar em contato</span>
                <ArrowRight size={15} />
              </button>
            </motion.div>
          </div>

          <motion.div
            className="deck-container"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.52, ease: [0.23, 1, 0.32, 1], delay: 0.16 }}
          >
            <div className="deck-stage" aria-label="Cartões interativos de resumo">
              {[...cards].reverse().map((card, reversedIdx) => {
                const depth = cards.length - 1 - reversedIdx;
                const isFront = depth === 0;

                return (
                  <motion.div
                    key={card.id}
                    className="deck-card"
                    style={{
                      zIndex: cards.length - depth,
                      transformOrigin: 'center bottom',
                    }}
                    animate={{
                      y: depth * 11,
                      scale: 1 - depth * 0.045,
                      rotate: depth === 0 ? 0 : depth === 1 ? 2.5 : -2.5,
                      opacity: 1 - depth * 0.18,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    drag={isFront ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.55}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 55 || Math.abs(info.velocity.x) > 300) {
                        cycleTopCard();
                      }
                    }}
                    whileHover={isFront ? { y: -3 } : undefined}
                    onClick={isFront ? cycleTopCard : undefined}
                  >
                    <div style={{ opacity: isFront ? 1 : 0, transition: 'opacity 180ms ease' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          color: 'var(--ink-faint)',
                        }}
                      >
                        {card.tag}
                      </span>
                      <h2
                        style={{
                          marginTop: '4px',
                          fontSize: '1.05rem',
                          fontWeight: 600,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {card.title}
                      </h2>
                    </div>

                    {card.image && (
                      <img
                        src={card.image}
                        alt={card.title}
                        className="deck-card__photo"
                        style={{ opacity: isFront ? 1 : 0, transition: 'opacity 180ms ease' }}
                        draggable={false}
                      />
                    )}

                    {card.techIcons && (
                      <div
                        className="deck-card__icons"
                        style={{ opacity: isFront ? 1 : 0, transition: 'opacity 180ms ease' }}
                      >
                        {card.techIcons.map((name) => {
                          const meta = TECH_ICONS[name];
                          if (!meta) return null;
                          return (
                            <img
                              key={name}
                              src={meta.src}
                              alt={name}
                              title={name}
                              data-icon-invert={meta.invertOnDark ? 'true' : undefined}
                              draggable={false}
                            />
                          );
                        })}
                      </div>
                    )}

                    <p
                      style={{
                        fontSize: '0.85rem',
                        lineHeight: 1.45,
                        color: 'var(--ink-muted)',
                        opacity: isFront ? 1 : 0,
                        transition: 'opacity 180ms ease',
                      }}
                    >
                      {card.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <button
              type="button"
              className="deck-hint pressable"
              onClick={cycleTopCard}
            >
              <RotateCw size={12} />
              <span>
                Arraste ou clique no card ({DECK_CARDS.findIndex((c) => c.id === cards[0].id) + 1}/{cards.length})
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
