import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const Gr = require("../lib.js");

const close = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

const G = Gr.constants.G, M = Gr.constants.mass, R = Gr.constants.radius;

test("g at the surface of the Earth", () => {
  close(Gr.surfaceG(G, M, R), 9.8203, 1e-4);
  close(Gr.surfaceG(G, M, R / 2), 4 * Gr.surfaceG(G, M, R), 1e-9);
});

test("g falls with the square of the distance from the centre", () => {
  const a = Gr.gAtHeight(G, M, R, 0);
  close(a.g, a.surface, 1e-12);
  const b = Gr.gAtHeight(G, M, R, R);
  close(b.g / a.g, 0.25, 1e-9);
  close(Gr.gAtHeight(G, M, R, 400e3).g, 8.6941, 1e-4);
});

test("the weight of a body on the ground and at a height", () => {
  const g0 = Gr.surfaceG(G, M, R);
  close(Gr.weight(70, g0), 687.42, 1e-4);
  close(Gr.weight(70, Gr.gAtHeight(G, M, R, 400e3).g), 608.59, 1e-4);
});

test("the pull between the Earth and the Moon", () => {
  const f = Gr.forceBetween(G, M, 7.35e22, 3.844e8);
  close(f, 1.9824e20, 1e-3);
  close(Gr.forceBetween(G, M, 7.35e22, 2 * 3.844e8) * 4, f, 1e-9);
});

test("the speed and period of a low circular orbit", () => {
  const o = Gr.orbit(G, M, R);
  close(o.speed, 7910, 1e-3);
  close(o.periodMinutes, 84.35, 1e-3);
  close(o.escape / o.speed, Math.SQRT2, 1e-12);
  close(o.escape, 11186, 1e-3);
});

test("the radius a period asks for, and Kepler's third law", () => {
  const r = Gr.radiusForPeriod(G, M, 86164);
  close(r, 4.2164e7, 1e-4);
  close(r - R, 3.5793e7, 1e-4);
  const k = Gr.kepler(G, M, r);
  close(k.period, 86164, 1e-4);
  const far = Gr.kepler(G, M, 2 * r);
  close(far.period / k.period, Math.pow(8, 0.5), 1e-9);
  close(k.constant, 4 * Math.PI * Math.PI / (G * M), 1e-9);
});

test("the energy of a satellite is negative and the kinetic part is half of it", () => {
  const e = Gr.satelliteEnergy(G, M, 500, R + 400e3);
  close(e.potential, -2 * e.kinetic, 1e-12);
  close(e.total, -e.kinetic, 1e-12);
  assert.ok(e.total < 0);
  close(e.binding, 0, 1e-12);
});

test("what it refuses", () => {
  assert.throws(() => Gr.surfaceG(G, M, 0), /أكبر من صفر/);
  assert.throws(() => Gr.gAtHeight(G, M, R, -1), /سالب/);
  assert.throws(() => Gr.forceBetween(G, M, 0, R), /أكبر من صفر/);
  assert.throws(() => Gr.orbit(G, M, "abc"), /لازم يكون رقم/);
  assert.throws(() => Gr.radiusForPeriod(G, M, -5), /أكبر من صفر/);
  assert.throws(() => Gr.satelliteEnergy(G, M, 10, 0), /أكبر من صفر/);
});

test("the file defines the global for a bare page with no module", () => {
  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.GravitationOrbits.surfaceG, "function");
  close(box.GravitationOrbits.surfaceG(G, M, R), 9.8203, 1e-4);
});