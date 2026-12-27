/* The 64-unit dark gate and star gate share a single mirrored wall. */
(() => {
  "use strict";

  const gate = document.getElementById("gate");
  const wall = document.getElementById("west");
  const key = document.getElementById("key");
  const mix = (a, b, t) => a + (b - a) * t;
  const ramp = (start, end, time) => {
    const p = Math.max(0, Math.min(1, (time - start) / (end - start)));
    return p * p * (3 - 2 * p);
  };

  // Control points for the two arcs cut into each tower.
  const radius = Math.sqrt(180);
  const h = 4 / 3 * radius * Math.tan(Math.atan2(12, 6) / 4);
  const dx = h * 12 / radius;
  const dy = h * 6 / radius;

  function draw(t) {
    const press = ramp(0, .15, t) * (1 - ramp(.23, .56, t));
    const turn = ramp(.13, .79, t);
    const open = ramp(.23, .88, t);
    const pull = ramp(.12, .37, t) * (1 - ramp(.37, .67, t));
    const release = ramp(.51, .78, t) * (1 - ramp(.78, 1, t));
    const m = (a, b) => mix(a, b, open);
    const x = m(29.5, 26);
    const y = m(33.5, 32);
    const edge = m(22.5, 32 - radius) + 3 * pull;
    const waist = m(19, 32 - radius) + 3 * pull - 1.2 * release;
    wall.setAttribute("transform", `translate(${-1.15 * release} 0)`);
    wall.setAttribute("d", `
      M9 ${m(11,12)} H${m(16,15)} V17 H${m(22,20)} V${m(11,12)} H${x} V${m(23,20)}
      C${m(26,26-dx)} ${m(26.5,20+dy)} ${edge} ${y-m(3.5,h)} ${waist} ${y}
      C${edge} ${y+m(3.5,h)} ${m(26,26-dx)} ${m(40.5,44-dy)} ${x} 44
      V${m(53,52)} H${m(8,9)} V48 L${m(11,12.5)} 44 V${m(29,28)} L9 ${m(26,24.5)} Z`);

    const star = ramp(.42, .88, t);
    const r = mix(6.8, 9.5, star) - 1.7 * press - 2.9 * pull + 1.4 * release;
    const a = r * mix(1/3, 1.4/9.5, star);
    const b = r * mix(2/3, 4.5/9.5, star);
    key.setAttribute("transform", `translate(32 ${y + .92 * press}) rotate(${90 * turn - 6 * press})`);
    key.setAttribute("d", `
      M0 ${-r} C${a} ${-b} ${b} ${-a} ${r} 0 C${b} ${a} ${a} ${b} 0 ${r}
      C${-a} ${b} ${-b} ${a} ${-r} 0 C${-b} ${-a} ${-a} ${-b} 0 ${-r} Z`);
  }

  let open = false;
  let position = 0;
  let frame;
  function update() {
    cancelAnimationFrame(frame);
    const target = Number(open);
    if (document.body.classList.contains("motion-paused")) {
      position = target;
      draw(position);
      return;
    }
    const from = position;
    const start = performance.now();
    const duration = (open ? 690 : 460) * Math.abs(target - from);
    if (!duration) return;
    function render(now) {
      const progress = Math.max(0, Math.min(1, (now - start) / duration));
      position = mix(from, target, progress);
      draw(position);
      if (progress < 1) frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
  }
  gate.addEventListener("click", () => {
    open = !open;
    gate.classList.remove("untried");
    gate.setAttribute("aria-label", open ? "Close the gate" : "Open the gate");
    update();
  });
  document.addEventListener("motionchange", update);
  gate.disabled = false;
  gate.classList.add("untried");
})();
