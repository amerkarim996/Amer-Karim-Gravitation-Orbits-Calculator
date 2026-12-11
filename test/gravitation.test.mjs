import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const Gr = require("../lib.js");

const near = (got, want, tol, msg) => assert.ok(Math.abs(got - want) <= tol, `${msg || ""} got ${got}, wanted ${want} ± ${tol}`);

test("g at the surface comes out of the standard constants", () => {
  // G = 6.674e-11, M = 5.972e24 kg, R = 6.371e6 m
  near(Gr.gSurface(), 9.82, 0.01, "g at the surface");
  near(Gr.gAtHeight(0), Gr.gSurface(), 1e-12, "no height means the surface");
});

test("g falls off with the square of the distance", () => {
  const g0 = Gr.gSurface();
  near(Gr.gAtHeight(Gr.R), g0 / 4, 1e-9, "one Earth radius up");
  near(Gr.gRatio(Gr.R), 0.25, 1e-12);
  near(Gr.gRatio(0), 1, 1e-12);
  near(Gr.gAtHeight(400000), 8.69, 0.01, "the space station height, about 8.7 m/s2");
});

test("weight is mass times g", () => {
  near(Gr.weight(70, 0), 70 * Gr.gSurface(), 1e-9);
  near(Gr.weight(70, 0), 687.4, 0.5, "a 70 kg student at the surface");
  near(Gr.weight(70, Gr.R), 687.4 / 4, 0.5, "a quarter of the weight one radius up");
});

test("Newton's law between two masses", () => {
  const f = Gr.force(5.972e24, 7.35e22, 3.844e8);
  assert.equal(f.ok, true);
  near(f.F, 1.98e20, 2e18, "Earth and Moon");
  const bad = Gr.force(1, 1, 0);
  assert.equal(bad.ok, false, "zero distance is refused");
  assert.match(bad.reason, /zero/);
});

test("the speeds that go with a circular orbit", () => {
  near(Gr.orbitalSpeed(Gr.R), 7905, 20, "orbital speed at the surface, about 7.9 km/s");
  near(Gr.escapeSpeed(Gr.R), 11180, 30, "escape speed, about 11.2 km/s");
  near(Gr.escapeSpeed(Gr.R) / Gr.orbitalSpeed(Gr.R), Math.SQRT2, 1e-9, "escape is root two times orbital");
});

test("the period of a low orbit is about 84 minutes", () => {
  const T = Gr.orbitalPeriod(Gr.R);
  near(T, 5069, 30);
  near(T / 60, 84.5, 0.6);
});

test("a geostationary orbit comes out at the known radius", () => {
  const r = Gr.geostationaryRadius();
  near(r, 4.2164e7, 5e4, "radius");
  near(Gr.altitudeFromRadius(r), 3.579e7, 5e4, "about 35 800 km up");
  near(Gr.orbitalPeriod(r), 86164, 5, "one sidereal day");
});

test("Kepler's third law", () => {
  const a = Gr.R + 400000;
  near(Gr.keplerThird(a), Gr.orbitalPeriod(a), 1e-9, "same period either way");
  near(Gr.periodRatio(4, 1), 8, 1e-12, "four times the radius is eight times the period");
  near(Gr.periodRatio(1, 4), 0.125, 1e-12);
});

test("the energy of a satellite in a circular orbit", () => {
  const e = Gr.satelliteEnergy(500, Gr.R + 400000);
  near(e.pe, -2 * e.ke, 1e-6, "potential energy is minus twice the kinetic");
  near(e.total, -e.ke, 1e-6, "the total is minus the kinetic energy");
  near(e.speed, Gr.orbitalSpeed(Gr.R + 400000), 1e-9);
});

test("the page loads the same library the tests run", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const lib = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  assert.match(html, /<script src="lib\.js"><\/script>/);
  assert.match(lib, /root\.GravLib = api/);
  for (const fn of ["gSurface", "gAtHeight", "force", "orbitalSpeed", "orbitalPeriod", "escapeSpeed", "satelliteEnergy", "keplerThird"]) {
    assert.match(html, new RegExp("GravLib\\." + fn + "\\("), `page never calls GravLib.${fn}`);
  }
  assert.match(html, /Amer Karim/);
});
