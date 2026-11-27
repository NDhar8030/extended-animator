//// Drawing a program: call its draw function on the shape slider's value and
//// convert the list it returns into the Paths the animator renders.
////
//// The user's integers become the Float fields the geometry needs.

import errors.{type EvalError, BadDrawing, PathLimit}
import evaluator.{type GlobalFrame, type Value, VData, VInt, VList}
import gleam/int
import gleam/list
import gleam/result
import limits
import shape.{type Path, type Point, type Shape, Line, Path, Point}

/// What draw produced: ordinary Path geometry, or a FourierCircles(SelfDraw(), n)
/// program that the app turns into a mouse-drawn epicycle animation.
pub type DrawResult {
  Geometry(List(Path))
  FourierSelfDraw(n_circles: Int)
}

/// Call the program's draw function on shape_slider, returning its list of
/// paths or the evaluation error, so the app can show failures.
pub fn try_draw(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(List(Path), EvalError) {
  case run_draw(shape_slider, global) {
    Ok(Geometry(paths)) -> Ok(paths)
    Ok(FourierSelfDraw(_)) ->
      Error(BadDrawing("FourierCircles is not a list of paths"))
    Error(err) -> Error(err)
  }
}

/// Like try_draw, but a FourierCircles(SelfDraw(), n) return value is success.
pub fn run_draw(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(DrawResult, EvalError) {
  case evaluator.run("draw", [VInt(shape_slider)], global) {
    Ok(VData("FourierCircles", [_, VInt(n)])) -> Ok(FourierSelfDraw(n))
    Ok(VList(items)) ->
      // The step allowance bounds what evaluation can build, but the
      // renderer redraws every path each frame, so a finished drawing is
      // also capped.
      case list.length(items) > limits.path_limit {
        True -> Error(PathLimit)
        False ->
          list.try_map(items, to_path)
          |> result.map(Geometry)
      }
    Ok(_) -> Error(BadDrawing("return value of draw is not a list"))
    Error(err) -> Error(err)
  }
}

fn to_path(v: Value) -> Result(Path, EvalError) {
  case v {
    VData("Path", [shape, VInt(start), VInt(end), VInt(thickness)]) -> {
      use s <- result.try(to_shape(shape))
      Ok(Path(
        s,
        int.to_float(start),
        int.to_float(end),
        int.to_float(thickness),
      ))
    }
    _ -> Error(BadDrawing("some element is not a well-formed path"))
  }
}

fn to_shape(v: Value) -> Result(Shape, EvalError) {
  case v {
    VData("Line", [start, end]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      Ok(Line(a, b))
    }
    _ -> Error(BadDrawing("a Path's shape must be a recognized shape"))
  }
}

fn to_point(v: Value) -> Result(Point, EvalError) {
  case v {
    VData("Point", [VInt(x), VInt(y)]) ->
      Ok(Point(int.to_float(x), int.to_float(y)))
    _ -> Error(BadDrawing("expected a Point"))
  }
}
