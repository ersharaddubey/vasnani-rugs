import { useState } from "react";
import { cm, priceFor } from "../data/sizes";
import { Plan, ROOMS } from "./RoomPlan";
import Room3D from "./Room3D";

// Free Unsplash License photos. A room without an entry shows only the size layout.
const ROOM_PHOTOS = {
  living: ["1692735067981-3b06067932b8", "a-living-room-with-a-couch-and-a-rug-L0mM_jE76k0"],
  bedroom: ["1681237694799-044a77cb7251", "a-bedroom-with-a-black-and-white-striped-rug-se_OG2veChg"],
  dining: ["1773754624815-17c169b8bb6b", "a-formal-dining-room-with-a-wooden-table-and-chairs-nl_jlechVJA"],
  hall: ["1757416654883-c73c67b3382b", "a-cozy-living-room-with-a-brown-sectional-sofa-FI4ZN6aaWQ0"],
  entry: ["1721739514603-5adbdb29b762", "a-hallway-with-a-black-door-and-a-black-rug-x7a8b2KWBIw"],
  study: ["1649760052916-2286857f82d3", "a-computer-desk-sitting-on-top-of-a-shaggy-rug-XiyRsNHw16s"],
};

const START = { "Living Room": "living", "Dining Room": "dining", Bedroom: "bedroom", Hallway: "entry", "Kids Room": "study" };

export default function RoomPreview({ product, onPickSize }) {
  const [roomId, setRoomId] = useState(START[product.category] || "living");
  const [index, setIndex] = useState(0);
  const [view, setView] = useState("room");
  const photo = ROOM_PHOTOS[roomId];
  const room = ROOMS.find((r) => r.id === roomId);
  const [title, size, furniture, offset] = room.items[index] || room.items[0];
  // Area rugs lie with the long side across; a bedside runner lies along the bed.
  const [short, long] = cm(size).replace(" cm", "").split(" × ").map(Number);
  const [width, depth] = offset ? [short, long] : [long, short];
  return (
    <>
      <h2>See this rug in your room</h2>
      <div className="pp-tabs">{ROOMS.map((r) => <button type="button" key={r.id} aria-pressed={roomId === r.id} onClick={() => { setRoomId(r.id); setIndex(0); }}>{r.name}</button>)}</div>
      <p>{room.tip}</p>
      <div className="pp-preview">
        <div className="pp-stage">
          <div className="pp-tabs">{[["room", "Room view"], ["top", "Top view"], ...(photo ? [["idea", "Inspiration photo"]] : [])].map(([id, name]) => <button type="button" key={id} aria-pressed={view === id} onClick={() => setView(id)}>{name}</button>)}</div>
          {view === "top" && <Plan title={title} size={size} furniture={furniture} offset={offset} photo={product.image} fill />}
          {view === "idea" && photo && <figure>
            <img src={`https://images.unsplash.com/photo-${photo[0]}?auto=format&fit=crop&w=1600&q=70`} alt={`${room.name} with a rug`} />
            <figcaption>Example room, not this rug. <a href={`https://unsplash.com/photos/${photo[1]}`} target="_blank" rel="noreferrer">Photo on Unsplash</a></figcaption>
          </figure>}
          {(view === "room" || (view === "idea" && !photo)) && <Room3D room={room.id} index={index} rugWidth={width} rugDepth={depth} photo={product.image} label={`${product.name} in a ${room.name.toLowerCase()}, ${title}`} />}
        </div>
        <aside>
          <div className="pp-options">{room.items.map(([name, ft], i) => <button type="button" key={name} aria-pressed={i === index} onClick={() => { setIndex(i); if (view === "idea") setView("room"); }}><b>{name}</b><span>{ft} ft · {cm(ft)}</span></button>)}</div>
          <figure><a href={product.image} target="_blank" rel="noreferrer"><img src={product.image} alt={product.name} /></a><figcaption>Actual photo: {product.name}</figcaption></figure>
          {priceFor(product, size) && <button type="button" className="pp-add" onClick={() => onPickSize(size)}>Choose {size} ft</button>}
        </aside>
      </div>
      <p className="pp-note">Room and top views are to-scale illustrations with this rug’s photo placed in them; colours can differ on a real floor. <a href="/size-guide">Full size guide</a></p>
    </>
  );
}
