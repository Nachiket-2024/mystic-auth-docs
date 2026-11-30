// Keeps Mermaid diagrams readable. Mermaid shrinks a diagram to fit its
// container, which makes wide ones illegible, mostly on phones. This sets a
// minimum size; past that the container scrolls (see css/mermaid.css).
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const MIN_SCALE = 0.75;
const CONTAINER = '.docusaurus-mermaid-container';

// Diagrams whose starting position has been set, so later updates don't undo
// the reader's own scrolling
const positioned = new WeakSet<Element>();
const watched = new WeakSet<Element>();

// Tells the stylesheet which edges have more diagram beyond them
function markHiddenEdges(container: HTMLElement) {
  const hidden = container.scrollWidth - container.clientWidth;
  const left = container.scrollLeft > 1;
  const right = container.scrollLeft < hidden - 1;

  if (left && right) container.dataset.more = 'both';
  else if (left) container.dataset.more = 'left';
  else if (right) container.dataset.more = 'right';
  else delete container.dataset.more;
}

// A top-down chart or database diagram can open on blank space, so start with
// its top box in view. Left-to-right diagrams already start at their beginning.
function showStart(container: HTMLElement, svg: SVGSVGElement) {
  const kind = svg.getAttribute('aria-roledescription') ?? '';
  const { width, height } = svg.viewBox.baseVal;
  const topDown = kind === 'er' || (/flowchart/.test(kind) && height > width);
  if (!topDown) return;

  let top: DOMRect | undefined;
  for (const node of svg.querySelectorAll('g.node')) {
    const box = node.getBoundingClientRect();
    if (!top || box.top < top.top) top = box;
  }
  if (!top) return;

  const frame = container.getBoundingClientRect();
  container.scrollLeft +=
    top.left + top.width / 2 - (frame.left + frame.width / 2);
}

function update() {
  for (const container of document.querySelectorAll<HTMLElement>(CONTAINER)) {
    const svg = container.querySelector<SVGSVGElement>(':scope > svg');
    const naturalWidth = svg?.viewBox.baseVal?.width;
    if (!svg || !naturalWidth) continue;

    svg.style.minWidth = `${Math.round(naturalWidth * MIN_SCALE)}px`;

    if (!watched.has(container)) {
      watched.add(container);
      container.addEventListener('scroll', () => markHiddenEdges(container), {
        passive: true,
      });
    }

    // A scrollable region must be reachable from the keyboard
    if (container.scrollWidth > container.clientWidth + 1) {
      container.tabIndex = 0;
      container.setAttribute('role', 'region');
      container.setAttribute('aria-label', 'Diagram, scrolls sideways');
      if (!positioned.has(svg)) {
        positioned.add(svg);
        showStart(container, svg);
      }
    } else {
      container.removeAttribute('tabindex');
      container.removeAttribute('role');
      container.removeAttribute('aria-label');
    }
    markHiddenEdges(container);
  }
}

if (ExecutionEnvironment.canUseDOM) {
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  // Diagrams render after the page does, and again when the theme changes
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  window.addEventListener('resize', schedule);
  schedule();
}
