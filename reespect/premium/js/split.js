// Wrap every word of an element in a masked span so it can slide up into view.
// Keeps inline children such as <em> intact.

/**
 * @param {Element} el
 * @returns {HTMLElement[]} inner word spans, in reading order
 */
export function splitWords(el) {
  const words = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((node) => {
    const parts = node.textContent.split(/(\s+)/);
    const frag = document.createDocumentFragment();
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        return;
      }
      const mask = document.createElement('span');
      mask.className = 'w';
      const inner = document.createElement('span');
      inner.className = 'w__in';
      inner.textContent = part;
      mask.appendChild(inner);
      frag.appendChild(mask);
      words.push(inner);
    });
    node.parentNode.replaceChild(frag, node);
  });

  el.classList.add('is-split');
  return words;
}
