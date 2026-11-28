//// Convert each shape into a list of points called a RenderPath.

import shape.{type Path, type Point, Line}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

/// Start capturing a mouse stroke on the animation canvas. `on_stroke` runs
/// when the pointer is released with at least two points.
@external(javascript, "./canvas.mjs", "beginUserSketch")
pub fn begin_sketch(on_stroke: fn() -> Nil) -> Nil

/// Drop the current sketch / Fourier overlay and return to an empty canvas.
@external(javascript, "./canvas.mjs", "cancelSketch")
pub fn cancel_sketch() -> Nil

@external(javascript, "./canvas.mjs", "setSketchOpacity")
pub fn set_sketch_opacity(opacity: Float) -> Nil

@external(javascript, "./canvas.mjs", "setFourierCircleCount")
pub fn set_fourier_circle_count(n: Int) -> Nil

/// After a code edit, show the saved stroke again and clear epicycles so Analyze
/// can be re-run without redrawing.
@external(javascript, "./canvas.mjs", "prepareReanalyze")
pub fn prepare_reanalyze() -> Nil

/// Run DFT on the captured stroke. `on_progress` is 0.0–1.0 as work finishes
/// (and the stroke fades with it); `on_done` runs when epicycles are ready.
@external(javascript, "./canvas.mjs", "analyzeSketch")
pub fn analyze_sketch(
  on_progress: fn(Float) -> Nil,
  on_done: fn() -> Nil,
) -> Nil

pub fn render_path(path: Path, color: String) -> RenderPath {
  case path.shape {
    Line(a, b) ->
      RenderPath([a, b], path.thickness, color, path.start, path.end)
  }
}
