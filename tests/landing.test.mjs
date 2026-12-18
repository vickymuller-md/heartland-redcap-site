import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const page = read("app/page.tsx");
const sources = [
  page, read("app/layout.tsx"),
  ...Array.from(page.matchAll(/from "@\/(components\/[^"]+)"/g), m => read(m[1] + ".tsx")),
].join("\n");

test("internal links resolve and source links point to the research instrument", () => {
  for (const id of ["forms", "coverage", "quickstart", "validation"]) {
    assert.ok(page.includes('href: "#' + id + '"'));
    assert.equal(sources.split('id="' + id + '"').length, 2);
  }
  assert.match(page, /heartland-redcap-template\/blob\/main\/CITATION.cff/);
  assert.doesNotMatch(sources, /heartland-redcap-site\/releases|ready.to.import|<pending>|v1\.0\.0|validates cleanly|exactly|80% power/i);
  for (const phrase of ["v1.0.2", "v3.4.1", "v3.5.0-rc.1", "Synthetic handoff exercise", "ESSI", "8–40", "7–35", "combination-product", "nonproduction", "implementation#resources", "guide#implementation-readiness"]) {
    assert.ok(sources.includes(phrase), phrase);
  }
});

test("the discussion sheet preserves the eight independent tasks", () => {
  const csv = read("public/site-coverage-example.csv");
  assert.match(sources, /href="\/site-coverage-example.csv" download/);
  const [head, ...rows] = csv.trim().split("\n");
  const keys = head.split(",");
  assert.ok(!keys.includes("record_id") && !keys.includes("state"));
  const tasks = rows.map(row => {
    const values = row.split(",");
    assert.equal(values.length, keys.length);
    return Object.fromEntries(keys.map((key, i) => [key, values[i]]));
  });
  assert.equal(new Set(tasks.map(task => task.domain)).size, 8);
  assert.deepEqual(tasks.map(task => task.coverage_state), [..."LPLLUGUL"]);
  assert.deepEqual(tasks.filter(task => task.accepted_at).map(task => task.accepted_at), ["09:40"]);
  const template = new URL("../../redcap-template/examples/site-coverage-example.csv", import.meta.url);
  if (existsSync(template)) assert.equal(csv, readFileSync(template, "utf8"));
});
