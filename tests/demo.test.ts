import assert from "node:assert/strict";
import { test } from "node:test";

import { check, PRESETS, SAME, toggle, type Differences } from "../src/lib/demo.ts";
import { release } from "../src/lib/release.ts";

const run = (d: Partial<Differences>) => {
  const r = check({ ...SAME, ...d });
  return [r.verdict, r.score];
};

test("the same router is good", () => assert.deepEqual(run({}), ["good", 0]));
test("no password is bad at once, whatever else matches", () => assert.deepEqual(run({ noPassword: true }), ["bad", null]));
test("a fake with the same lock is bad", () => {
  assert.deepEqual(run({ routerId: true, maker: true, channel: true }), ["bad", 4]);
  // Same maker and channel: the new router ID and first appearance are still two points.
  assert.deepEqual(run({ routerId: true }), ["bad", 2]);
});
test("one small change is still good, two are bad", () => {
  assert.deepEqual(run({ channel: true }), ["good", 1]);
  assert.deepEqual(run({ signal: true }), ["good", 1]);
  assert.deepEqual(run({ channel: true, signal: true }), ["bad", 2]);
});
test("a copied router ID on another channel is good, which is a known limit", () => {
  assert.deepEqual(run({ channel: true, routerId: false }), ["good", 1]);
});
test("a different maker always means a different router ID", () => {
  const withMaker = toggle(SAME, "maker");
  assert.equal(withMaker.routerId, true);
  assert.equal(toggle(withMaker, "routerId").maker, false);
});
test("presets give the answers their names promise", () => {
  assert.deepEqual(PRESETS.map((p) => check(p.value).verdict), ["bad", "bad", "good", "good"]);
});
test("release details are complete", () => {
  assert.match(release.sha256, /^[0-9a-f]{64}$/);
  assert.ok(release.apkUrl.endsWith(`/releases/latest/download/${release.fileName}`));
});
