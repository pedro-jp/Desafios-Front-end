import { ArrowUp, ArrowUpRight, Check, Copy, Phone } from 'lucide-react';
import { PERSON } from '../data/portfolioData';

interface FooterProps {
  copied: boolean;
  onCopyEmail: () => void;
  onTop: () => void;
}

export function Footer({ copied, onCopyEmail, onTop }: FooterProps) {
  return (
    <footer id="contato" className="site-footer">
      <div className="wrap">
        <div className="footer-row">
          <div>
            <h2 className="block-title">Contato</h2>
            <p className="block-desc">
              Quer trocar uma ideia ou falar sobre algum projeto? Me manda uma mensagem.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <button
              type="button"
              className="btn-solid pressable"
              onClick={onCopyEmail}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{PERSON.email}</span>
            </button>

            <a
              href={PERSON.phoneHref}
              className="btn-outline pressable"
            >
              <Phone size={15} />
              <span>{PERSON.phone}</span>
            </a>

            <a
              href={PERSON.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline pressable"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={PERSON.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline pressable"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="icon-square pressable"
              onClick={onTop}
              aria-label="Voltar ao topo"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <p
          style={{
            marginTop: '36px',
            fontSize: '13px',
            color: 'var(--ink-faint)',
          }}
        >
          {PERSON.fullName} · {PERSON.location}
        </p>
      </div>
    </footer>
  );
}
