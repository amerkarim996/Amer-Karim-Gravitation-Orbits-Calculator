# Amer Karim — Gravitation and Orbits Calculator

The gravitation chapter of the Thanawiya physics course, worked numerically:
g at a height, weight there, Newton's law between two masses, the speed and
period of a circular orbit, escape speed, Kepler's third law and the energy of a
satellite.

Live page: <https://amerkarim114-hab.github.io/Amer-Karim-Gravitation-Orbits-Calculator/>

## What it computes

| Quantity | Formula | Example answer |
| --- | --- | --- |
| g at the surface | GM/R² | 9.82 m/s² |
| g at height h | GM/(R+h)² | 8.69 m/s² at 400 km |
| Weight | mg | 687 N for 70 kg |
| Force between two masses | Gm₁m₂/r² | 1.98 × 10²⁰ N for Earth and Moon |
| Orbital speed | √(GM/r) | 7.9 km/s at the surface |
| Orbital period | 2πr/v | 84.5 min for a low orbit |
| Escape speed | √(2GM/r) | 11.2 km/s |
| Radius from period | (GMT²/4π²)^⅓ | 42 164 km for one day |
| Satellite energy | KE = GMm/2r, PE = −GMm/r | total = −KE |

Constants used throughout: G = 6.674 × 10⁻¹¹, M = 5.972 × 10²⁴ kg,
R = 6 371 km. Because they are the measured values, g at the surface comes out
as 9.82 m/s², not the rounded 9.8 that a problem statement often gives; when a
question fixes g = 9.8, use the problem's number for that step.

## What it does not do

It assumes a circular orbit and a spherical Earth. It does not handle elliptical
orbits, drag, or the rotation of the Earth adding to the launch speed.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the test suite. The
suite checks the surface g, the inverse-square fall-off (a quarter of g one
radius up), a 70 kg weight, the Earth-Moon force, the 7.9 km/s orbital speed and
11.2 km/s escape speed with their √2 ratio, the 84.5 minute low-orbit period,
the geostationary radius and altitude, Kepler's third law (four times the radius
is eight times the period), and the energy identity total = −KE.

## Run it

```sh
git clone https://github.com/amerkarim114-hab/Amer-Karim-Gravitation-Orbits-Calculator.git
cd Amer-Karim-Gravitation-Orbits-Calculator
node --test        # 10 tests, Node 18 or newer
```

Open `index.html` in a browser for the page. No build step, no network calls.

## Files

- `lib.js` — every formula (UMD: `require("./lib.js")` in Node, `GravLib` in the browser).
- `index.html` — the page: g and weight, force, orbit, energy, Kepler.
- `test/gravitation.test.mjs` — maths tests against textbook values, plus page wiring.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22.

## Licence

MIT. See `LICENSE`.

Built by Amer Karim.
