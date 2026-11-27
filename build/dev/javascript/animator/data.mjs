//# sourceMappingURL=data.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

export class Library extends $CustomType {
  constructor(current, drawings) {
    super();
    this.current = current;
    this.drawings = drawings;
  }
}
export const Library$Library = (current, drawings) =>
  new Library(current, drawings);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$current = (value) => value.current;
export const Library$Library$0 = (value) => value.current;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$1 = (value) => value.drawings;

const storage_key = "animator-library";

/**
 * Source used for a drawing created with "New drawing…".
 */
export const new_source = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Sentinel `<option>` value that asks for a new drawing's name.
 */
export const new_drawing_value = "__new__";

function first_name(drawings) {
  if (drawings instanceof $Empty) {
    return "draw";
  } else {
    let drawing = drawings.head;
    return drawing.name;
  }
}

export function default_library() {
  let drawings = $list.map(
    $examples.all,
    (pair) => { return new Drawing(pair[0], pair[1]); },
  );
  return new Library(first_name(drawings), drawings);
}

export function source_of(library, name) {
  let $ = $list.find(library.drawings, (d) => { return d.name === name; });
  if ($ instanceof Ok) {
    let drawing = $[0];
    return new Ok(drawing.source);
  } else {
    return new Error(undefined);
  }
}

function normalize(library) {
  let $ = library.drawings;
  if ($ instanceof $Empty) {
    return default_library();
  } else {
    let first = $.head;
    let $1 = source_of(library, library.current);
    if ($1 instanceof Ok) {
      return library;
    } else {
      return new Library(first.name, library.drawings);
    }
  }
}

function take_line(text) {
  let $ = $string.split_once(text, "\n");
  if ($ instanceof Ok) {
    let pair = $[0];
    return pair;
  } else {
    return [text, ""];
  }
}

function decode_drawings(text, left, acc) {
  if (left === 0) {
    return new Ok($list.reverse(acc));
  } else if (left < 0) {
    return new Error(undefined);
  } else {
    let $ = take_line(text);
    let name;
    let rest;
    name = $[0];
    rest = $[1];
    let $1 = take_line(rest);
    let len_s;
    let rest$1;
    len_s = $1[0];
    rest$1 = $1[1];
    return $result.try$(
      $int.parse(len_s),
      (len) => {
        let source = $string.slice(rest$1, 0, len);
        let after = $string.drop_start(rest$1, len);
        let _block;
        let $2 = $string.starts_with(after, "\n");
        if ($2) {
          _block = $string.drop_start(after, 1);
        } else {
          _block = after;
        }
        let after$1 = _block;
        return decode_drawings(
          after$1,
          left - 1,
          listPrepend(new Drawing(name, source), acc),
        );
      },
    );
  }
}

function decode(text) {
  let $ = take_line(text);
  let version;
  let rest;
  version = $[0];
  rest = $[1];
  let $1 = version === "1";
  if ($1) {
    let $2 = take_line(rest);
    let current;
    let rest$1;
    current = $2[0];
    rest$1 = $2[1];
    let $3 = take_line(rest$1);
    let count_s;
    let rest$2;
    count_s = $3[0];
    rest$2 = $3[1];
    return $result.try$(
      $int.parse(count_s),
      (count) => {
        return $result.try$(
          decode_drawings(rest$2, count, toList([])),
          (drawings) => { return new Ok(new Library(current, drawings)); },
        );
      },
    );
  } else {
    return new Error(undefined);
  }
}

/**
 * Restore the library. Missing or unreadable storage starts from `examples.all`.
 */
export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let text = $[0];
    let $1 = decode(text);
    if ($1 instanceof Ok) {
      let library = $1[0];
      return normalize(library);
    } else {
      return default_library();
    }
  } else {
    return default_library();
  }
}

function encode(library) {
  let _block;
  let _pipe = $list.map(
    library.drawings,
    (d) => {
      return ((((d.name + "\n") + $int.to_string($string.length(d.source))) + "\n") + d.source) + "\n";
    },
  );
  _block = $string.concat(_pipe);
  let body = _block;
  return (((("1\n" + library.current) + "\n") + $int.to_string(
    $list.length(library.drawings),
  )) + "\n") + body;
}

/**
 * Write the library as one localStorage string that contains each drawing's
 * source as typed text.
 */
export function save(library) {
  return storage_set(storage_key, encode(library));
}

export function current_source(library) {
  let $ = source_of(library, library.current);
  if ($ instanceof Ok) {
    let source = $[0];
    return source;
  } else {
    let $1 = library.drawings;
    if ($1 instanceof $Empty) {
      return new_source;
    } else {
      let drawing = $1.head;
      return drawing.source;
    }
  }
}

function upsert(drawings, name, source) {
  let $ = $list.find(drawings, (d) => { return d.name === name; });
  if ($ instanceof Ok) {
    return $list.map(
      drawings,
      (d) => {
        let $1 = d.name === name;
        if ($1) {
          return new Drawing(name, source);
        } else {
          return d;
        }
      },
    );
  } else {
    return $list.append(drawings, toList([new Drawing(name, source)]));
  }
}

/**
 * Insert or replace a drawing's source, keeping list order for existing names.
 */
export function put(library, name, source) {
  return new Library(library.current, upsert(library.drawings, name, source));
}

export function set_current(library, name) {
  return new Library(name, library.drawings);
}
