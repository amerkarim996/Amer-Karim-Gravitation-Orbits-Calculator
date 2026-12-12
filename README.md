# Amer Karim — Gravitation and Orbits

The gravitation chapter of the Thanawiya physics course as a working page: the field strength at the
surface and at a height, the weight there, the pull between two masses, a circular orbit's speed and
period, escape speed, the radius a known period needs, Kepler's third law and the energy of a satellite.

Live page: <https://amerkarim996.github.io/Amer-Karim-Gravitation-Orbits-Calculator/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **g = GM/R²** at the surface, and **GM/(R+h)²** at a height, with the ratio to the surface value shown
  so the inverse-square fall-off is visible: one Earth radius up, g is a quarter of what it was.
- **Weight** on the ground and at the height, from the same mass, so a 70 kg body goes from 687 N to
  609 N at 400 km.
- **F = G m₁ m₂ / r²** between any two masses, with the same force at double the distance shown next to
  it as a quarter, which is the point students lose marks on.
- **A circular orbit**: v = √(GM/r), T = 2πr/v in seconds and minutes, the escape speed √(2GM/r) and the
  ratio of the two, which is √2 at every radius.
- **The radius a period needs**: r³ = GM T²/4π², then the altitude above the surface and the speed there.
  One sidereal day gives the geostationary radius.
- **Kepler's third law** checked on the radius it just computed, with T²/a³ shown as the constant it is.
- **Satellite energy**: KE = GMm/2r, PE = −GMm/r, the total (negative, which is what keeps it in orbit)
  and the ratio of the two, which is always −2.
- Refusals: a zero or negative mass, radius or period, a negative height, and text that is not a number
  all raise a clear Arabic message instead of a made-up answer.

## Constants

The page opens with G = 6.674 × 10⁻¹¹ N m²/kg², M = 5.972 × 10²⁴ kg and R = 6 371 km, and every field is
editable, because a question that fixes g = 9.8 wants its own number for that step. With the measured
values the surface g comes out as 9.8203 m/s², not the rounded 9.8.

## What it does not do

Circular orbits on a spherical planet only. No elliptical orbits, no drag, no Earth rotation adding to the
launch speed, and no third body.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks the surface g and
its fourfold rise at half the radius, the inverse-square fall-off, the 70 kg weight at both points, the
Earth–Moon pull (1.98 × 10²⁰ N) and its quarter at double the distance, the 7.91 km/s low-orbit speed and
84.35 minute period, the √2 ratio to escape speed, the geostationary radius and altitude, Kepler's third
law on a doubled radius, the −2 ratio inside a satellite's energy, every refusal, and that the file defines
its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, five sections, Arabic labels, Latin numbers isolated left to right.
- `test/gravitation.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.