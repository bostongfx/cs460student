/** Find a distinct scroll destination, even when several end cards share a clamped position. */
export function nextCarouselIndex(
  positions: readonly number[],
  current: number,
  direction: number
): number | undefined {
  if (direction > 0)
    return positions.findIndex((position) => position > current + 1) < 0
      ? undefined
      : positions.findIndex((position) => position > current + 1);
  if (direction < 0) {
    for (let index = positions.length - 1; index >= 0; index--)
      if (positions[index]! < current - 1) return index;
  }
  return undefined;
}
