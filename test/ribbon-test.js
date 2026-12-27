import assert from "node:assert";
import {it} from "vitest";
import {ribbon, ribbonArrow} from "d3-chord";

it("ribbon() has the expected defaults", () => {
  const r = ribbon();
  assert.strictEqual(r.radius()({radius: 42}), 42);
  assert.strictEqual(r.startAngle()({startAngle: 42}), 42);
  assert.strictEqual(r.endAngle()({endAngle: 42}), 42);
  assert.deepStrictEqual(r.source()({source: {name: "foo"}}), {name: "foo"});
  assert.deepStrictEqual(r.target()({target: {name: "foo"}}), {name: "foo"});
  assert.strictEqual(r.context(), null);
});

it("ribbon.radius(radius) sets the radius accessor", () => {
  const foo = d => d.foo;
  const r = ribbon();
  assert.strictEqual(r.radius(foo), r);
  assert.strictEqual(r.radius(), foo);
  assert.strictEqual(r.radius(42), r);
  assert.strictEqual(r.radius()(), 42);
});

it("ribbon.startAngle(startAngle) sets the startAngle accessor", () => {
  const foo = d => d.foo;
  const r = ribbon();
  assert.strictEqual(r.startAngle(foo), r);
  assert.strictEqual(r.startAngle(), foo);
  assert.strictEqual(r.startAngle(1.2), r);
  assert.strictEqual(r.startAngle()(), 1.2);
});

it("ribbon.endAngle(endAngle) sets the endAngle accessor", () => {
  const foo = d => d.foo;
  const r = ribbon();
  assert.strictEqual(r.endAngle(foo), r);
  assert.strictEqual(r.endAngle(), foo);
  assert.strictEqual(r.endAngle(1.2), r);
  assert.strictEqual(r.endAngle()(), 1.2);
});

it("ribbon.source(source) sets the source accessor", () => {
  const foo = d => d.foo;
  const r = ribbon();
  assert.strictEqual(r.source(foo), r);
  assert.strictEqual(r.source(), foo);
});

it("ribbon.target(target) sets the target accessor", () => {
  const foo = d => d.foo;
  const r = ribbon();
  assert.strictEqual(r.target(foo), r);
  assert.strictEqual(r.target(), foo);
});

it("ribbon() draws both endpoints of an aligned ribbon with different radii", () => {
  const path = ribbon().sourceRadius(100).targetRadius(50)({
    source: {startAngle: 0, endAngle: 1},
    target: {startAngle: 0, endAngle: 1}
  });
  assert.deepStrictEqual(path.match(/A\d+,\d+/g), ["A100,100", "A50,50"]);
});

it("ribbonArrow() draws the arrowhead when only the endpoint radii differ", () => {
  const points = [];
  const context = {
    moveTo() {},
    arc() {},
    quadraticCurveTo() {},
    lineTo(x, y) { points.push([x, y]); },
    closePath() {}
  };
  ribbonArrow().context(context)({
    source: {startAngle: 0, endAngle: 1, radius: 100},
    target: {startAngle: 0, endAngle: 1, radius: 50}
  });
  assert.strictEqual(points.length, 2);
  assert(Math.abs(Math.hypot(...points[0]) - 50) < 1e-9);
});

it("ribbon() draws only one arc when both endpoints coincide", () => {
  const endpoint = {startAngle: 0, endAngle: 1, radius: 100};
  assert.deepStrictEqual(ribbon()({source: endpoint, target: endpoint}).match(/A\d+,\d+/g), ["A100,100"]);
});
