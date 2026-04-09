import { animate, stagger } from 'animejs';

export interface TypewriterSegment {
  text: string;
  className: string;
}

// Gradient stops used by form-title-gradient / dt-title-gradient
const GRAD_FROM = [0xb6, 0x9f, 0xff]; // #b69fff
const GRAD_TO = [0x00, 0xe3, 0xfd]; // #00e3fd

function lerpColor(t: number): string {
  const r = Math.round(GRAD_FROM[0] + (GRAD_TO[0] - GRAD_FROM[0]) * t);
  const g = Math.round(GRAD_FROM[1] + (GRAD_TO[1] - GRAD_FROM[1]) * t);
  const b = Math.round(GRAD_FROM[2] + (GRAD_TO[2] - GRAD_FROM[2]) * t);
  return `rgb(${r},${g},${b})`;
}

function isGradientClass(cls: string): boolean {
  return cls.includes('gradient');
}

export function startTypewriter(
  container: Element,
  segments: TypewriterSegment[],
  onComplete?: () => void,
) {
  container.innerHTML = '';

  const CHAR_DELAY = 80;
  const SEGMENT_GAP = 60;
  const INITIAL_DELAY = 200;

  const segmentChars: HTMLElement[][] = [];

  for (const seg of segments) {
    const chars: HTMLElement[] = [];
    const isGrad = isGradientClass(seg.className);

    // Wrap each segment in its own span to preserve flex-direction:column layout
    const segWrap = document.createElement('span');
    segWrap.style.display = 'inline';
    if (!isGrad) {
      segWrap.className = seg.className;
    }
    container.appendChild(segWrap);

    // Count non-space chars for gradient interpolation
    const nonSpaceChars = [...seg.text].filter((c) => c !== ' ');
    const totalNonSpace = nonSpaceChars.length;
    let charIdx = 0;

    for (const ch of seg.text) {
      if (ch === ' ') {
        segWrap.appendChild(document.createTextNode(' '));
        continue;
      }

      // Clip wrapper: overflow:hidden hides char when translateY(100%)
      const clip = document.createElement('span');
      clip.style.display = 'inline-block';
      clip.style.overflow = 'hidden';
      clip.style.verticalAlign = 'bottom';

      // Char span: gets animated via translateY
      const charSpan = document.createElement('span');
      charSpan.style.display = 'inline-block';
      charSpan.style.transform = 'translateY(100%)';
      charSpan.textContent = ch;

      if (isGrad) {
        // Compute per-char color to form a continuous gradient across the segment
        const t = totalNonSpace > 1 ? charIdx / (totalNonSpace - 1) : 0;
        const c = lerpColor(t);
        charSpan.style.color = c;
        charSpan.style.webkitTextFillColor = c;
        charIdx++;
      }

      clip.appendChild(charSpan);
      segWrap.appendChild(clip);
      chars.push(charSpan);
    }

    if (chars.length > 0) {
      segmentChars.push(chars);
    }
  }

  // Animate segment by segment with stagger
  let cursor = INITIAL_DELAY;
  const totalSegments = segmentChars.length;

  segmentChars.forEach((chars, segIdx) => {
    const isLastSeg = segIdx === totalSegments - 1;

    const params: Record<string, unknown> = {
      y: ['100%', '0%'],
      duration: 600,
      ease: 'out(3)',
      delay: stagger(CHAR_DELAY, { start: cursor }),
    };
    if (isLastSeg && onComplete) {
      params.onComplete = () => onComplete();
    }
    animate(chars, params as any);

    cursor += chars.length * CHAR_DELAY + SEGMENT_GAP;
  });
}
