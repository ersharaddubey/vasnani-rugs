import { useState } from "react";
import { cm, priceFor } from "../data/sizes";
import { Plan, ROOMS } from "./RoomPlan";

const START = { "Living Room": "living", "Dining Room": "dining", Bedroom: "bedroom", Hallway: "entry", "Kids Room": "study" };

export default function RoomPreview({ product, onPickSize }) {
  const [roomId, setRoomId] = useState(START[product.category] || "living");
  const [index, setIndex] = useState(0);
  const room = ROOMS.find((r) => r.id === roomId);
  const [title, size, furniture, offset] = room.items[index] || room.items[0];
  return (
    <>
      <h2>See this rug in your room</h2>
      <div className="pp-tabs">{ROOMS.map((r) => <button type="button" key={r.id} aria-pressed={roomId === r.id} onClick={() => { setRoomId(r.id); setIndex(0); }}>{r.name}</button>)}</div>
      <p>{room.tip}</p>
      <div className="pp-preview">
        <div className="pp-stage"><Plan title={title} size={size} furniture={furniture} offset={offset} photo={product.image} fill /></div>
        <aside>
          <div className="pp-options">{room.items.map(([name, ft], i) => <button type="button" key={name} aria-pressed={i === index} onClick={() => setIndex(i)}><b>{name}</b><span>{ft} ft · {cm(ft)}</span></button>)}</div>
          <figure><a href={product.image} target="_blank" rel="noreferrer"><img src={product.image} alt={product.name} /></a><figcaption>Actual photo: {product.name}</figcaption></figure>
          {priceFor(product, size) && <button type="button" className="pp-add" onClick={() => onPickSize(size)}>Choose {size} ft</button>}
        </aside>
      </div>
      <p className="pp-note">Layout is drawn to scale with this rug’s photo placed in it; it is not a photograph of a real room. <a href="/size-guide">Full size guide</a></p>
    </>
  );
}
