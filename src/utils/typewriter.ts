export interface TypewriterSegment {
  text: string;
  className: string;
}

export function startTypewriter(
  container: Element,
  segments: TypewriterSegment[],
  onComplete?: () => void
) {
  container.innerHTML = '';

  let segIndex = 0;
  let charIndex = 0;
  let currentSpan: HTMLElement | null = null;

  function typeNext() {
    if (segIndex >= segments.length) {
      onComplete?.();
      return;
    }

    const seg = segments[segIndex];

    if (charIndex === 0) {
      currentSpan = document.createElement('span');
      currentSpan.className = seg.className;
      container.appendChild(currentSpan);
    }

    currentSpan!.appendChild(document.createTextNode(seg.text[charIndex]));
    charIndex++;

    if (charIndex >= seg.text.length) {
      segIndex++;
      charIndex = 0;
      setTimeout(typeNext, 60 + Math.random() * 40);
    } else {
      const ch = seg.text[charIndex - 1];
      const pause = ch === ' ' ? 80 + Math.random() * 50 : 55 + Math.random() * 45;
      setTimeout(typeNext, pause);
    }
  }

  setTimeout(typeNext, 250);
}
