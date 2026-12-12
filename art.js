/* Game Night — cover art. Each key draws a 112x112 scene on a 2D canvas context.
   Used by index.html via games.json: "cover": { "art": "<key>" }.
   (Moved here unchanged from the old menu so every game keeps its original artwork.) */
(function () {
  'use strict';
  var TAU = Math.PI * 2;
  function circle(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); }
  var ART = {
    pixie: function (g) {
      var sky = g.createLinearGradient(0, 0, 0, 112); sky.addColorStop(0, '#1b1148'); sky.addColorStop(1, '#2d6a3a'); g.fillStyle = sky; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#16381c'; g.fillRect(0, 86, 112, 26);
      g.fillStyle = 'rgba(220,200,255,.7)';
      g.beginPath(); g.ellipse(38, 50, 16, 8, -0.6, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(74, 50, 16, 8, 0.6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#8a4fff'; g.beginPath(); g.ellipse(56, 62, 24, 22, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f0c8ff'; g.beginPath(); g.ellipse(56, 70, 14, 12, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(47, 56, 8, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(65, 56, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2a1a14'; g.beginPath(); g.arc(49, 57, 4, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(67, 57, 4, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#8a4fff'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(48, 42); g.quadraticCurveTo(42, 28, 44, 24); g.stroke();
      g.beginPath(); g.moveTo(64, 42); g.quadraticCurveTo(70, 28, 68, 24); g.stroke();
      g.fillStyle = '#ff9ad4'; g.beginPath(); g.arc(44, 24, 4, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(68, 24, 4, 0, Math.PI * 2); g.fill();
    },
    cheetah: function (g) {
      var sky = g.createLinearGradient(0, 0, 0, 112); sky.addColorStop(0, '#5bb8ff'); sky.addColorStop(1, '#ffe7a8'); g.fillStyle = sky; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#d9b44a'; g.fillRect(0, 86, 112, 26);
      circle(g, 30, 30, 9, '#e8c96a'); circle(g, 82, 30, 9, '#e8c96a'); circle(g, 30, 31, 5, '#3a2a1a'); circle(g, 82, 31, 5, '#3a2a1a');
      circle(g, 56, 60, 32, '#f0a030');
      [[38, 42], [74, 42], [44, 80], [70, 82], [56, 34], [30, 62], [82, 62]].forEach(function (s) { circle(g, s[0], s[1], 3.5, '#2a1d12'); });
      circle(g, 56, 72, 14, '#fff1d6');
      circle(g, 44, 56, 7, '#fff'); circle(g, 68, 56, 7, '#fff'); circle(g, 44, 57, 4.5, '#2a1d12'); circle(g, 68, 57, 4.5, '#2a1d12');
      g.strokeStyle = '#2a1d12'; g.lineWidth = 2.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(46, 63); g.lineTo(49, 74); g.stroke(); g.beginPath(); g.moveTo(66, 63); g.lineTo(63, 74); g.stroke();
      circle(g, 56, 68, 4, '#2a1d12'); circle(g, 34, 70, 4, 'rgba(255,130,150,.6)'); circle(g, 78, 70, 4, 'rgba(255,130,150,.6)');
    },
    flytrap: function (g) {
      g.fillStyle = '#16301d'; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#c86a3c'; g.beginPath(); g.moveTo(34, 82); g.lineTo(78, 82); g.lineTo(72, 106); g.lineTo(40, 106); g.closePath(); g.fill();
      g.strokeStyle = '#3fa64a'; g.lineWidth = 5; g.beginPath(); g.moveTo(56, 82); g.quadraticCurveTo(52, 66, 56, 54); g.stroke();
      g.fillStyle = '#5fd16a'; g.beginPath(); g.ellipse(56, 40, 30, 14, -0.35, Math.PI, TAU); g.fill();
      g.beginPath(); g.ellipse(56, 50, 30, 14, 0.3, 0, Math.PI); g.fill();
      g.fillStyle = '#ff7c9c'; g.beginPath(); g.ellipse(56, 46, 24, 7, 0, 0, TAU); g.fill();
      g.fillStyle = '#f3f6fb'; for (var i = 0; i < 6; i++) { g.beginPath(); g.moveTo(34 + i * 9, 40); g.lineTo(38 + i * 9, 46); g.lineTo(42 + i * 9, 40); g.fill(); }
      circle(g, 92, 22, 7, '#2a2f45'); circle(g, 88, 16, 5, 'rgba(220,240,255,.8)'); circle(g, 97, 16, 5, 'rgba(220,240,255,.8)');
    },
    fort: function (g) {
      var sky = g.createLinearGradient(0, 0, 0, 112); sky.addColorStop(0, '#2b4f86'); sky.addColorStop(1, '#a8cdf5'); g.fillStyle = sky; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#eef5ff'; g.fillRect(0, 80, 112, 32);
      for (var i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#dbe8f8' : '#f6faff'; g.fillRect(8 + i * 24, 62, 22, 18); g.fillRect(8 + i * 24, 54, 10, 8); }
      circle(g, 36, 34, 13, '#ffffff'); circle(g, 32, 30, 4, '#e3eefc');
      circle(g, 84, 26, 8, '#ffffff');
      g.fillStyle = '#e53935'; g.fillRect(12, 92, 14, 14); g.fillStyle = '#1e88e5'; g.fillRect(86, 92, 14, 14);
    },
    hogwarts: function (g) {
      var sky = g.createLinearGradient(0, 0, 0, 112); sky.addColorStop(0, '#0b1030'); sky.addColorStop(1, '#2a2f66'); g.fillStyle = sky; g.fillRect(0, 0, 112, 112);
      circle(g, 84, 24, 11, '#f5efd0'); circle(g, 80, 21, 10, '#141a40');
      g.fillStyle = '#f3f6fb'; [[14, 14], [30, 30], [50, 12], [98, 52], [64, 36]].forEach(function (s) { g.fillRect(s[0], s[1], 2, 2); });
      g.fillStyle = '#3b3f66';
      [[18, 58, 14, 54], [40, 44, 16, 68], [64, 52, 14, 60], [84, 62, 12, 50]].forEach(function (t) {
        g.fillRect(t[0], t[1], t[2], t[3]);
        g.beginPath(); g.moveTo(t[0] - 3, t[1]); g.lineTo(t[0] + t[2] / 2, t[1] - 22); g.lineTo(t[0] + t[2] + 3, t[1]); g.closePath(); g.fill();
      });
      g.fillStyle = '#f2c14e'; [[22, 70], [46, 58], [46, 76], [68, 66], [88, 74]].forEach(function (w) { g.fillRect(w[0], w[1], 5, 8); });
      g.fillStyle = '#1c2140'; g.fillRect(0, 100, 112, 12);
    },
    snap: function (g) {
      g.fillStyle = '#123024'; g.fillRect(0, 0, 112, 112);
      circle(g, 88, 22, 12, '#ffd36a');
      g.fillStyle = '#5a3a22'; g.beginPath(); g.moveTo(30, 84); g.lineTo(82, 84); g.lineTo(76, 104); g.lineTo(36, 104); g.closePath(); g.fill();
      g.fillStyle = '#1f7a32'; g.fillRect(53, 62, 6, 22);
      g.fillStyle = '#2f9e3a'; g.beginPath(); g.moveTo(32, 64); g.quadraticCurveTo(56, 26, 80, 64); g.closePath(); g.fill();
      g.fillStyle = '#f4ffe8'; for (var i = 0; i < 5; i++) { g.fillRect(37 + i * 9, 40 + Math.abs(2 - i) * 4, 3, 7); }
      g.fillStyle = '#7fd0ff'; g.beginPath(); g.moveTo(20, 28); g.quadraticCurveTo(10, 44, 20, 46); g.quadraticCurveTo(30, 44, 20, 28); g.fill();
    },
    muggle: function (g) {
      var bg = g.createRadialGradient(40, 30, 6, 56, 56, 80); bg.addColorStop(0, '#8a5cf6'); bg.addColorStop(1, '#1a0b3a'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#fff1a8'; g.fillRect(22, 56, 30, 38); g.fillStyle = '#ffd36b'; g.fillRect(52, 56, 30, 38);
      g.fillStyle = '#5a2d00'; g.fillRect(50, 54, 4, 42);
      g.strokeStyle = '#c9a77a'; g.lineWidth = 2; for (var i = 0; i < 3; i++) { g.beginPath(); g.moveTo(27, 66 + i * 8); g.lineTo(47, 66 + i * 8); g.stroke(); g.beginPath(); g.moveTo(57, 66 + i * 8); g.lineTo(77, 66 + i * 8); g.stroke(); }
      g.strokeStyle = '#3b2412'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(86, 70); g.lineTo(70, 32); g.stroke();
      g.fillStyle = '#ffdc46'; g.beginPath();
      for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 5 : 12; g.lineTo(68 + Math.cos(a) * r, 24 + Math.sin(a) * r); }
      g.closePath(); g.fill();
    },
    deathvalley: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#f4c07a'); bg.addColorStop(1, '#e0a060'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#c47a4a'; g.beginPath(); g.moveTo(0, 70); g.lineTo(18, 48); g.lineTo(36, 62); g.lineTo(58, 42); g.lineTo(80, 58); g.lineTo(112, 50); g.lineTo(112, 112); g.lineTo(0, 112); g.fill();
      g.fillStyle = '#e8b870'; g.fillRect(0, 78, 112, 34);
      g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(92, 22, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3d8a46'; g.beginPath(); if (g.roundRect) g.roundRect(78, 58, 10, 28, 4); else g.rect(78, 58, 10, 28); g.fill();
      g.fillRect(70, 66, 8, 6); g.fillRect(70, 66, 6, 14); g.fillRect(88, 70, 8, 6); g.fillRect(90, 70, 6, 12);
      g.fillStyle = '#c4a05a'; g.beginPath(); g.ellipse(28, 88, 16, 11, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#7a5a32'; g.beginPath(); g.ellipse(24, 86, 12, 11, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f0d0b0'; g.beginPath(); g.arc(62, 70, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c4a05a'; g.beginPath(); g.ellipse(62, 64, 12, 4, 0, 0, Math.PI * 2); g.fill(); if (g.roundRect) { g.roundRect(54, 58, 16, 8, 3); g.fill(); } else g.fillRect(54, 58, 16, 8);
      g.fillStyle = '#d8c06a'; if (g.roundRect) { g.beginPath(); g.roundRect(54, 76, 16, 16, 4); g.fill(); } else g.fillRect(54, 76, 16, 16);
      g.fillStyle = '#3a5a88'; g.fillRect(55, 90, 5, 10); g.fillRect(66, 90, 5, 10);
      g.fillStyle = '#d4453a'; g.beginPath(); g.arc(62, 80, 6, 0.2, Math.PI - 0.2); g.fill();
    },
    redwoodcity: function (g) {
      g.fillStyle = '#1d2a33'; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#3a6f8f'; g.fillRect(0, 0, 112, 26);
      g.fillStyle = '#6f8a4a'; g.beginPath(); g.moveTo(0, 112); g.lineTo(0, 60); g.lineTo(26, 34); g.lineTo(46, 52); g.lineTo(70, 30); g.lineTo(112, 62); g.lineTo(112, 112); g.fill();
      g.fillStyle = '#d8d2c4'; g.fillRect(14, 62, 84, 40);
      g.strokeStyle = '#4d4f53'; g.lineWidth = 4; g.beginPath(); g.moveTo(14, 82); g.lineTo(98, 70); g.moveTo(40, 62); g.lineTo(52, 102); g.moveTo(72, 64); g.lineTo(82, 100); g.stroke();
      g.fillStyle = '#c8643c'; g.fillRect(22, 68, 12, 10); g.fillRect(58, 74, 11, 10); g.fillRect(84, 78, 10, 9);
      g.fillStyle = '#e9b45a'; g.fillRect(46, 56, 8, 14); g.fillStyle = '#557a45'; g.beginPath(); g.arc(50, 52, 6, Math.PI, 0); g.fill();
    },
    spark: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#152038'); bg.addColorStop(1, '#2a4a32'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#2a4a32'; g.fillRect(0, 70, 112, 42);
      g.fillStyle = '#6a7080'; g.fillRect(8, 48, 28, 28);
      g.fillStyle = '#4a4a52'; g.fillRect(12, 32, 5, 18); g.fillRect(24, 30, 5, 20);
      g.fillStyle = '#ffe080'; g.beginPath(); g.arc(22, 62, 5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#8a6a40'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(36, 58); g.quadraticCurveTo(56, 72, 76, 58); g.stroke();
      g.strokeStyle = '#ffd24a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(36, 58); g.quadraticCurveTo(56, 72, 60, 62); g.stroke();
      g.fillStyle = '#6a4a2a'; g.fillRect(54, 48, 5, 28); g.fillRect(50, 48, 13, 3);
      g.fillStyle = '#c45a3a'; g.fillRect(78, 58, 24, 18);
      g.fillStyle = '#5a2a2a'; g.beginPath(); g.moveTo(76, 58); g.lineTo(90, 46); g.lineTo(104, 58); g.fill();
      g.fillStyle = '#1a2030'; g.fillRect(84, 64, 6, 6); g.fillRect(94, 64, 6, 6);
      g.fillStyle = '#fff4a0'; g.beginPath(); g.arc(60, 62, 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffd24a';
      g.beginPath(); g.moveTo(62, 18); g.lineTo(52, 40); g.lineTo(59, 40); g.lineTo(56, 58); g.lineTo(70, 36); g.lineTo(62, 36); g.closePath(); g.fill();
    },
    salthex: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#9ad0e8'); bg.addColorStop(0.4, '#e8dcc4'); bg.addColorStop(1, '#d0c6b0'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#c8beaa';
      for (var i = 0; i < 18; i++) {
        var cx = (i * 37) % 112, cy = 40 + ((i * 53) % 80), r = 10 + (i % 5) * 2, n = 5 + (i % 3);
        g.beginPath();
        for (var k = 0; k < n; k++) {
          var a = (k / n) * Math.PI * 2;
          var x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          if (k) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.closePath(); g.fill();
        g.strokeStyle = 'rgba(120,110,90,0.35)'; g.lineWidth = 1; g.stroke();
      }
      function hex(x, y, r, fill) {
        g.beginPath();
        for (var k = 0; k < 6; k++) {
          var a = (k + 0.5) * Math.PI / 3;
          var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
          if (k) g.lineTo(px, py); else g.moveTo(px, py);
        }
        g.closePath(); g.fillStyle = fill; g.fill();
        g.strokeStyle = '#b8aa90'; g.lineWidth = 1.5; g.stroke();
      }
      hex(32, 70, 18, '#4ab8c0');
      hex(56, 70, 18, '#efe8dc');
      hex(80, 70, 18, '#efe8dc');
      g.strokeStyle = '#0e6a78'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(20, 70); g.lineTo(44, 70); g.stroke();
      g.strokeStyle = '#3a342e';
      g.beginPath(); g.moveTo(56, 58); g.lineTo(56, 82); g.stroke();
      g.beginPath(); g.moveTo(68, 70); g.lineTo(92, 70); g.stroke();
      g.fillStyle = '#2aa8b0'; g.beginPath(); g.arc(20, 70, 4, 0, Math.PI * 2); g.fill();
    },
    dunesled: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#8ec8ee'); bg.addColorStop(0.45, '#f8d8a0'); bg.addColorStop(1, '#e8c878'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#ffe08a'; g.beginPath(); g.arc(18, 22, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#e0b060';
      g.beginPath(); g.moveTo(0, 112); g.lineTo(0, 70); g.quadraticCurveTo(28, 40, 56, 58); g.quadraticCurveTo(84, 78, 112, 50); g.lineTo(112, 112); g.fill();
      g.fillStyle = '#f0d090';
      g.beginPath(); g.moveTo(0, 112); g.lineTo(0, 88); g.quadraticCurveTo(40, 60, 80, 80); g.lineTo(112, 72); g.lineTo(112, 112); g.fill();
      g.strokeStyle = '#ffe08a'; g.lineWidth = 3; g.beginPath(); g.ellipse(78, 58, 12, 10, -0.3, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#ffd060'; g.fillRect(40, 78, 16, 5); g.fillStyle = '#ffe0c0'; g.beginPath(); g.arc(48, 75, 4, 0, Math.PI * 2); g.fill();
    },
    pupfish: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#8ec8ee'); bg.addColorStop(0.45, '#e8d8b8'); bg.addColorStop(1, '#e8e0d0'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#8a6a48';
      g.beginPath(); g.moveTo(0, 48); g.lineTo(18, 28); g.lineTo(36, 44); g.lineTo(58, 22); g.lineTo(86, 40); g.lineTo(112, 26); g.lineTo(112, 58); g.lineTo(0, 58); g.fill();
      g.fillStyle = '#efe8dc'; g.fillRect(0, 54, 112, 58);
      g.fillStyle = '#3db8c4'; g.beginPath(); g.ellipse(40, 78, 28, 16, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#127a8a'; g.beginPath(); g.ellipse(78, 80, 16, 12, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#7af0e0'; g.lineWidth = 2; g.beginPath(); g.ellipse(78, 80, 18, 14, 0, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#3ad0b8'; g.beginPath(); g.ellipse(36, 76, 7, 3.5, -0.4, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#4ad0c8'; g.lineWidth = 3; g.beginPath(); g.arc(54, 70, 11, 0, Math.PI * 2); g.stroke();
    },
    darksky: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#070d24'); bg.addColorStop(0.65, '#1a2448'); bg.addColorStop(1, '#1a1610'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#fff4d0'; g.beginPath(); g.arc(86, 22, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,244,208,0.2)'; g.beginPath(); g.arc(86, 22, 18, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff';
      [[18,16],[32,12],[24,28],[48,18],[60,10],[70,30],[16,36]].forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], p[0]===32||p[0]===60?1.8:1.2, 0, Math.PI * 2); g.fill(); });
      g.fillStyle = '#14100c';
      g.beginPath(); g.moveTo(0, 112); g.lineTo(0, 78); g.lineTo(18, 58); g.lineTo(36, 74); g.lineTo(58, 50); g.lineTo(80, 72); g.lineTo(112, 60); g.lineTo(112, 112); g.fill();
      g.strokeStyle = '#f4d56a'; g.lineWidth = 3; g.beginPath(); g.arc(46, 78, 11, 0, Math.PI * 2); g.stroke();
      g.fillStyle = 'rgba(244,213,106,0.28)'; g.beginPath(); g.arc(46, 78, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(50, 62, 3, 0, Math.PI * 2); g.fill();
    },
    slidingrocks: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#c8d4e0'); bg.addColorStop(1, '#c8bfb0'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#8a7358';
      g.beginPath(); g.moveTo(0, 52); g.lineTo(18, 28); g.lineTo(36, 48); g.lineTo(58, 22); g.lineTo(86, 44); g.lineTo(112, 30); g.lineTo(112, 70); g.lineTo(0, 70); g.fill();
      g.fillStyle = '#efe8dc'; g.beginPath(); g.ellipse(56, 82, 50, 26, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#3a332c'; g.lineWidth = 2; g.beginPath(); g.moveTo(36, 90); g.lineTo(64, 70); g.stroke();
      g.fillStyle = '#3a332c'; g.beginPath(); g.moveTo(60, 62); g.lineTo(70, 58); g.lineTo(74, 70); g.lineTo(62, 72); g.closePath(); g.fill();
      g.strokeStyle = '#e8b45a'; g.lineWidth = 3; g.beginPath(); g.arc(80, 88, 10, 0, Math.PI * 2); g.stroke();
    },
    erosion: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#f0c888'); bg.addColorStop(1, '#c47a3a'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#a85a28';
      g.beginPath(); g.moveTo(0, 58); g.lineTo(20, 40); g.lineTo(40, 52); g.lineTo(70, 32); g.lineTo(112, 48); g.lineTo(112, 112); g.lineTo(0, 112); g.fill();
      g.fillStyle = '#d48848'; g.beginPath(); g.moveTo(0, 78); g.quadraticCurveTo(40, 70, 56, 88); g.quadraticCurveTo(76, 102, 112, 86); g.lineTo(112, 112); g.lineTo(0, 112); g.fill();
      g.fillStyle = '#4a8aaa'; g.beginPath(); g.moveTo(48, 70); g.quadraticCurveTo(60, 90, 64, 112); g.lineTo(52, 112); g.quadraticCurveTo(54, 90, 44, 74); g.closePath(); g.fill();
      g.fillStyle = '#7ad4ff'; g.beginPath(); g.arc(28, 24, 10, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(38, 22, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#5ec8ff'; g.beginPath(); g.ellipse(30, 38, 2, 5, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(36, 42, 2, 5, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c47a3a'; g.beginPath(); g.ellipse(78, 86, 10, 7, 0.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f0d2a8'; g.beginPath(); g.arc(82, 80, 4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3d8a46'; if (g.roundRect) { g.beginPath(); g.roundRect(18, 72, 6, 16, 2); g.fill(); } else { g.fillRect(18, 72, 6, 16); }
    },
    lavadash: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#4a1c28'); bg.addColorStop(1, '#e85a18'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#c43c14'; g.fillRect(0, 78, 112, 34);
      g.fillStyle = '#ffd166'; g.beginPath(); g.arc(20, 86, 5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ff9f4a'; g.beginPath(); g.arc(96, 90, 7, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3a241c';
      g.beginPath(); g.moveTo(8, 86); g.lineTo(22, 48); g.lineTo(36, 86); g.fill();
      g.beginPath(); g.moveTo(80, 86); g.lineTo(96, 40); g.lineTo(112, 86); g.fill();
      g.fillStyle = '#f0a030';
      if (g.roundRect) { g.beginPath(); g.roundRect(36, 58, 42, 26, 10); g.fill(); }
      else { g.fillRect(36, 58, 42, 26); }
      g.fillStyle = '#3a1c0c'; g.beginPath(); g.arc(46, 68, 4, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(58, 66, 3.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffe0c0'; g.beginPath(); g.arc(72, 70, 7, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1a120c'; g.beginPath(); g.arc(74, 68, 2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#7ad0ff'; g.beginPath(); g.arc(50, 50, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffe566'; g.beginPath(); g.arc(50, 40, 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c9a6ff'; g.beginPath(); g.arc(86, 58, 7, 0, Math.PI * 2); g.fill();
    },
    tanks: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#7ec8ff'); bg.addColorStop(1, '#3c9a5a'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#2f7a3a'; g.fillRect(0, 86, 112, 26);
      g.fillStyle = '#3a2a22'; g.fillRect(22, 64, 12, 28); g.fillRect(50, 64, 12, 28);
      g.fillStyle = '#c43c28';
      g.beginPath(); if (g.roundRect) g.roundRect(18, 48, 48, 32, 8); else { g.rect(18, 48, 48, 32); } g.fill();
      g.fillStyle = '#f0c14e';
      g.beginPath(); if (g.roundRect) g.roundRect(24, 56, 36, 16, 6); else { g.rect(24, 56, 36, 16); } g.fill();
      g.fillStyle = '#fff6e0'; g.beginPath(); g.arc(32, 62, 5, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(46, 62, 5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2a1a14'; g.beginPath(); g.arc(33, 63, 2.5, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(47, 63, 2.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c43c28'; g.beginPath(); g.arc(42, 50, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f0c14e'; g.fillRect(48, 47, 22, 7);
      g.fillStyle = '#ffe566'; g.beginPath(); g.arc(84, 40, 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#7dff9a'; g.beginPath(); g.arc(92, 58, 4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ff9ad4'; g.beginPath(); g.arc(76, 70, 3.5, 0, Math.PI * 2); g.fill();
    },
    restaurant: function (g) {
      var bg = g.createLinearGradient(0, 0, 0, 112); bg.addColorStop(0, '#f7d9b0'); bg.addColorStop(1, '#e07a3d'); g.fillStyle = bg; g.fillRect(0, 0, 112, 112);
      g.fillStyle = '#c44536'; g.fillRect(0, 0, 112, 28);
      g.fillStyle = '#7a3e22'; g.fillRect(16, 58, 36, 22); g.fillStyle = '#e8c9a0'; g.fillRect(20, 62, 28, 14);
      g.fillStyle = '#c44536'; g.fillRect(70, 48, 32, 36); g.fillStyle = '#6d6f76'; g.fillRect(74, 62, 24, 18);
      g.fillStyle = '#3d6adf'; g.beginPath(); g.ellipse(56, 78, 12, 10, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff6e8'; g.fillRect(48, 76, 16, 14);
      g.fillStyle = '#f6d0b0'; g.beginPath(); g.arc(56, 62, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3a2a1a'; g.beginPath(); g.arc(56, 58, 10, Math.PI, 0); g.fill();
      g.fillStyle = '#ffe566'; g.beginPath(); g.arc(88, 36, 7, 0, Math.PI * 2); g.fill();
    },
  };
  window.GN_ART = ART;
})();
