// Turns a pipeline's grid positions into pixel boxes and SVG paths. Shared by the
// "How it works" section and the Flow tab inside each project panel.
import type { Pipeline } from '../content/types.ts';

export const COL = 200;
export const ROW = 128;
export const NW = 160;
export const NH = 76;
const PAD_X = 20;
const PAD_Y = (ROW - NH) / 2;

export const layout = (p: Pipeline, prefix = p.id) => {
	const cols = Math.max(...p.nodes.map((n) => n.col)) + 1;
	const rows = Math.max(...p.nodes.map((n) => n.row)) + 1;
	const W = cols * COL;
	const H = rows * ROW;
	const pos = Object.fromEntries(p.nodes.map((n) => [n.id, { x: n.col * COL + PAD_X, y: n.row * ROW + PAD_Y, row: n.row }]));
	const edges = p.edges.map(([from, to], i) => {
		const a = pos[from];
		const b = pos[to];
		let d: string;
		if (a.x === b.x) {
			// Same column: straight vertical line between facing edges.
			const down = b.row > a.row;
			const [x, y1, y2] = [a.x + NW / 2, down ? a.y + NH : a.y, down ? b.y : b.y + NH];
			d = `M${x} ${y1} L${x} ${y2}`;
		} else if (b.row < a.row) {
			// Target above: leave from the side facing it, arrive at its bottom.
			const right = b.x >= a.x;
			const [x1, y1] = [right ? a.x + NW : a.x, a.y + NH / 2];
			const [x2, y2] = [b.x + NW / 2, b.y + NH];
			d = `M${x1} ${y1} C${x2} ${y1} ${x2} ${y1} ${x2} ${y2}`;
		} else {
			const [x1, y1, x2, y2] = [a.x + NW, a.y + NH / 2, b.x, b.y + NH / 2];
			const mx = (x1 + x2) / 2;
			d = `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
		}
		return { id: `${prefix}-e${i}`, from, to, d };
	});
	return { W, H, cols, pos, edges };
};

export const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(3)}%`;
