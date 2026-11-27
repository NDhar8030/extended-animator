//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $svg from "../lustre/lustre/element/svg.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import { Ok, Error, toList, CustomType as $CustomType, makeError } from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class FourierIdle extends $CustomType {}
export const FourierPhase$FourierIdle = () => new FourierIdle();
export const FourierPhase$isFourierIdle = (value) =>
  value instanceof FourierIdle;

export class FourierAwaiting extends $CustomType {}
export const FourierPhase$FourierAwaiting = () => new FourierAwaiting();
export const FourierPhase$isFourierAwaiting = (value) =>
  value instanceof FourierAwaiting;

export class FourierStroked extends $CustomType {}
export const FourierPhase$FourierStroked = () => new FourierStroked();
export const FourierPhase$isFourierStroked = (value) =>
  value instanceof FourierStroked;

export class FourierAnalyzing extends $CustomType {}
export const FourierPhase$FourierAnalyzing = () => new FourierAnalyzing();
export const FourierPhase$isFourierAnalyzing = (value) =>
  value instanceof FourierAnalyzing;

export class FourierReady extends $CustomType {}
export const FourierPhase$FourierReady = () => new FourierReady();
export const FourierPhase$isFourierReady = (value) =>
  value instanceof FourierReady;

export class Model extends $CustomType {
  constructor(source, code_open, error, auto_reset, shape_slider, speed, paused, library, fourier_mode, fourier_phase) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.auto_reset = auto_reset;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
    this.library = library;
    this.fourier_mode = fourier_mode;
    this.fourier_phase = fourier_phase;
  }
}
export const Model$Model = (source, code_open, error, auto_reset, shape_slider, speed, paused, library, fourier_mode, fourier_phase) =>
  new Model(source,
  code_open,
  error,
  auto_reset,
  shape_slider,
  speed,
  paused,
  library,
  fourier_mode,
  fourier_phase);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$auto_reset = (value) => value.auto_reset;
export const Model$Model$3 = (value) => value.auto_reset;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$6 = (value) => value.paused;
export const Model$Model$library = (value) => value.library;
export const Model$Model$7 = (value) => value.library;
export const Model$Model$fourier_mode = (value) => value.fourier_mode;
export const Model$Model$8 = (value) => value.fourier_mode;
export const Model$Model$fourier_phase = (value) => value.fourier_phase;
export const Model$Model$9 = (value) => value.fourier_phase;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode = () => new ToggleCode();
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class ResetAnimation extends $CustomType {}
export const Msg$ResetAnimation = () => new ResetAnimation();
export const Msg$isResetAnimation = (value) => value instanceof ResetAnimation;

export class SetAutoReset extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetAutoReset = ($0) => new SetAutoReset($0);
export const Msg$isSetAutoReset = (value) => value instanceof SetAutoReset;
export const Msg$SetAutoReset$0 = (value) => value[0];

export class Play extends $CustomType {}
export const Msg$Play = () => new Play();
export const Msg$isPlay = (value) => value instanceof Play;

export class Pause extends $CustomType {}
export const Msg$Pause = () => new Pause();
export const Msg$isPause = (value) => value instanceof Pause;

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawing = ($0) => new NewDrawing($0);
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;
export const Msg$NewDrawing$0 = (value) => value[0];

export class FourierDraw extends $CustomType {}
export const Msg$FourierDraw = () => new FourierDraw();
export const Msg$isFourierDraw = (value) => value instanceof FourierDraw;

export class FourierStrokeDone extends $CustomType {}
export const Msg$FourierStrokeDone = () => new FourierStrokeDone();
export const Msg$isFourierStrokeDone = (value) =>
  value instanceof FourierStrokeDone;

export class FourierRedraw extends $CustomType {}
export const Msg$FourierRedraw = () => new FourierRedraw();
export const Msg$isFourierRedraw = (value) => value instanceof FourierRedraw;

export class FourierAnalyze extends $CustomType {}
export const Msg$FourierAnalyze = () => new FourierAnalyze();
export const Msg$isFourierAnalyze = (value) => value instanceof FourierAnalyze;

export class FourierAnalyzed extends $CustomType {}
export const Msg$FourierAnalyzed = () => new FourierAnalyzed();
export const Msg$isFourierAnalyzed = (value) =>
  value instanceof FourierAnalyzed;

const default_speed = 1.0;

const path_color = "#d4c5a0";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let library = $data.load();
  let source = $data.current_source(library);
  return [
    new Model(
      source,
      true,
      "",
      true,
      10,
      default_speed,
      false,
      library,
      false,
      new FourierIdle(),
    ),
    $effect.batch(
      toList([
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
      ]),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.run_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function animate(model, paths, auto_reset) {
  let rendered = $list.map(
    paths,
    (_capture) => { return $render.render_path(_capture, path_color); },
  );
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let rate = _block;
  return $effect.from(
    (_) => {
      $render.set_drawing(rendered);
      $render.set_speed(rate);
      if (auto_reset) {
        return $render.reset_clock();
      } else {
        return undefined;
      }
    },
  );
}

function clear_drawing() {
  return $effect.from((_) => { return $render.set_drawing(toList([])); });
}

function apply_source(model, auto_reset) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof $drawing.Geometry) {
      let paths = $1[0];
      return [
        new Model(
          model.source,
          model.code_open,
          "",
          model.auto_reset,
          model.shape_slider,
          model.speed,
          model.paused,
          model.library,
          false,
          new FourierIdle(),
        ),
        animate(model, paths, auto_reset),
      ];
    } else {
      let n = $1.n_circles;
      let entering = !model.fourier_mode;
      let restart = auto_reset || entering;
      let _block;
      if (entering) {
        _block = $int.clamp(n, 1, 100);
      } else {
        _block = $int.clamp(model.shape_slider, 1, 100);
      }
      let slider = _block;
      let _block$1;
      if (restart) {
        _block$1 = new FourierIdle();
      } else {
        _block$1 = model.fourier_phase;
      }
      let phase = _block$1;
      let model$1 = new Model(
        model.source,
        model.code_open,
        "",
        model.auto_reset,
        slider,
        model.speed,
        true,
        model.library,
        true,
        phase,
      );
      let _block$2;
      if (restart) {
        _block$2 = $effect.from(
          (_) => {
            $render.cancel_sketch();
            $render.set_fourier_circle_count(slider);
            return $render.set_speed(0.0);
          },
        );
      } else {
        _block$2 = $effect.from(
          (_) => { return $render.set_fourier_circle_count(slider); },
        );
      }
      let fx = _block$2;
      return [model$1, fx];
    }
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        msg,
        model.auto_reset,
        model.shape_slider,
        model.speed,
        model.paused,
        model.library,
        false,
        new FourierIdle(),
      ),
      clear_drawing(),
    ];
  }
}

function parse_rate(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    let $1 = $int.parse(text);
    if ($1 instanceof Ok) {
      let n = $1[0];
      return new Ok($int.to_float(n));
    } else {
      return new Error(undefined);
    }
  }
}

function apply_speed(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let rate = _block;
  return $effect.from((_) => { return $render.set_speed(rate); });
}

function persist(library) {
  return $effect.from((_) => { return $data.save(library); });
}

function open_drawing(model, name, source, auto_reset) {
  let _block;
  let _pipe = model.library;
  let _pipe$1 = $data.put(_pipe, name, source);
  _block = $data.set_current(_pipe$1, name);
  let library = _block;
  let model$1 = new Model(
    source,
    model.code_open,
    model.error,
    model.auto_reset,
    model.shape_slider,
    model.speed,
    model.paused,
    library,
    model.fourier_mode,
    model.fourier_phase,
  );
  let $ = apply_source(model$1, auto_reset);
  let model$2;
  let eval$;
  model$2 = $[0];
  eval$ = $[1];
  return [
    model$2,
    $effect.batch(
      toList([
        persist(library),
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        eval$,
      ]),
    ),
  ];
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.put(model.library, model.library.current, text);
    let $ = apply_source(
      new Model(
        text,
        model.code_open,
        model.error,
        model.auto_reset,
        model.shape_slider,
        model.speed,
        model.paused,
        library,
        model.fourier_mode,
        model.fourier_phase,
      ),
      model.auto_reset,
    );
    let model$1;
    let eval$;
    model$1 = $[0];
    eval$ = $[1];
    return [model$1, $effect.batch(toList([persist(library), eval$]))];
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.error,
        model.auto_reset,
        model.shape_slider,
        model.speed,
        model.paused,
        model.library,
        model.fourier_mode,
        model.fourier_phase,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ResetAnimation) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SetAutoReset) {
    let on = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        on,
        model.shape_slider,
        model.speed,
        model.paused,
        model.library,
        model.fourier_mode,
        model.fourier_phase,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof Play) {
    let $ = model.fourier_mode;
    let $1 = model.fourier_phase;
    if ($) {
      if ($1 instanceof FourierReady) {
        let model$1 = new Model(
          model.source,
          model.code_open,
          model.error,
          model.auto_reset,
          model.shape_slider,
          model.speed,
          false,
          model.library,
          model.fourier_mode,
          model.fourier_phase,
        );
        return [model$1, apply_speed(model$1)];
      } else {
        return [model, $effect.none()];
      }
    } else {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.error,
        model.auto_reset,
        model.shape_slider,
        model.speed,
        false,
        model.library,
        model.fourier_mode,
        model.fourier_phase,
      );
      return [model$1, apply_speed(model$1)];
    }
  } else if (msg instanceof Pause) {
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.error,
      model.auto_reset,
      model.shape_slider,
      model.speed,
      true,
      model.library,
      model.fourier_mode,
      model.fourier_phase,
    );
    return [model$1, apply_speed(model$1)];
  } else if (msg instanceof SetShapeSlider) {
    let text = msg[0];
    let $ = $int.parse(text);
    if ($ instanceof Ok) {
      let n = $[0];
      let $1 = model.fourier_mode;
      if ($1) {
        let n$1 = $int.clamp(n, 1, 100);
        let model$1 = new Model(
          model.source,
          model.code_open,
          model.error,
          model.auto_reset,
          n$1,
          model.speed,
          model.paused,
          model.library,
          model.fourier_mode,
          model.fourier_phase,
        );
        return [
          model$1,
          $effect.from((_) => { return $render.set_fourier_circle_count(n$1); }),
        ];
      } else {
        return apply_source(
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.auto_reset,
            $int.clamp(n, 0, 100),
            model.speed,
            model.paused,
            model.library,
            model.fourier_mode,
            model.fourier_phase,
          ),
          false,
        );
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let text = msg[0];
    let $ = parse_rate(text);
    if ($ instanceof Ok) {
      let rate = $[0];
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.error,
        model.auto_reset,
        model.shape_slider,
        rate,
        model.paused,
        model.library,
        model.fourier_mode,
        model.fourier_phase,
      );
      return [model$1, apply_speed(model$1)];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SelectDrawing) {
    let value = msg[0];
    let $ = value === $data.new_drawing_value;
    if ($) {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let $1 = $data.source_of(model.library, value);
      if ($1 instanceof Ok) {
        let source = $1[0];
        return open_drawing(model, value, source, model.auto_reset);
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof NewDrawing) {
    let name = msg[0];
    let name$1 = $string.trim(name);
    if (name$1 === "") {
      return [model, $effect.none()];
    } else {
      let $ = $data.source_of(model.library, name$1);
      if ($ instanceof Ok) {
        let source = $[0];
        return open_drawing(model, name$1, source, model.auto_reset);
      } else {
        return open_drawing(model, name$1, $data.new_source, model.auto_reset);
      }
    }
  } else if (msg instanceof FourierDraw) {
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.error,
      model.auto_reset,
      model.shape_slider,
      model.speed,
      true,
      model.library,
      model.fourier_mode,
      new FourierAwaiting(),
    );
    return [
      model$1,
      $effect.from(
        (dispatch) => {
          $render.set_speed(0.0);
          $render.set_fourier_circle_count(model$1.shape_slider);
          return $render.begin_sketch(
            () => { return dispatch(new FourierStrokeDone()); },
          );
        },
      ),
    ];
  } else if (msg instanceof FourierStrokeDone) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.auto_reset,
        model.shape_slider,
        model.speed,
        model.paused,
        model.library,
        model.fourier_mode,
        new FourierStroked(),
      ),
      $effect.none(),
    ];
  } else if (msg instanceof FourierRedraw) {
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.error,
      model.auto_reset,
      model.shape_slider,
      model.speed,
      true,
      model.library,
      model.fourier_mode,
      new FourierIdle(),
    );
    return [
      model$1,
      $effect.from(
        (_) => {
          $render.cancel_sketch();
          return $render.set_speed(0.0);
        },
      ),
    ];
  } else if (msg instanceof FourierAnalyze) {
    let $ = model.fourier_phase;
    if ($ instanceof FourierStroked) {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.error,
        model.auto_reset,
        model.shape_slider,
        model.speed,
        model.paused,
        model.library,
        model.fourier_mode,
        new FourierAnalyzing(),
      );
      return [
        model$1,
        $effect.from(
          (dispatch) => {
            $render.set_fourier_circle_count(model$1.shape_slider);
            return $render.analyze_sketch(
              (_) => { return undefined; },
              () => { return dispatch(new FourierAnalyzed()); },
            );
          },
        ),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.auto_reset,
        model.shape_slider,
        model.speed,
        true,
        model.library,
        model.fourier_mode,
        new FourierReady(),
      ),
      $effect.from(
        (_) => {
          $render.reset_clock();
          return $render.set_speed(0.0);
        },
      ),
    ];
  }
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      toList([$attr.class$("output")]),
      toList([$html.text(msg)]),
    );
  }
}

function view_sliders(model) {
  return $html.div(
    toList([$attr.class$("slider-bar")]),
    toList([
      $html.label(
        toList([$attr.class$("slider")]),
        toList([
          $html.span(toList([]), toList([$html.text("shape")])),
          $html.input(
            toList([
              $attr.type_("range"),
              $attr.min(
                (() => {
                  let $ = model.fourier_mode;
                  if ($) {
                    return "1";
                  } else {
                    return "0";
                  }
                })(),
              ),
              $attr.max("100"),
              $attr.step("1"),
              $attr.value($int.to_string(model.shape_slider)),
              $attr.attribute("data-test-id", "shape-slider"),
              $event.on_input((var0) => { return new SetShapeSlider(var0); }),
            ]),
          ),
        ]),
      ),
      $html.label(
        toList([$attr.class$("slider")]),
        toList([
          $html.span(toList([]), toList([$html.text("speed")])),
          $html.input(
            toList([
              $attr.type_("range"),
              $attr.min("-3"),
              $attr.max("3"),
              $attr.step("0.1"),
              $attr.value($float.to_string(model.speed)),
              $attr.attribute("data-test-id", "speed-slider"),
              $event.on_input((var0) => { return new SetSpeed(var0); }),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function icon_svg(children) {
  return $svg.svg(
    toList([
      $attr.class$("btn-icon"),
      $attr.attribute("viewBox", "0 0 24 24"),
      $attr.attribute("aria-hidden", "true"),
    ]),
    children,
  );
}

function reset_icon() {
  return icon_svg(
    toList([
      $svg.circle(
        toList([
          $attr.attribute("cx", "12"),
          $attr.attribute("cy", "12"),
          $attr.attribute("r", "9"),
          $attr.attribute("fill", "none"),
          $attr.attribute("stroke", "currentColor"),
          $attr.attribute("stroke-width", "2"),
        ]),
      ),
      $svg.polygon(
        toList([
          $attr.attribute("points", "10,8 17,12 10,16"),
          $attr.attribute("fill", "currentColor"),
        ]),
      ),
    ]),
  );
}

function view_reset_controls(model) {
  return $html.div(
    toList([$attr.class$("reset-btn")]),
    toList([
      $html.button(
        toList([$attr.class$("icon-btn"), $event.on_click(new ResetAnimation())]),
        toList([reset_icon(), $html.text("Reset Animation")]),
      ),
      $html.label(
        toList([$attr.class$("auto-reset")]),
        toList([
          $html.input(
            toList([
              $attr.type_("checkbox"),
              $attr.checked(model.auto_reset),
              $event.on_check((var0) => { return new SetAutoReset(var0); }),
            ]),
          ),
          $html.text("Auto-reset"),
        ]),
      ),
    ]),
  );
}

function pause_icon() {
  return icon_svg(
    toList([
      $svg.rect(
        toList([
          $attr.attribute("x", "7"),
          $attr.attribute("y", "6"),
          $attr.attribute("width", "4"),
          $attr.attribute("height", "12"),
          $attr.attribute("rx", "1"),
          $attr.attribute("fill", "currentColor"),
        ]),
      ),
      $svg.rect(
        toList([
          $attr.attribute("x", "13"),
          $attr.attribute("y", "6"),
          $attr.attribute("width", "4"),
          $attr.attribute("height", "12"),
          $attr.attribute("rx", "1"),
          $attr.attribute("fill", "currentColor"),
        ]),
      ),
    ]),
  );
}

function play_icon() {
  return icon_svg(
    toList([
      $svg.polygon(
        toList([
          $attr.attribute("points", "8,6 18,12 8,18"),
          $attr.attribute("fill", "currentColor"),
        ]),
      ),
    ]),
  );
}

function view_play_pause() {
  return $html.div(
    toList([$attr.class$("playback-btns")]),
    toList([
      $html.button(
        toList([
          $attr.class$("icon-btn"),
          $attr.attribute("title", "Play"),
          $event.on_click(new Play()),
        ]),
        toList([play_icon(), $html.text("Play")]),
      ),
      $html.button(
        toList([
          $attr.class$("icon-btn"),
          $attr.attribute("title", "Pause"),
          $event.on_click(new Pause()),
        ]),
        toList([pause_icon(), $html.text("Pause")]),
      ),
    ]),
  );
}

function view_top_controls(model) {
  return $html.div(
    toList([$attr.class$("top-controls")]),
    toList([view_play_pause(), view_reset_controls(model)]),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      toList([
        $attr.class$("icon-btn reveal-code"),
        $attr.attribute("title", "Show code"),
        $event.on_click(new ToggleCode()),
      ]),
      toList([$html.text("⟩")]),
    );
  }
}

function view_anim(model) {
  return $html.div(
    toList([$attr.class$("canvas-area")]),
    toList([
      view_reveal_code(model),
      $html.canvas(
        toList([
          $attr.id("animation-canvas"),
          $attr.class$(
            (() => {
              let $ = model.fourier_phase;
              if ($ instanceof FourierAwaiting) {
                return "canvas sketching";
              } else {
                return "canvas";
              }
            })(),
          ),
        ]),
      ),
      view_top_controls(model),
      view_sliders(model),
      view_error(model),
    ]),
  );
}

function view_fourier_controls(model) {
  let $ = model.fourier_mode;
  if ($) {
    let $1 = model.fourier_phase;
    if ($1 instanceof FourierIdle) {
      return $html.div(
        toList([$attr.class$("fourier-actions")]),
        toList([
          $html.button(
            toList([
              $attr.class$("icon-btn"),
              $event.on_click(new FourierDraw()),
            ]),
            toList([$html.text("Draw Shape!")]),
          ),
        ]),
      );
    } else if ($1 instanceof FourierAwaiting) {
      return $html.div(
        toList([$attr.class$("fourier-actions")]),
        toList([
          $html.button(
            toList([$attr.class$("icon-btn")]),
            toList([$html.text("awaiting input...")]),
          ),
        ]),
      );
    } else if ($1 instanceof FourierStroked) {
      return $html.div(
        toList([$attr.class$("fourier-actions split")]),
        toList([
          $html.button(
            toList([
              $attr.class$("icon-btn"),
              $event.on_click(new FourierRedraw()),
            ]),
            toList([$html.text("Redraw")]),
          ),
          $html.button(
            toList([
              $attr.class$("icon-btn"),
              $event.on_click(new FourierAnalyze()),
            ]),
            toList([$html.text("Analyze")]),
          ),
        ]),
      );
    } else if ($1 instanceof FourierAnalyzing) {
      return $html.div(
        toList([$attr.class$("fourier-actions split")]),
        toList([
          $html.button(
            toList([
              $attr.class$("icon-btn"),
              $event.on_click(new FourierRedraw()),
            ]),
            toList([$html.text("Redraw")]),
          ),
          $html.button(
            toList([
              $attr.class$("icon-btn"),
              $event.on_click(new FourierAnalyze()),
            ]),
            toList([$html.text("Analyze")]),
          ),
        ]),
      );
    } else {
      return $html.div(
        toList([$attr.class$("fourier-actions split")]),
        toList([
          $html.button(
            toList([
              $attr.class$("icon-btn"),
              $event.on_click(new FourierRedraw()),
            ]),
            toList([$html.text("Redraw")]),
          ),
          $html.span(
            toList([$attr.class$("fourier-analyzed")]),
            toList([$html.text("Analyzed, press Play")]),
          ),
        ]),
      );
    }
  } else {
    return $element.none();
  }
}

function view_drawing_select(model) {
  let options = $list.map(
    model.library.drawings,
    (drawing) => {
      return $html.option(
        toList([
          $attr.value(drawing.name),
          $attr.selected(drawing.name === model.library.current),
        ]),
        drawing.name,
      );
    },
  );
  return $html.div(
    toList([$attr.class$("drawing-tools")]),
    toList([
      view_fourier_controls(model),
      $html.select(
        toList([
          $attr.class$("drawing-select"),
          $attr.attribute("data-test-id", "drawing-select"),
          $attr.value(model.library.current),
          $event.on_change((var0) => { return new SelectDrawing(var0); }),
        ]),
        $list.append(
          options,
          toList([
            $html.option(
              toList([$attr.value($data.new_drawing_value)]),
              "New drawing…",
            ),
          ]),
        ),
      ),
    ]),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    toList([$attr.class$(app_class)]),
    toList([
      $html.div(
        toList([$attr.class$("code-col")]),
        toList([
          $editor.view_panel(new ToggleCode(), view_drawing_select(model)),
        ]),
      ),
      view_anim(model),
    ]),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      676,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 18856,
        end: 18905,
        pattern_start: 18867,
        pattern_end: 18872
      }
    )
  }
  return undefined;
}
