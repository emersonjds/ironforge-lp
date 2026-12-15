export const findLayoutProblems = () => {
  const problems: string[] = [];
  const containers = document.querySelectorAll("main > section, body > footer");
  const isClippedInside = (element: Element, container: Element) => {
    for (
      let parent = element.parentElement;
      parent && parent !== container;
      parent = parent.parentElement
    ) {
      if (getComputedStyle(parent).overflowX !== "visible") return true;
    }
    return false;
  };
  for (const container of containers) {
    const containerBox = container.getBoundingClientRect();
    const blocks = [
      ...container.querySelectorAll("h1, h2, h3, p, a, button"),
    ].filter((element) => {
      const box = element.getBoundingClientRect();
      return (
        !element.closest('[role="img"]') &&
        element.checkVisibility({ visibilityProperty: true }) &&
        box.width > 1 &&
        box.height > 1
      );
    });
    const name = (element: Element) =>
      `${container.id || container.tagName} <${element.tagName}> "${element.textContent?.trim().slice(0, 30)}"`;
    for (const block of blocks) {
      const box = block.getBoundingClientRect();
      const overflows =
        box.left < containerBox.left - 1 || box.right > containerBox.right + 1;
      if (overflows && !isClippedInside(block, container)) {
        problems.push(`overflow ${name(block)}`);
      }
    }
    blocks.forEach((first, index) => {
      for (const second of blocks.slice(index + 1)) {
        if (first.contains(second) || second.contains(first)) continue;
        const a = first.getBoundingClientRect();
        const b = second.getBoundingClientRect();
        const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (width > 1 && height > 1) {
          problems.push(`overlap ${name(first)} x ${name(second)}`);
        }
      }
    });
  }
  return problems;
};
