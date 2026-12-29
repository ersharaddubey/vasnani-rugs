import { lazy, Suspense, useState } from "react";
import { cm, priceFor, sizeLabel } from "../data/sizes";
import { ROOMS } from "./RoomPlan";

// three.js is large, so it is downloaded only when a product page is opened.
const Room3D = lazy(() => import("./Room3D"));
const START = { "Living Room": "living", "Dining Room": "dining", Bedroom: "bedroom", Hallway: "entry", "Kids Room": "study" };

export default function RoomPreview({ product, onPickSize }) {
  const [roomId, setRoomId] = useState(START[product.category] || "living");
  const [index, setIndex] = useState(0);
  const room = ROOMS.find((r) => r.id === roomId);
  const [title, size, , offset] = room.items[index] || room.items[0];
  // Area rugs lie with the long side across; a bedside runner lies along the bed.
  const [short, long] = cm(size).replace(" cm", "").split(" × ").map(Number);
  const [width, depth] = offset ? [short, long] : [long, short];
  return (
    <>
      <h2>See this rug in your room</h2>
      <div className="pp-tabs">{ROOMS.map((r) => <button type="button" key={r.id} aria-pressed={roomId === r.id} onClick={() => { setRoomId(r.id); setIndex(0); }}>{r.name}</button>)}</div>
      <p>{room.tip}</p>
      <Suspense fallback={<div className="pp-loading">Loading 3D view…</div>}>
        <Room3D room={room.id} index={index} rugWidth={width} rugDepth={depth} photo={product.image} label={`${product.name} in a ${room.name.toLowerCase()}, ${title}`} />
      </Suspense>
      <div className="pp-options">{room.items.map(([name, ft], i) => <button type="button" key={name} aria-pressed={i === index} onClick={() => setIndex(i)}><b>{name}</b><span>{sizeLabel(ft)}</span></button>)}</div>
      {priceFor(product, size) && <button type="button" className="pp-add" onClick={() => onPickSize(size)}>Choose {sizeLabel(size)}</button>}
      <p className="pp-note">A to-scale 3D illustration with this rug’s photo on the floor; colours can differ in a real room. <a href="/size-guide">Full size guide</a></p>
    </>
  );
}
