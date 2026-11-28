//# sourceMappingURL=render.mjs.map
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  beginUserSketch as begin_sketch,
  cancelSketch as cancel_sketch,
  setSketchOpacity as set_sketch_opacity,
  setFourierCircleCount as set_fourier_circle_count,
  prepareReanalyze as prepare_reanalyze,
  analyzeSketch as analyze_sketch,
} from "./canvas.mjs";
import { toList, CustomType as $CustomType } from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Line } from "./shape.mjs";

export {
  analyze_sketch,
  begin_sketch,
  cancel_sketch,
  prepare_reanalyze,
  reset_clock,
  set_drawing,
  set_fourier_circle_count,
  set_sketch_opacity,
  set_speed,
};

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

export function render_path(path, color) {
  let $ = path.shape;
  let a = $.start;
  let b = $.end;
  return new RenderPath(
    toList([a, b]),
    path.thickness,
    color,
    path.start,
    path.end,
  );
}
