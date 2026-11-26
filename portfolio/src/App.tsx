import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { PERSON } from './data/portfolioData';
import { Header, type NavId } from './components/Header';
import { Hero } from './components/Hero';
import { StackMarquee } from './components/StackMarquee';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ExperienceList } from './components/ExperienceList';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeId, setActiveId] = useState<NavId>('sobre');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, autoRaf: false });
    lenisRef.current = lenis;

    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${self.progress})`;
        }
      },
    });

    const onNativeScroll = () => {
      if (Math.abs(window.scrollY - lenis.scroll) > 120) {
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      }
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    return () => {
      trigger.kill();
      window.removeEventListener('scroll', onNativeScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const ids: NavId[] = ['sobre', 'projetos', 'trajetoria', 'contato'];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as NavId);
        }
      },
      { rootMargin: '-28% 0px -50% 0px', threshold: [0.1, 0.35] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  const navigate = useCallback((id: NavId) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
    } catch {
      // Fallback silencioso
    }
    setCopied(true);
    setToast('E-mail copiado!');
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setCopied(false);
      setToast(null);
    }, 2200);
  }, []);

  const handleTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={progressRef} className="reading-progress" aria-hidden="true" />

      <Header
        activeId={activeId}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onNavigate={navigate}
      />

      <main>
        <Hero
          onProjectsClick={() => navigate('projetos')}
          onContactClick={() => navigate('contato')}
        />
        <StackMarquee />
        <ProjectsGrid />
        <ExperienceList />
      </main>

      <Footer copied={copied} onCopyEmail={handleCopyEmail} onTop={handleTop} />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="copy-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <Check size={14} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
