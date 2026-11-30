//// Animator -- an application for program-generated drawings.

import builtins
import data.{type Library}
import drawing
import editor
import errors
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/element/svg
import lustre/event
import parser
import render
import shape.{type Path}

pub type FourierPhase {
  FourierIdle
  FourierAwaiting
  FourierStroked
  FourierAnalyzing
  FourierReady
}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://ndhar8030.github.io/extended-animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = True

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = "https://drive.google.com/file/d/1AMM78RUlTeXkuOvK6FSSakgrDdWjWpgD/view?usp=sharing"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = True

const path_color = "#4287f5"

const default_speed = 1.0

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // Error message from the last failed parse/eval, or "" when ok.
    error: String,
    // When True, code changes restart the animation from the beginning.
    auto_reset: Bool,
    // The Int passed as draw's shape_slider argument, in [0, 100].
    shape_slider: Int,
    // Playback rate for render.set_speed; negative plays backward.
    speed: Float,
    // When True, the clock is held still (speed 0) until Play.
    paused: Bool,
    // Named drawings and which one is open.
    library: Library,
    // True when draw returned FourierCircles(SelfDraw(), n).
    fourier_mode: Bool,
    fourier_phase: FourierPhase,
    // Last successfully evaluated n_circles from the program (for detecting edits).
    fourier_n: Int,
    // Code changed with auto-reset off while a stroke is kept: show Analyze again
    // without interrupting the current epicycle playback.
    fourier_reanalyze: Bool,
  )
}

pub type Msg {
  SetCode(String)

  // Layout controls
  ToggleCode

  // Animation controls
  ResetAnimation
  SetAutoReset(Bool)
  Play
  Pause
  SetShapeSlider(String)
  SetSpeed(String)

  // Drawing library
  SelectDrawing(String)
  NewDrawing(String)

  FourierDraw
  FourierStrokeDone
  FourierRedraw
  FourierAnalyze
  FourierAnalyzed
  // Like FourierAnalyzed, then Play — used when auto-reset re-analyzes a kept stroke.
  FourierAutoRestarted
}

/// Why apply_source was called.
type ApplyKind {
  // Live shape-slider drag: update canvas without restarting the clock.
  Slider
  // Editor keystroke. auto_reset True → apply + restart; False → validate only
  // (canvas keeps playing; Reset / Commit applies the new code).
  Edit(auto_reset: Bool)
  // Push current source to the canvas and restart (Reset Animation, open drawing).
  Commit
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.load()
  let source = data.current_source(library)
  #(
    Model(
      source: source,
      code_open: True,
      error: "",
      auto_reset: True,
      shape_slider: 10,
      speed: default_speed,
      paused: False,
      library: library,
      fourier_mode: False,
      fourier_phase: FourierIdle,
      fourier_n: 10,
      fourier_reanalyze: False,
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(
  shape_slider: Int,
  source: String,
) -> Result(drawing.DrawResult, String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.run_draw(shape_slider, program)
      |> result.map_error(errors.error_message)
  }
}

fn animate(model: Model, paths: List(Path), auto_reset: Bool) -> Effect(Msg) {
  let rendered = list.map(paths, render.render_path(_, path_color))
  let rate = case model.paused {
    True -> 0.0
    False -> model.speed
  }
  // Single effect: cancelSketch must not run after set_drawing (effect.batch
  // does not guarantee order and can wipe the canvas).
  effect.from(fn(_) {
    render.cancel_sketch()
    render.set_drawing(rendered)
    render.set_speed(rate)
    case auto_reset {
      True -> render.reset_clock()
      False -> Nil
    }
  })
}

fn clear_drawing() -> Effect(Msg) {
  effect.from(fn(_) {
    render.cancel_sketch()
    render.set_drawing([])
  })
}

/// Stroke / analysis / playback that should survive code edits.
fn fourier_session_kept(phase: FourierPhase) -> Bool {
  case phase {
    FourierStroked | FourierAnalyzing | FourierReady -> True
    FourierIdle | FourierAwaiting -> False
  }
}

fn apply_source(model: Model, kind: ApplyKind) -> #(Model, Effect(Msg)) {
  case run_source(model.shape_slider, model.source) {
    Ok(drawing.Geometry(paths)) ->
      case kind {
        // Soft edit: keep the current animation playing; Reset applies later.
        Edit(False) -> #(
          Model(
            ..model,
            error: "",
            fourier_mode: False,
            fourier_phase: FourierIdle,
            fourier_reanalyze: False,
          ),
          effect.none(),
        )
        Slider | Edit(True) | Commit -> #(
          Model(
            ..model,
            error: "",
            fourier_mode: False,
            fourier_phase: FourierIdle,
            fourier_reanalyze: False,
          ),
          animate(model, paths, case kind {
            Slider -> False
            _ -> True
          }),
        )
      }
    Ok(drawing.FourierSelfDraw(n)) -> {
      let n = int.clamp(n, 1, 256)
      let kept = fourier_session_kept(model.fourier_phase)
      let fresh = !model.fourier_mode && !kept
      case fresh {
        True -> {
          let model =
            Model(
              ..model,
              error: "",
              fourier_mode: True,
              fourier_phase: FourierIdle,
              fourier_n: n,
              fourier_reanalyze: False,
              paused: True,
            )
          #(
            model,
            effect.from(fn(_) {
              render.cancel_sketch()
              render.set_fourier_circle_count(n)
              render.set_speed(0.0)
            }),
          )
        }
        False ->
          case kind, kept {
            // Soft code edit with a stroke: keep playing; offer Analyze for later.
            Edit(False), True -> #(
              Model(
                ..model,
                error: "",
                fourier_mode: True,
                fourier_n: n,
                fourier_reanalyze: True,
              ),
              effect.none(),
            )
            // Soft edit / slider without a stroke session: refresh count only.
            Edit(False), False | Slider, _ -> #(
              Model(
                ..model,
                error: "",
                fourier_mode: True,
                fourier_n: n,
              ),
              effect.from(fn(_) { render.set_fourier_circle_count(n) }),
            )
            // Reset / open: apply new n_circles and restart the clock.
            Commit, True -> #(
              Model(
                ..model,
                error: "",
                fourier_mode: True,
                fourier_n: n,
                fourier_reanalyze: False,
              ),
              effect.from(fn(_) {
                render.set_fourier_circle_count(n)
                render.reset_clock()
              }),
            )
            Commit, False -> #(
              Model(
                ..model,
                error: "",
                fourier_mode: True,
                fourier_n: n,
                fourier_reanalyze: False,
              ),
              effect.from(fn(_) { render.set_fourier_circle_count(n) }),
            )
            // Auto-reset code edit: re-analyze the saved stroke and restart.
            Edit(True), True -> {
              let model =
                Model(
                  ..model,
                  error: "",
                  fourier_mode: True,
                  fourier_phase: FourierAnalyzing,
                  fourier_n: n,
                  fourier_reanalyze: False,
                  paused: True,
                )
              #(
                model,
                effect.from(fn(dispatch) {
                  render.prepare_reanalyze()
                  render.set_fourier_circle_count(n)
                  render.set_speed(0.0)
                  render.analyze_sketch(
                    fn(_) { Nil },
                    fn() { dispatch(FourierAutoRestarted) },
                  )
                }),
              )
            }
            Edit(True), False -> #(
              Model(
                ..model,
                error: "",
                fourier_mode: True,
                fourier_n: n,
                fourier_reanalyze: False,
                paused: True,
              ),
              effect.from(fn(_) {
                render.set_fourier_circle_count(n)
                render.set_speed(0.0)
              }),
            )
          }
      }
    }
    Error(msg) ->
      case kind {
        // Soft edit / slider: show the error but leave the canvas alone.
        Edit(False) | Slider ->
          case fourier_session_kept(model.fourier_phase) {
            True -> #(
              Model(..model, error: msg, fourier_mode: False),
              effect.none(),
            )
            False -> #(Model(..model, error: msg), effect.none())
          }
        Edit(True) | Commit ->
          case fourier_session_kept(model.fourier_phase) {
            True -> #(
              Model(..model, error: msg, fourier_mode: False),
              effect.none(),
            )
            False -> #(
              Model(
                ..model,
                error: msg,
                fourier_mode: False,
                fourier_phase: FourierIdle,
                fourier_reanalyze: False,
              ),
              clear_drawing(),
            )
          }
      }
  }
}

fn parse_rate(text: String) -> Result(Float, Nil) {
  case float.parse(text) {
    Ok(rate) -> Ok(rate)
    Error(_) ->
      case int.parse(text) {
        Ok(n) -> Ok(int.to_float(n))
        Error(_) -> Error(Nil)
      }
  }
}

fn parse_slider_int(text: String) -> Result(Int, Nil) {
  case int.parse(text) {
    Ok(n) -> Ok(n)
    Error(_) ->
      case float.parse(text) {
        Ok(n) -> Ok(float.truncate(n))
        Error(_) -> Error(Nil)
      }
  }
}

fn apply_speed(model: Model) -> Effect(Msg) {
  let rate = case model.paused {
    True -> 0.0
    False -> model.speed
  }
  effect.from(fn(_) { render.set_speed(rate) })
}

fn persist(library: Library) -> Effect(Msg) {
  effect.from(fn(_) { data.save(library) })
}

fn open_drawing(
  model: Model,
  name: String,
  source: String,
  _auto_reset: Bool,
) -> #(Model, Effect(Msg)) {
  let library =
    model.library
    |> data.put(name, source)
    |> data.set_current(name)
  // Switching drawings always starts Fourier fresh (do not keep the prior stroke).
  let model =
    Model(
      ..model,
      library: library,
      source: source,
      fourier_mode: False,
      fourier_phase: FourierIdle,
    )
  // Always push the newly opened drawing to the canvas.
  let #(model, eval) = apply_source(model, Commit)
  #(
    model,
    effect.batch([persist(library), editor.mount(source, SetCode), eval]),
  )
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // Apply the current editor source to the canvas, then restart.
    ResetAnimation -> apply_source(model, Commit)

    SetAutoReset(on) -> #(Model(..model, auto_reset: on), effect.none())

    Play ->
      case model.fourier_mode, model.fourier_phase {
        True, FourierReady -> {
          let model = Model(..model, paused: False)
          #(model, apply_speed(model))
        }
        True, _ -> #(model, effect.none())
        False, _ -> {
          let model = Model(..model, paused: False)
          #(model, apply_speed(model))
        }
      }

    Pause -> {
      let model = Model(..model, paused: True)
      #(model, apply_speed(model))
    }

    SetShapeSlider(text) ->
      case parse_slider_int(text) {
        Error(_) -> #(model, effect.none())
        Ok(n) ->
          // Re-run draw(shape_slider); Fourier keeps its stroke and only
          // refreshes n_circles (no re-analyze).
          apply_source(
            Model(..model, shape_slider: int.clamp(n, 0, 100)),
            Slider,
          )
      }

    SetSpeed(text) ->
      case parse_rate(text) {
        Error(_) -> #(model, effect.none())
        Ok(rate) -> {
          let model = Model(..model, speed: rate)
          #(model, apply_speed(model))
        }
      }

    // After each keystroke in the editor, evaluate user code and animate or report.
    SetCode(text) -> {
      let library = data.put(model.library, model.library.current, text)
      let #(model, eval) =
        apply_source(
          Model(..model, source: text, library: library),
          Edit(model.auto_reset),
        )
      #(model, effect.batch([persist(library), eval]))
    }

    SelectDrawing(value) ->
      case value == data.new_drawing_value {
        True -> #(
          model,
          effect.from(fn(dispatch) {
            dispatch(NewDrawing(data.prompt_drawing_name()))
          }),
        )
        False ->
          case data.source_of(model.library, value) {
            Ok(source) -> open_drawing(model, value, source, model.auto_reset)
            Error(_) -> #(model, effect.none())
          }
      }

    NewDrawing(name) -> {
      let name = string.trim(name)
      case name {
        "" -> #(model, effect.none())
        _ ->
          case data.source_of(model.library, name) {
            Ok(source) -> open_drawing(model, name, source, model.auto_reset)
            Error(_) ->
              open_drawing(model, name, data.new_source, model.auto_reset)
          }
      }
    }

    FourierDraw -> {
      let model =
        Model(..model, fourier_phase: FourierAwaiting, paused: True)
      #(
        model,
        effect.from(fn(dispatch) {
          render.set_speed(0.0)
          render.set_fourier_circle_count(model.fourier_n)
          render.begin_sketch(fn() { dispatch(FourierStrokeDone) })
        }),
      )
    }

    FourierStrokeDone -> #(
      Model(..model, fourier_phase: FourierStroked),
      effect.none(),
    )

    FourierRedraw -> {
      let model =
        Model(
          ..model,
          fourier_phase: FourierIdle,
          fourier_reanalyze: False,
          paused: True,
        )
      #(
        model,
        effect.from(fn(_) {
          render.cancel_sketch()
          render.set_speed(0.0)
        }),
      )
    }

    FourierAnalyze ->
      case model.fourier_phase, model.fourier_reanalyze {
        FourierStroked, _ | FourierReady, True -> {
          let model =
            Model(
              ..model,
              fourier_phase: FourierAnalyzing,
              fourier_reanalyze: False,
              paused: True,
            )
          #(
            model,
            effect.from(fn(dispatch) {
              render.prepare_reanalyze()
              render.set_fourier_circle_count(model.fourier_n)
              render.set_speed(0.0)
              render.analyze_sketch(
                fn(_) { Nil },
                fn() { dispatch(FourierAnalyzed) },
              )
            }),
          )
        }
        _, _ -> #(model, effect.none())
      }

    FourierAnalyzed -> #(
      Model(
        ..model,
        fourier_phase: FourierReady,
        fourier_reanalyze: False,
        paused: True,
      ),
      effect.from(fn(_) {
        render.reset_clock()
        render.set_speed(0.0)
      }),
    )

    FourierAutoRestarted -> {
      let model =
        Model(
          ..model,
          fourier_phase: FourierReady,
          fourier_reanalyze: False,
          paused: False,
        )
      #(
        model,
        effect.from(fn(_) {
          render.reset_clock()
          render.set_speed(model.speed)
        }),
      )
    }
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode, view_drawing_select(model)),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([
      attr.id("animation-canvas"),
      attr.class(case model.fourier_phase {
        FourierAwaiting -> "canvas sketching"
        _ -> "canvas"
      }),
    ]),
    view_top_controls(model),
    view_sliders(model),
    view_error(model),
  ])
}

fn view_drawing_select(model: Model) -> Element(Msg) {
  let options =
    list.map(model.library.drawings, fn(drawing: data.Drawing) {
      html.option(
        [
          attr.value(drawing.name),
          attr.selected(drawing.name == model.library.current),
        ],
        drawing.name,
      )
    })
  html.div([attr.class("drawing-tools")], [
    view_fourier_controls(model),
    html.select(
      [
        attr.class("drawing-select"),
        attr.attribute("data-test-id", "drawing-select"),
        attr.value(model.library.current),
        event.on_change(SelectDrawing),
      ],
      list.append(options, [
        html.option([attr.value(data.new_drawing_value)], "New drawing…"),
      ]),
    ),
  ])
}

fn view_fourier_controls(model: Model) -> Element(Msg) {
  case model.fourier_mode {
    False -> element.none()
    True ->
      case model.fourier_phase {
        FourierIdle ->
          html.div([attr.class("fourier-actions")], [
            html.button(
              [attr.class("icon-btn"), event.on_click(FourierDraw)],
              [html.text("Draw Shape!")],
            ),
          ])
        FourierAwaiting ->
          html.div([attr.class("fourier-actions")], [
            html.button([attr.class("icon-btn")], [
              html.text("awaiting input..."),
            ]),
          ])
        FourierStroked | FourierAnalyzing ->
          html.div([attr.class("fourier-actions split")], [
            html.button(
              [attr.class("icon-btn"), event.on_click(FourierRedraw)],
              [html.text("Redraw")],
            ),
            html.button(
              [attr.class("icon-btn"), event.on_click(FourierAnalyze)],
              [html.text("Analyze")],
            ),
          ])
        FourierReady ->
          case model.fourier_reanalyze {
            True ->
              html.div([attr.class("fourier-actions split")], [
                html.button(
                  [attr.class("icon-btn"), event.on_click(FourierRedraw)],
                  [html.text("Redraw")],
                ),
                html.button(
                  [attr.class("icon-btn"), event.on_click(FourierAnalyze)],
                  [html.text("Analyze")],
                ),
              ])
            False ->
              html.div([attr.class("fourier-actions split")], [
                html.button(
                  [attr.class("icon-btn"), event.on_click(FourierRedraw)],
                  [html.text("Redraw")],
                ),
                html.span([attr.class("fourier-analyzed")], [
                  html.text("Analyzed, press Play"),
                ]),
              ])
          }
      }
  }
}

fn view_top_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("top-controls")], [
    view_play_pause(),
    view_reset_controls(model),
  ])
}

fn view_play_pause() -> Element(Msg) {
  html.div([attr.class("playback-btns")], [
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "Play"),
        event.on_click(Play),
      ],
      [play_icon(), html.text("Play")],
    ),
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "Pause"),
        event.on_click(Pause),
      ],
      [pause_icon(), html.text("Pause")],
    ),
  ])
}

// Reset Animation button with an Auto-reset toggle inside its borders.
fn view_reset_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("reset-btn")], [
    html.button(
      [attr.class("icon-btn"), event.on_click(ResetAnimation)],
      [reset_icon(), html.text("Reset Animation")],
    ),
    html.label([attr.class("auto-reset")], [
      html.input([
        attr.type_("checkbox"),
        attr.checked(model.auto_reset),
        event.on_check(SetAutoReset),
      ]),
      html.text("Auto-reset"),
    ]),
  ])
}

fn view_sliders(model: Model) -> Element(Msg) {
  html.div([attr.class("slider-bar")], [
    html.label([attr.class("slider")], [
      html.span([], [html.text("shape")]),
      html.input([
        attr.type_("range"),
        attr.min("0"),
        attr.max("100"),
        attr.step("1"),
        attr.value(int.to_string(model.shape_slider)),
        attr.attribute("data-test-id", "shape-slider"),
        event.on_input(SetShapeSlider),
      ]),
      html.span([attr.class("slider-value")], [
        html.text(int.to_string(model.shape_slider)),
      ]),
    ]),
    html.label([attr.class("slider")], [
      html.span([], [html.text("speed")]),
      html.input([
        attr.type_("range"),
        attr.min("-3"),
        attr.max("3"),
        attr.step("0.1"),
        attr.value(float.to_string(model.speed)),
        attr.attribute("data-test-id", "speed-slider"),
        event.on_input(SetSpeed),
      ]),
    ]),
  ])
}

fn view_error(model: Model) -> Element(Msg) {
  case model.error {
    "" -> element.none()
    msg -> html.pre([attr.class("output")], [html.text(msg)])
  }
}

fn icon_svg(children: List(Element(Msg))) -> Element(Msg) {
  svg.svg(
    [
      attr.class("btn-icon"),
      attr.attribute("viewBox", "0 0 24 24"),
      attr.attribute("aria-hidden", "true"),
    ],
    children,
  )
}

fn reset_icon() -> Element(Msg) {
  icon_svg([
    svg.circle([
      attr.attribute("cx", "12"),
      attr.attribute("cy", "12"),
      attr.attribute("r", "9"),
      attr.attribute("fill", "none"),
      attr.attribute("stroke", "currentColor"),
      attr.attribute("stroke-width", "2"),
    ]),
    svg.polygon([
      attr.attribute("points", "10,8 17,12 10,16"),
      attr.attribute("fill", "currentColor"),
    ]),
  ])
}

fn play_icon() -> Element(Msg) {
  icon_svg([
    svg.polygon([
      attr.attribute("points", "8,6 18,12 8,18"),
      attr.attribute("fill", "currentColor"),
    ]),
  ])
}

fn pause_icon() -> Element(Msg) {
  icon_svg([
    svg.rect([
      attr.attribute("x", "7"),
      attr.attribute("y", "6"),
      attr.attribute("width", "4"),
      attr.attribute("height", "12"),
      attr.attribute("rx", "1"),
      attr.attribute("fill", "currentColor"),
    ]),
    svg.rect([
      attr.attribute("x", "13"),
      attr.attribute("y", "6"),
      attr.attribute("width", "4"),
      attr.attribute("height", "12"),
      attr.attribute("rx", "1"),
      attr.attribute("fill", "currentColor"),
    ]),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
