/* SGS Logistics Gate, Library Hub: one poster per induction session, drawn flat like a screen print (filmart.js v1).
   SGSFilm(i) returns { bg, ink, svg }. The lower third is left clear for the title. */
(function () {
"use strict";
var M = "#D6206E", S = "#8ED1FC", N = "#16143F", V = "#5B3BB0", A = "#FFB45E", T = "#0E7466", W = "#F7F6FB", D = "#0B0A24";
function r(x, y, w, h, c, o, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o || 0) + '" fill="' + c + '" ' + (e || "") + "/>" }
function c(x, y, q, f, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '" ' + (e || "") + "/>" }
function p(d, f, e) { return '<path d="' + d + '" fill="' + (f || "none") + '" ' + (e || "") + "/>" }
function l(d, s, w, e) { return p(d, "none", 'stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "")) }
function g(t, s) { return '<g transform="' + t + '">' + s + "</g>" }
function man(x, y, k, f) { return g("translate(" + x + " " + y + ") scale(" + k + ")", c(0, 0, 15, f) + p("M-28 54V44a24 24 0 0124-24h8a24 24 0 0124 24v10z", f)) }
/* the cab, seen from the side; wheels sit on y=0 */
function cab(x, y, k, f, w) { return g("translate(" + x + " " + y + ") scale(" + k + ")", p("M-62 -12V-34q0-10 10-11l16-2 14-20q4-6 12-6h30q8 0 13 6l15 20 12 3q9 2 9 11v21z", f) + p("M-28 -47l11-15q2-3 6-3h9v18zM5 -47v-18h13q4 0 7 3l11 15z", w) + c(-34, -12, 13, D) + c(-34, -12, 5, W) + c(38, -12, 13, D) + c(38, -12, 5, W)) }
function pin(x, y, k, f, h) { return g("translate(" + x + " " + y + ") scale(" + k + ")", p("M0 0C-30-36-38-52-38-68a38 38 0 0176 0C38-52 30-36 0 0z", f) + c(0, -68, 15, h)) }
function star(x, y, k, f) { return g("translate(" + x + " " + y + ") scale(" + k + ")", p("M0-20L6-7 20-6 9 4 13 18 0 10-13 18-9 4-20-6-6-7z", f, 'stroke="' + f + '" stroke-width="4" stroke-linejoin="round"')) }
function house(x, y, k, f, d) { return g("translate(" + x + " " + y + ") scale(" + k + ")", p("M-34 0V-34L0-64 34-34V0z", f, 'stroke="' + f + '" stroke-width="6" stroke-linejoin="round"') + r(-9, -26, 18, 29, d, 2)) }
function phone(x, y, k, f, s, b) { return g("translate(" + x + " " + y + ") scale(" + k + ")", r(0, 0, 100, 190, f, 18) + r(7, 7, 86, 176, s, 12) + r(36, 13, 28, 7, f, 4) + (b || "")) }
var P = [
/* 0 who rides */ [M, W, function () { return g("rotate(-9 100 95)", r(91, -40, 18, 80, N) + r(42, 30, 116, 150, W, 12) + r(84, 40, 32, 8, N, 4) + p("M42 66h116v0H42z", N) + c(100, 92, 20, N) + p("M64 146v-6a26 26 0 0126-26h20a26 26 0 0126 26v6z", N) + r(64, 156, 72, 8, S, 4)) }],
/* 1 areas and boundaries */ [S, N, function () { return c(100, 98, 128, "#6FBCEF") + c(100, 98, 92, "#4C9FDB") + c(100, 98, 56, N) + house(100, 122, .78, W, M) + c(178, 44, 9, M) }],
/* 2 pickup */ [A, N, function () { return c(100, 100, 76, N) + c(100, 100, 64, W) + p("M100 100V36A64 64 0 0036 100z", M) + l("M100 100V52", N, 8) + l("M100 100H64", N, 8) + c(100, 100, 7, N) }],
/* 3 drop-off */ [N, W, function () { return c(142, 54, 30, A) + c(128, 46, 28, N) + p("M0 190h200v110H0z", D) + r(14, 104, 34, 86, "#2B2870") + r(52, 72, 30, 118, "#24215F") + r(22, 116, 8, 10, A) + r(60, 88, 8, 10, A) + r(60, 128, 8, 10, A) + p("M176 172l50-18v44z", A, 'opacity=".5"') + cab(118, 192, .98, M, S) }],
/* 4 cancellations and no-shows */ [V, W, function () { return r(34, 36, 132, 132, W, 14) + p("M34 50a14 14 0 0114-14h104a14 14 0 0114 14v24H34z", N) + r(60, 24, 11, 26, A, 5) + r(129, 24, 11, 26, A, 5) + l("M72 94l56 54M128 94l-56 54", M, 17) }],
/* 5 help, respect and safety */ [T, W, function () { return l("M128 34a50 50 0 0142 42", A, 10) + l("M124 62a24 24 0 0120 20", A, 10) + p("M46 34l24-8q8-2 12 6l13 28q3 8-4 13L76 85q12 26 37 39l13-15q6-7 13-3l28 14q7 4 5 12l-9 24q-3 9-13 9C86 162 40 112 36 48q0-11 10-14z", W) }],
/* 6 in the car */ [S, N, function () { return g("rotate(-14 100 104)", c(100, 104, 70, "none", 'stroke="' + N + '" stroke-width="19"') + p("M34 92q66-24 132 0l-2 20q-34-4-42 18l-6 40H84l-6-40q-8-22-42-18z", N) + c(100, 112, 13, M)) }],
/* 7 feedback and conduct */ [V, W, function () { return p("M30 46a18 18 0 0118-18h104a18 18 0 0118 18v72a18 18 0 01-18 18h-48l-34 32v-32H48a18 18 0 01-18-18z", S) + r(92, 48, 17, 42, N, 8) + c(100.5, 108, 10, M) }],
/* 8 get the app */ [M, W, function () { return phone(50, 16, 1, N, S, l("M50 46v52M27 77l23 23 23-23", N, 13)) }],
/* 9 tag your geocode */ [T, W, function () { return p("M-10 128l90-34 60 22 70-28v110H-10z", "#0A5C51") + l("M-6 170L88 118l54 22 66-34", "#1E9C8A", 9) + '<ellipse cx="100" cy="160" rx="30" ry="8" fill="' + D + '" opacity=".35"/>' + pin(100, 158, 1.28, A, N) }],
/* 10 your home screen */ [N, W, function () { var b = "", k = [M, S, A, W, S, V], i; for (i = 0; i < 6; i++)b += r(15 + (i % 2) * 38, 32 + Math.floor(i / 2) * 38, 32, 32, k[i], 9); return phone(50, 16, 1, W, "#2B2870", b) }],
/* 11 every trip in the app */ [A, W, function () { return p("M40 205C70 160 196 150 128 92 100 68 112 30 118 0h26c-4 34-6 54 20 78 66 62-14 86-12 127z", N) + r(0, 200, 200, 100, N) + l("M98 196C112 168 190 150 148 92 130 68 128 34 131 8", W, 4, 'stroke-dasharray="13 14"') + cab(62, 118, .84, M, W) }],
/* 12 cancel, rate and feedback */ [N, W, function () { return star(100, 84, 3.1, A) + star(38, 146, 1, S) + star(162, 146, 1, S) + star(100, 166, 1, M) }],
/* 13 your role as SPOC */ [M, W, function () { return man(36, 78, .95, "#8E1249") + man(164, 78, .95, "#8E1249") + man(66, 88, 1.1, N) + man(134, 88, 1.1, N) + man(100, 92, 1.6, W) }],
/* 14 IROZ or Smart Transport */ [S, N, function () { return p("M0 0h200L0 236z", N) + l("M34 78h62M34 78l22-22M34 78l22 22", W, 14) + l("M166 134h-62M166 134l-22-22M166 134l-22 22", M, 14) }],
/* 15 the six eligibility checks */ [T, W, function () { var b = "", i, x, y; for (i = 0; i < 6; i++) { x = 58 + (i % 2) * 84; y = 44 + Math.floor(i / 2) * 60; b += c(x, y, 25, i === 5 ? A : W) + l("M" + (x - 11) + " " + (y + 1) + "l8 9 15-18", i === 5 ? N : T, 7) } return b }],
/* 16 adhoc requests and cut-offs */ [V, W, function () { return r(46, 22, 108, 16, W, 8) + r(46, 164, 108, 16, W, 8) + p("M58 38h84c0 36-30 46-30 63s30 27 30 63H58c0-36 30-46 30-63S58 74 58 38z", S) + p("M70 62h60c-7 16-20 24-24 34h-12c-4-10-17-18-24-34zM100 124c12 12 32 18 36 40H64c4-22 24-28 36-40z", M) + l("M100 96v30", M, 5) }],
/* 17 the icon tray */ [W, N, function () { var k = ["cancel", "call", "cab", "sos", "deboard", "home"]; return window.SGSign ? k.map(function (n, i) { return '<image href="data:image/svg+xml,' + encodeURIComponent(SGSign.svg(n)) + '" x="' + (34 + (i % 2) * 70) + '" y="' + (16 + Math.floor(i / 2) * 62) + '" width="60" height="56"/>' }).join("") : "" }],
/* 18 a ride, start to finish */ [M, W, function () { return c(100, 112, 62, A) + p("M0 126q100-34 200 0v174H0z", N) + p("M92 114h16l62 186H30z", D) + l("M100 128v12M100 154v18M100 188v28", W, 4) + house(154, 128, .62, W, M) + cab(66, 178, .62, S, N) }]
];
window.SGSFilm = function (i) {
  var f = P[i] || [[M, V, T, N][i % 4], W, function () { return p("M0 150h200v150H0z", D, 'opacity=".28"') + cab(100, 156, 1.35, i % 4 ? M : N, S) }];
  return { ink: f[1], svg: '<svg viewBox="0 0 200 300" aria-hidden="true">' + r(0, 0, 200, 300, f[0]) + f[2]() + "</svg>" }
};
})();
