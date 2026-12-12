import assert from "node:assert/strict"
import test from "node:test"
import { createSampleVault } from "./sample-vault.ts"
import {
  buildGraph,
  DEFAULT_GRAPH_SETTINGS,
  describeLinks,
  linkifyFirstMention,
  parseNote,
  rewriteWikilinks,
  sanitizeVault,
} from "./model.ts"

test("parse ignores fences, inline code and headings", () => {
  const parsed = parseNote(
    ["See [[Soil]] and #garden", "```", "[[Hidden]] #no", "```", "code `[[Also]]` and `#hidden`", "# Heading", "#tag"].join("\n"),
  )
  assert.deepEqual(
    parsed.links.map((link) => link.title),
    ["Soil"],
  )
  assert.deepEqual(parsed.tags, ["garden", "tag"])
})

test("rewrite keeps aliases and skips code", () => {
  const source = ["```", "[[Soil]]", "```", "See [[Soil#Layers|layers]] and [[soil]]."].join("\n")
  const next = rewriteWikilinks(source, "soil", "Earth")
  assert.match(next, /```\n\[\[Soil\]\]\n```/)
  assert.match(next, /\[\[Earth#Layers\|layers\]\]/)
  assert.match(next, /\[\[Earth\]\]\./)
})

test("linkify skips existing wikilinks and word parts", () => {
  const first = linkifyFirstMention("Soil, then more.", "Soil")
  assert.equal(first.content, "[[Soil]], then more.")
  const second = linkifyFirstMention("Already [[Soil]] and then Soil.", "Soil")
  assert.equal(second.content, "Already [[Soil]] and then [[Soil]].")
  const inside = linkifyFirstMention("This is notSoil and Soils.", "Soil")
  assert.equal(inside.changed, false)
})

test("sample vault graph has the intended holes and clusters", () => {
  const vault = createSampleVault()
  const titles = vault.notes.map((note) => note.title.toLowerCase())
  assert.equal(new Set(titles).size, titles.length)

  const graph = buildGraph(vault.notes, { ...DEFAULT_GRAPH_SETTINGS, focusId: null })
  assert.deepEqual(
    graph.nodes
      .filter((node) => node.kind === "ghost")
      .map((node) => node.title)
      .sort((a, b) => a.localeCompare(b, "en")),
    ["Deep work", "Earthworms", "Mycorrhiza"],
  )
  assert.deepEqual(
    graph.nodes
      .filter((node) => node.kind === "note" && node.realDegree === 0)
      .map((node) => node.title)
      .sort((a, b) => a.localeCompare(b, "en")),
    ["Saturday list", "Smell of rain"],
  )
  assert.ok(graph.links.length > 40)

  const masha = vault.notes.find((note) => note.title === "Masha")
  assert.ok(masha)
  const local = buildGraph(vault.notes, { ...DEFAULT_GRAPH_SETTINGS, mode: "local", depth: 1, focusId: masha.id })
  assert.deepEqual(
    local.nodes
      .filter((node) => node.kind === "note")
      .map((node) => node.title)
      .sort((a, b) => a.localeCompare(b, "en")),
    ["Compost", "Masha", "Neighborhood library", "Neighbors' course", "South wall bed", "The unfussy garden", "Workshop map"],
  )
  const wider = buildGraph(vault.notes, { ...DEFAULT_GRAPH_SETTINGS, mode: "local", depth: 2, focusId: masha.id })
  assert.ok(wider.nodes.some((node) => node.title === "Soil"))

  const info = describeLinks(vault.notes, masha)
  assert.ok(info.outgoing.some((link) => link.title === "Compost"))
  assert.ok(info.incoming.some((link) => link.title === "Compost"))
})

test("sanitize drops duplicate titles and rejects garbage", () => {
  assert.equal(sanitizeVault({ version: 2, notes: [] }), null)
  const clean = sanitizeVault({
    version: 1,
    name: "Test",
    origin: "import",
    notes: [
      { id: "a", title: "One", content: "text", folder: "Garden", createdAt: 1, updatedAt: 2 },
      { id: "b", title: " one ", content: "duplicate", folder: "Garden", createdAt: 1, updatedAt: 2 },
      { id: "c", title: "Two", content: "[[One]]", folder: "Folder/extra", createdAt: 1, updatedAt: 2 },
    ],
  })
  assert.ok(clean)
  assert.equal(clean.notes.length, 2)
  assert.equal(clean.notes[1]?.folder, "")
  assert.equal(clean.name, "Test")
})
