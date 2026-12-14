/** Adds pathLength="1" + data-d to raw SVG markup so <Draw> can animate its strokes. */
export const drawify = (svg: string) => svg.replace(/<(path|rect|circle|line|polyline|polygon|ellipse)\s/g, '<$1 data-d="" pathLength="1" ');
