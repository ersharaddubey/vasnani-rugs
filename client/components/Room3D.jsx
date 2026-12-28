import { useEffect, useRef, useState } from "react";
import "./room3d.css";

// A small CSS 3D scene. 1 unit = 1 cm, so the rug and furniture keep their real proportions.
// box(x, z, width, depth, height, colour, lift): x/z = centre on the floor, lift = gap under the box.
const box = (x, z, w, d, h, c, y = 0) => ({ x, z, w, d, h, c, y });
const FAB = "#8a9a7b", WOOD = "#b48a60", LIGHT = "#efe7da", WHITE = "#fbf8f3", DARK = "#5b5048";

const sofa = (z, w) => [box(0, z, w, 85, 42, FAB), box(0, z - 32, w, 20, 45, FAB, 42), box(-w / 2 + 10, z + 8, 20, 68, 22, FAB, 42),
  box(w / 2 - 10, z + 8, 20, 68, 22, FAB, 42), box(-w / 4, z - 14, 45, 14, 34, LIGHT, 42), box(w / 4, z - 14, 45, 14, 34, LIGHT, 42)];
const table = (x, z, w, d, h, c = WOOD) => [box(x, z, w, d, 6, c, h - 6),
  ...[-1, 1].flatMap((i) => [-1, 1].map((j) => box(x + i * (w / 2 - 8), z + j * (d / 2 - 8), 6, 6, h - 6, DARK)))];
const chair = (x, z, back) => [...table(x, z, 44, 44, 46, FAB), box(x, z + back * 20, 44, 5, 42, FAB, 46)];
const bed = (w, z) => [box(0, z, w, 200, 28, WOOD), box(0, z + 2, w - 6, 194, 24, WHITE, 28), box(0, z - 104, w + 8, 10, 105, WOOD),
  box(-w / 4, z - 72, w / 2 - 18, 36, 12, LIGHT, 52), box(w / 4, z - 72, w / 2 - 18, 36, 12, LIGHT, 52), box(0, z + 58, w - 4, 62, 4, FAB, 52)];
const stand = (x, z) => [box(x, z, 44, 40, 50, WOOD), box(x, z, 8, 8, 22, DARK, 50), box(x, z, 26, 26, 22, LIGHT, 72)];
const vase = (x, z, y) => [box(x, z, 14, 14, 22, WHITE, y), box(x, z, 24, 24, 16, FAB, y + 22)];

// Returns the furniture for a room. rw/rh = rug width and depth in cm.
function furnish(room, index, rw, rh) {
  const back = -rh / 2;
  if (room === "living") {
    const w = [170, 210, 240][index];
    const set = [...sofa(back - 8, w), ...table(index === 2 ? -35 : 0, 10, 100, 58, 42), ...vase(index === 2 ? -55 : -20, 10, 42)];
    return index === 2 ? [...set, box(80, back + 75, 80, 90, 42, FAB)] : set;
  }
  if (room === "bedroom") {
    if (index === 2) return [...bed(152, 0).map((b) => ({ ...b, x: b.x - rw / 2 - 90 })), ...stand(-rw / 2 - 2, -rh / 2 - 30)];
    const w = index ? 183 : 152, z = back + 55;
    return [...bed(w, z), ...stand(-w / 2 - 32, z - 78), ...stand(w / 2 + 32, z - 78)];
  }
  if (room === "dining") {
    const [w, d, n] = [[100, 100, 1], [180, 90, 2], [240, 100, 3]][index];
    const chairs = Array.from({ length: n }, (_, i) => -w / 2 + (w / n) * (i + 0.5)).flatMap((x) => [...chair(x, -d / 2 - 12, -1), ...chair(x, d / 2 + 12, 1)]);
    return [...chairs, ...table(0, 0, w, d, 75), ...vase(0, 0, 75)];
  }
  if (room === "hall") return [...sofa(back - 8, 230), box(-rw / 2 - 15, -20, 80, 80, 42, FAB), box(-rw / 2 - 48, -20, 14, 80, 40, FAB, 42),
    box(rw / 2 + 15, -20, 80, 80, 42, FAB), box(rw / 2 + 48, -20, 14, 80, 40, FAB, 42), ...table(0, 15, 130, 70, 40), ...vase(-30, 15, 40)];
  if (room === "kitchen") {
    const z = back - 50, w = rw + 70;
    return [box(0, z, w, 58, 82, LIGHT), box(0, z, w + 4, 62, 5, DARK, 82), box(0, z, 55, 36, 3, "#b9c2c7", 87), box(0, z - 18, 5, 5, 26, DARK, 87), ...vase(w / 2 - 20, z, 87)];
  }
  if (room === "entry") return index === 0 ? [box(0, back - 28, 100, 6, 100, WOOD), box(0, back - 28, 100, 6, 100, WOOD, 100), box(32, back - 23, 8, 6, 8, DARK, 100), ...vase(-85, back, 0)]
    : [...table(0, back - 30, 110, 34, 78), ...vase(-30, back - 30, 78), box(30, back - 30, 30, 22, 6, LIGHT, 78)];
  if (index === 0) return [...table(0, -20, 130, 60, 75), ...chair(0, 35, 1), box(0, -28, 45, 4, 30, DARK, 75), ...vase(48, -25, 75)];
  return [box(-rw / 2 + 5, back + 70, 92, 190, 30, WOOD), box(-rw / 2 + 5, back + 70, 86, 184, 20, FAB, 30), box(-rw / 2 + 5, back, 60, 32, 10, WHITE, 50),
    box(rw / 2 - 35, -20, 34, 34, 30, "#c9785d"), box(rw / 2 - 40, 40, 22, 22, 22, "#7f9bb5")];
}

const face = (key, w, h, transform, color, shade) => <i key={key} style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform, backgroundColor: color, filter: `brightness(${shade})` }} />;
const cuboid = ({ x, z, w, d, h, c, y }, i) => [
  face(`${i}t`, w, d, `translate3d(${x}px,${-y - h}px,${z}px) rotateX(90deg)`, c, 1.08),
  face(`${i}f`, w, h, `translate3d(${x}px,${-y - h / 2}px,${z + d / 2}px)`, c, 0.92),
  face(`${i}b`, w, h, `translate3d(${x}px,${-y - h / 2}px,${z - d / 2}px)`, c, 0.7),
  face(`${i}l`, d, h, `translate3d(${x - w / 2}px,${-y - h / 2}px,${z}px) rotateY(90deg)`, c, 0.8),
  face(`${i}r`, d, h, `translate3d(${x + w / 2}px,${-y - h / 2}px,${z}px) rotateY(90deg)`, c, 0.8),
];

export default function Room3D({ room, index, rugWidth: rw, rugDepth: rh, photo, label }) {
  const stage = useRef(null);
  const [scale, setScale] = useState(1);
  const [turn, setTurn] = useState(-14);
  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 900));
    watch.observe(stage.current);
    return () => watch.disconnect();
  }, []);

  const parts = furnish(room, index, rw, rh);
  const left = Math.min(-rw / 2, ...parts.map((p) => p.x - p.w / 2)), right = Math.max(rw / 2, ...parts.map((p) => p.x + p.w / 2));
  const far = Math.min(-rh / 2, ...parts.map((p) => p.z - p.d / 2)), near = Math.max(rh / 2, ...parts.map((p) => p.z + p.d / 2));
  const zoom = Math.min(2.6, 640 / (right - left), 600 / (near - far));
  // The product photo is portrait, so turn it when the rug lies landscape.
  const flip = rw > rh;

  return (
    <div className="r3d">
      <div ref={stage} className="r3d-stage" role="img" aria-label={label}>
        <div className="r3d-camera" style={{ transform: `scale(${scale})` }}>
          <div className="r3d-world" style={{ transform: `rotateX(-32deg) rotateY(${turn}deg) scale3d(${zoom},${zoom},${zoom}) translate3d(${-(left + right) / 2}px,0,${-(far + near) / 2}px)` }}>
            <i className="r3d-floor" style={{ transform: `translate3d(0,1px,${far - 12 + 1100}px) rotateX(90deg)` }} />
            <i className="r3d-wall" style={{ transform: `translate3d(0,-150px,${far - 12}px)` }} />
            <i className="r3d-rug" style={{ width: rw, height: rh, marginLeft: -rw / 2, marginTop: -rh / 2, transform: "translate3d(0,-1px,0) rotateX(90deg)" }}>
              <img src={photo} alt="" style={{ width: flip ? rh : rw, height: flip ? rw : rh, transform: `translate(-50%,-50%) rotate(${flip ? 90 : 0}deg)` }} />
            </i>
            {parts.flatMap(cuboid)}
          </div>
        </div>
      </div>
      <label className="r3d-turn">Turn the room<input type="range" min="-45" max="45" value={turn} onChange={(e) => setTurn(Number(e.target.value))} /></label>
    </div>
  );
}
