//# sourceMappingURL=editor.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import { mountEditor as do_mount } from "./editor_ffi.mjs";
import { toList, CustomType as $CustomType } from "./gleam.mjs";

class RefEntry extends $CustomType {
  constructor(signature, description) {
    super();
    this.signature = signature;
    this.description = description;
  }
}

/**
 * Mount a CodeMirror editor showing text, routing every edit through on_change.
 * Mounting tears down any previous editor itself, so re-mounting just calls this
 * again — there is no separate unmount.
 * Mounting an editor doesn't change the animation. To animate the text in a
 * new editor, the caller has to update the animation too.
 */
export function mount(text, on_change) {
  return $effect.from(
    (dispatch) => {
      return do_mount(text, (t) => { return dispatch(on_change(t)); });
    },
  );
}

function list_functions() {
  return toList([
    new RefEntry(
      "list.map(list, fn(a) -> b) -> List(b)",
      "each element through `fn`",
    ),
    new RefEntry(
      "list.filter(list, fn(a) -> Bool) -> List(a)",
      "only the elements `fn` says True to",
    ),
    new RefEntry(
      "list.append(list, list) -> List(a)",
      "one list after the other",
    ),
    new RefEntry("list.length(list) -> Int", "the number of elements"),
    new RefEntry(
      "list.flatten(List(List(a))) -> List(a)",
      "the inner lists, end to end",
    ),
  ]);
}

function ref_group(title, entries) {
  return $html.div(
    toList([$attr.class$("reference-group")]),
    toList([
      $html.div(
        toList([$attr.class$("reference-group-title")]),
        toList([$html.text(title)]),
      ),
      $html.div(
        toList([$attr.class$("reference-rows")]),
        $list.map(
          entries,
          (e) => {
            return $html.div(
              toList([$attr.class$("reference-row")]),
              toList([
                $html.code(
                  toList([$attr.class$("reference-sig")]),
                  toList([$html.text(e.signature)]),
                ),
                $html.span(
                  toList([$attr.class$("reference-desc")]),
                  toList([$html.text(e.description)]),
                ),
              ]),
            );
          },
        ),
      ),
    ]),
  );
}

function functions() {
  return toList([
    new RefEntry(
      "random(min: Int, max: Int) -> Int",
      "a random int in [min, max)",
    ),
    new RefEntry("abs(n: Int) -> Int", "the absolute value of `n`"),
    new RefEntry(
      "Point(x: Int, y: Int)",
      "a point on the canvas: (0, 0) is the center, x and y run from -500 to 500, and y grows downward",
    ),
    new RefEntry("Line(start: Point, end: Point)", "a straight-line shape"),
    new RefEntry(
      "Path(shape, start: Int, end: Int, thickness: Int)",
      "draws a shape between times `start` and `end`, in 1/10 s (end <= start draws it instantly)",
    ),
    new RefEntry("SelfDraw()", "the shape the user draws with the mouse"),
    new RefEntry(
      "FourierCircles(SelfDraw(), n_circles: Int)",
      "approximate that stroke with 1 to 100 rotating circles",
    ),
  ]);
}

function inputs() {
  return toList([
    new RefEntry("shape_slider: Int", "the shape slider value, in [0, 100]"),
  ]);
}

function view_reference_panel() {
  return $html.details(
    toList([$attr.class$("reference")]),
    toList([
      $html.summary(
        toList([$attr.class$("reference-summary")]),
        toList([$html.text("Built-ins")]),
      ),
      $html.div(
        toList([$attr.class$("reference-body")]),
        toList([
          ref_group("Inputs", inputs()),
          ref_group("Functions", functions()),
          ref_group("Lists", list_functions()),
        ]),
      ),
    ]),
  );
}

/**
 * The code panel that sits beside the drawing: the live editor and a reference
 * of the built-in inputs and functions. The latest code that runs is rendered
 * continuously, so there is no explicit apply step.
 */
export function view_panel(on_collapse, drawing_select) {
  return $html.div(
    toList([$attr.class$("code-panel")]),
    toList([
      $html.div(
        toList([$attr.class$("code-header")]),
        toList([
          $html.span(
            toList([$attr.class$("code-title")]),
            toList([$html.text("draw code")]),
          ),
          $html.div(
            toList([$attr.class$("code-header-right")]),
            toList([
              drawing_select,
              $html.button(
                toList([
                  $attr.class$("icon-btn"),
                  $attr.attribute("title", "Hide code"),
                  $event.on_click(on_collapse),
                ]),
                toList([$html.text("⟨")]),
              ),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([$attr.class$("code-editor-wrap")]),
        toList([
          $element.unsafe_raw_html(
            "",
            "div",
            toList([$attr.id("code-editor"), $attr.class$("code-editor")]),
            "",
          ),
        ]),
      ),
      view_reference_panel(),
    ]),
  );
}
