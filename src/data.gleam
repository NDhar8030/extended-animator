//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/int
import gleam/list
import gleam/result
import gleam/string

/// One named drawing's source, kept as the user typed it.
pub type Drawing {
  Drawing(name: String, source: String)
}

/// The user's drawings plus which one is open. Stored as one localStorage value.
pub type Library {
  Library(current: String, drawings: List(Drawing))
}

/// Sentinel `<option>` value that asks for a new drawing's name.
pub const new_drawing_value = "__new__"

/// Source used for a drawing created with "New drawing…".
pub const new_source = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const storage_key = "animator-library"

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── Load / save ───────────────────────────────────────────────────────────────

/// Restore the library. Missing or unreadable storage starts from `examples.all`.
pub fn load() -> Library {
  case storage_get(storage_key) {
    Ok(text) ->
      case decode(text) {
        Ok(library) -> normalize(library)
        Error(_) -> default_library()
      }
    Error(_) -> default_library()
  }
}

/// Write the library as one localStorage string that contains each drawing's
/// source as typed text.
pub fn save(library: Library) -> Nil {
  storage_set(storage_key, encode(library))
}

pub fn default_library() -> Library {
  let drawings =
    list.map(examples.all, fn(pair) { Drawing(pair.0, pair.1) })
  Library(current: first_name(drawings), drawings: drawings)
}

pub fn source_of(library: Library, name: String) -> Result(String, Nil) {
  case list.find(library.drawings, fn(d) { d.name == name }) {
    Ok(drawing) -> Ok(drawing.source)
    Error(_) -> Error(Nil)
  }
}

pub fn current_source(library: Library) -> String {
  case source_of(library, library.current) {
    Ok(source) -> source
    Error(_) ->
      case library.drawings {
        [drawing, ..] -> drawing.source
        [] -> new_source
      }
  }
}

/// Insert or replace a drawing's source, keeping list order for existing names.
pub fn put(library: Library, name: String, source: String) -> Library {
  Library(..library, drawings: upsert(library.drawings, name, source))
}

pub fn set_current(library: Library, name: String) -> Library {
  Library(..library, current: name)
}

fn first_name(drawings: List(Drawing)) -> String {
  case drawings {
    [drawing, ..] -> drawing.name
    [] -> "draw"
  }
}

fn normalize(library: Library) -> Library {
  case library.drawings {
    [] -> default_library()
    [first, ..] ->
      case source_of(library, library.current) {
        Ok(_) -> library
        Error(_) -> Library(..library, current: first.name)
      }
  }
}

fn upsert(
  drawings: List(Drawing),
  name: String,
  source: String,
) -> List(Drawing) {
  case list.find(drawings, fn(d) { d.name == name }) {
    Ok(_) ->
      list.map(drawings, fn(d) {
        case d.name == name {
          True -> Drawing(name, source)
          False -> d
        }
      })
    Error(_) -> list.append(drawings, [Drawing(name, source)])
  }
}

// Text format (one localStorage key), so Gradescope can find typed source:
//   1
//   <current name>
//   <count>
//   <name>
//   <grapheme length>
//   <source>
//   ...

fn encode(library: Library) -> String {
  let body =
    list.map(library.drawings, fn(d) {
      d.name
      <> "\n"
      <> int.to_string(string.length(d.source))
      <> "\n"
      <> d.source
      <> "\n"
    })
    |> string.concat
  "1\n"
  <> library.current
  <> "\n"
  <> int.to_string(list.length(library.drawings))
  <> "\n"
  <> body
}

fn decode(text: String) -> Result(Library, Nil) {
  let #(version, rest) = take_line(text)
  case version == "1" {
    False -> Error(Nil)
    True -> {
      let #(current, rest) = take_line(rest)
      let #(count_s, rest) = take_line(rest)
      use count <- result.try(int.parse(count_s))
      use drawings <- result.try(decode_drawings(rest, count, []))
      Ok(Library(current, drawings))
    }
  }
}

fn decode_drawings(
  text: String,
  left: Int,
  acc: List(Drawing),
) -> Result(List(Drawing), Nil) {
  case left {
    0 -> Ok(list.reverse(acc))
    _ if left < 0 -> Error(Nil)
    _ -> {
      let #(name, rest) = take_line(text)
      let #(len_s, rest) = take_line(rest)
      use len <- result.try(int.parse(len_s))
      let source = string.slice(rest, 0, len)
      let after = string.drop_start(rest, len)
      let after = case string.starts_with(after, "\n") {
        True -> string.drop_start(after, 1)
        False -> after
      }
      decode_drawings(after, left - 1, [Drawing(name, source), ..acc])
    }
  }
}

fn take_line(text: String) -> #(String, String) {
  case string.split_once(text, "\n") {
    Ok(pair) -> pair
    Error(_) -> #(text, "")
  }
}
