import { useEffect } from 'react';

export default function FuturisticEffects() {
  useEffect(() => {
    const el = document.createElement('div');
    el.className = 'cursor-glow';
    document.body.appendChild(el);
    const onMove = (e: MouseEvent) => {
      el.style.left = e.clientX + 'px';
      el.style.top = e.clientY + 'px';
      el.style.transform = 'translate(-50%, -50%) scale(1)';
    };
    const onLeave = () => {
      el.style.opacity = '0';
    };
    const onEnter = () => {
      el.style.opacity = '0.9';
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('mouseenter', onEnter);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mouseenter', onEnter);
      el.remove();
    };
  }, []);
  return null;
}
