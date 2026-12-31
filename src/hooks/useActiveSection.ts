import { useEffect, useState } from 'react';

/**
 * Scroll-spy for the single-page navigation. Returns the id of the section
 * currently under a reading line roughly one third down the viewport.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const doc = document.documentElement;
      const readingLine = window.scrollY + Math.min(window.innerHeight * 0.36, 380);
      let current = sectionIds[0] ?? '';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= readingLine) current = id;
      }

      // At the very bottom, the last section might be too short to reach the
      // reading line — keep its link highlighted while the contact/footer is visible.
      if (
        window.innerHeight + window.scrollY >=
        doc.scrollHeight - 8
      ) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds]);

  return activeId;
}
