// Amer Karim Gravitation and Orbits - g at a height, the force between two masses, a circular orbit,
// escape speed, the radius a period needs, Kepler's third law and the energy of a satellite (no DOM)
(function (root) {
  'use strict';

  var EARTH_G = 6.674e-11;
  var EARTH_MASS = 5.972e24;
  var EARTH_RADIUS = 6371e3;

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  function notNegative(v, name) {
    var n = num(v, name);
    if (n < 0) throw new Error(name + ' مش ممكن يكون سالب');
    return n;
  }

  function surfaceG(G, M, R) {
    G = positive(G, 'ثابت الجذب');
    M = positive(M, 'كتلة الكوكب');
    R = positive(R, 'نصف قطر الكوكب');
    return G * M / (R * R);
  }

  function gAtHeight(G, M, R, h) {
    G = positive(G, 'ثابت الجذب');
    M = positive(M, 'كتلة الكوكب');
    R = positive(R, 'نصف قطر الكوكب');
    h = notNegative(h, 'الارتفاع');
    var r = R + h;
    var g = G * M / (r * r);
    var g0 = G * M / (R * R);
    return { radius: r, g: g, surface: g0, ratio: g / g0 };
  }

  function weight(m, g) {
    m = positive(m, 'الكتلة');
    return m * num(g, 'عجلة الجذب');
  }

  function forceBetween(G, m1, m2, r) {
    G = positive(G, 'ثابت الجذب');
    m1 = positive(m1, 'الكتلة الأولى');
    m2 = positive(m2, 'الكتلة التانية');
    r = positive(r, 'المسافة بين المركزين');
    return G * m1 * m2 / (r * r);
  }

  function orbit(G, M, r) {
    G = positive(G, 'ثابت الجذب');
    M = positive(M, 'كتلة الكوكب');
    r = positive(r, 'نصف قطر المدار');
    var gm = G * M;
    var speed = Math.sqrt(gm / r);
    var period = 2 * Math.PI * r / speed;
    var escape = Math.sqrt(2 * gm / r);
    return {
      radius: r,
      speed: speed,
      period: period,
      periodMinutes: period / 60,
      escape: escape,
      escapeRatio: escape / speed
    };
  }

  function radiusForPeriod(G, M, seconds) {
    G = positive(G, 'ثابت الجذب');
    M = positive(M, 'كتلة الكوكب');
    seconds = positive(seconds, 'الزمن الدوري');
    var gm = G * M;
    var r = Math.cbrt(gm * seconds * seconds / (4 * Math.PI * Math.PI));
    return r;
  }

  function kepler(G, M, semiMajor) {
    G = positive(G, 'ثابت الجذب');
    M = positive(M, 'كتلة الكوكب');
    semiMajor = positive(semiMajor, 'نصف المحور الأكبر');
    var gm = G * M;
    var period = 2 * Math.PI * Math.sqrt(semiMajor * semiMajor * semiMajor / gm);
    return { period: period, periodHours: period / 3600, constant: period * period / (semiMajor * semiMajor * semiMajor) };
  }

  function satelliteEnergy(G, M, m, r) {
    G = positive(G, 'ثابت الجذب');
    M = positive(M, 'كتلة الكوكب');
    m = positive(m, 'كتلة القمر الصناعي');
    r = positive(r, 'نصف قطر المدار');
    var ke = G * M * m / (2 * r);
    var pe = -G * M * m / r;
    return { kinetic: ke, potential: pe, total: ke + pe, binding: -ke - pe / 2 };
  }

  var api = {
    constants: { G: EARTH_G, mass: EARTH_MASS, radius: EARTH_RADIUS },
    surfaceG: surfaceG,
    gAtHeight: gAtHeight,
    weight: weight,
    forceBetween: forceBetween,
    orbit: orbit,
    radiusForPeriod: radiusForPeriod,
    kepler: kepler,
    satelliteEnergy: satelliteEnergy
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.GravitationOrbits = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);