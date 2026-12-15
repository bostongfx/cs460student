export function constrainNavbar(
  x: number,
  y: number,
  width: number,
  height: number,
  viewportWidth: number,
  viewportHeight: number
) {
  const margin = 12;
  return {
    x: Math.max(
      margin,
      Math.min(x, Math.max(margin, viewportWidth - width - margin))
    ),
    y: Math.max(
      margin,
      Math.min(y, Math.max(margin, viewportHeight - height - margin))
    ),
  };
}

// Reserve the panel/sheet plus its 44px edge handle and spacing.
export function navbarViewport(
  width: number,
  height: number,
  panelOpen: boolean
) {
  if (!panelOpen) return { width, height };
  return width >= 900
    ? { width: width - 408, height }
    : { width, height: height - Math.min(height * 0.58, 560) - 68 };
}
