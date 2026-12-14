/**
 * Prepares raw SVG markup for <Draw>: every stroke gets pathLength="1" and starts fully hidden
 * (dash offset 1). Done with attributes, not CSS, because Motion animates SVG presentation
 * attributes and a CSS rule would override them.
 */
export const drawify = (svg: string) =>
  svg.replace(/<(path|rect|circle|line|polyline|polygon|ellipse)\s/g, '<$1 data-d="" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" ');
