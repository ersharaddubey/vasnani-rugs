import {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const slides=[['Rugs tied one knot at a time','Explore hand knotted rugs','#1f2a5a'],['Colour for every room','Shop by colour, room and weave','#7d241f'],['Your size, your colours','Ask for a custom rug','#14606b']];
const info={
 collections:['Collections',[['Heritage','Indigo and madder with strong borders: Neel Bagh, Laal Qila, Titli.'],['Desert earth','Sand, rust and olive: Registan, Aravalli, Haldi.'],['Monsoon','Cool blues and greys: Sagar, Baarish, Chandni.'],['Festive','Bright colour: Gulabi Nagar, Jharokha, Phulkari.']]],
 wallart:['Wall art',[['Woven tapestries','A rug style piece for the wall that also softens echo.'],['Hanging safely','Stitch a cloth sleeve on the back, pass a rod through it and support both ends.']]],
 projects:['Projects',[['Homes','Start with the largest room, then repeat one colour elsewhere.'],['Hotels','Dense, low pile rugs handle luggage and footfall.'],['Offices','Flat weaves let chairs move easily.'],['Shops and restaurants','Patterned mid tones hide marks.']]],
 journal:['Journal',[['Which rug under a dining table?','Add about 2 ft to each side of the table so chairs stay on the rug.'],['Wool or silk?','Wool is hard wearing. Silk has a fine shine and suits low traffic rooms.'],['How to choose a colour','Repeat one colour that is already in the room.']]],
 sizes:['Size guide',[['2×3 ft','Doorway or bedside.'],['5×8 ft','Compact living room.'],['8×10 ft','Large living room or six seat dining table.'],['9×12 ft','Spacious rooms with all furniture on the rug.']]],
 shipping:['Shipping and returns (sample)',[['Delivery','Ready rugs are dispatched in 5 to 7 working days.'],['Returns','Unused ready rugs within 7 days. Custom rugs cannot be returned.'],['Damage','Send photos within 48 hours.']]],
 visit:['Visit us',[['Showroom','Add your address here.'],['Opening hours','Add your timings here.']]],
 about:['About us',[['Our name','Gaanth means knot.'],['Your story','Add your founding year, weaving locations and team.']]],
 privacy:['Privacy (sample)',[['Enquiries','Name, contact and message are stored in our database to reply to you.'],['Before launch','Replace this with your real privacy policy.']]],
 craft:['Our weaves',[['Hand knotted','Each knot is tied by hand on the warp. Slowest to make and longest lasting.'],['Hand tufted','Yarn is punched into a backing with a hand tool. Soft underfoot.'],['Hand loom','Woven on a loom for an even surface.'],['Flat weave','No pile, light and reversible.']]],
 care:['Rug care',[['Weekly','Vacuum without a rotating brush.'],['Spills','Blot with a dry cloth. Do not rub.'],['Every six months','Turn the rug so wear is even.']]],
 faq:['Questions',[['Which size for a living room?','Keep at least the front legs of each seat on the rug.'],['Do wool rugs shed?','Some loose fibre is normal in the first months.'],['Do I need a rug pad?','Yes on smooth floors.']]]
};
const rs=n=>'₹'+n.toLocaleString('en-IN');

function Slider(){
  const [i,setI]=useState(0),[paused,setPaused]=useState(false);
  useEffect(()=>{ if(paused)return; const t=setTimeout(()=>setI((i+1)%slides.length),4500); return ()=>clearTimeout(t); },[i,paused]);
  return <section className="slider" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
    <div className="track" style={{transform:`translateX(-${i*100}%)`}}>
      {slides.map(([t,s,c],k)=><div className="slide" key={t} style={{background:c}} inert={k===i?undefined:''}><h1>{t}</h1><p>{s}</p><a className="btn" href={k===2?'#contact':'#shop'}>{k===2?'Enquire':'Shop now'}</a></div>)}
    </div>
    <div className="dots">{slides.map((s,k)=><button key={k} aria-label={'Slide '+(k+1)} className={k===i?'on':''} onClick={()=>setI(k)}/>)}<button className="pause" onClick={()=>setPaused(!paused)}>{paused?'Play':'Pause'}</button></div>
  </section>;
}
const Card=({p,liked,like,add})=><article className="card">
  {p.image?<img src={p.image} alt={p.name}/>:<div className="rug" style={{'--a':p.colors[0],'--b':p.colors[1],'--c':p.colors[2]}}/>}
  <h3><a href={'#p-'+p._id}>{p.name}</a></h3><p>{p.weave}, {p.material}<br/>{rs(p.price)}</p>
  <button onClick={()=>add(p._id)}>Add to bag</button> <button onClick={()=>like(p._id)}>{liked.includes(p._id)?'♥ Saved':'♡ Save'}</button></article>;

function Shop({items,...w}){
  const [f,setF]=useState({}),[q,setQ]=useState('');
  const shown=items.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())&&Object.entries(f).every(([k,v])=>!v||p[k]===v));
  return <><h2>All rugs</h2><div className="filters"><input placeholder="Search rugs" value={q} onChange={e=>setQ(e.target.value)}/>
    {['room','color','weave','material'].map(k=><select key={k} aria-label={k} onChange={e=>setF({...f,[k]:e.target.value})}><option value="">All {k}s</option>{[...new Set(items.map(p=>p[k]))].map(v=><option key={v}>{v}</option>)}</select>)}</div>
    <div className="grid">{shown.map(p=><Card key={p._id} p={p} {...w}/>)}</div>{!shown.length&&<p>No rugs match these filters.</p>}</>;
}
function Contact(){
  const [status,setStatus]=useState('');
  async function send(e){
    e.preventDefault(); const form=e.target; setStatus('Sending…');
    try{ const r=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
      if(!r.ok) throw 0; form.reset(); setStatus('Thank you. Your enquiry is saved.');
    }catch{ setStatus('Could not send. Please try again.'); }
  }
  return <><h2>Enquiry and custom rugs</h2><form onSubmit={send}><input name="name" placeholder="Your name" required/><input name="contact" placeholder="Phone or email" required/><textarea name="message" rows="4" placeholder="Size, colours, room"/><button className="btn">Send</button><p role="status">{status}</p></form></>;
}
function App(){
  const [page,setPage]=useState(location.hash.slice(1)),[items,setItems]=useState([]),[msg,setMsg]=useState('Loading rugs…'),[liked,setLiked]=useState([]),[bag,setBag]=useState([]);
  useEffect(()=>{ const f=()=>{setPage(location.hash.slice(1));scrollTo(0,0)}; addEventListener('hashchange',f); return ()=>removeEventListener('hashchange',f); },[]);
  useEffect(()=>{ fetch('/api/products').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{setItems(d);setMsg('')}).catch(()=>setMsg('Could not load rugs. Check that the server is running.')); },[]);
  const like=id=>setLiked(l=>l.includes(id)?l.filter(x=>x!==id):[...l,id]);
  const add=id=>setBag(b=>[...b,id]), w={liked,like,add}, row=a=><div className="row">{a.map(p=><Card key={p._id} p={p} {...w}/>)}</div>;
  let body;
  if(page==='shop') body=<Shop items={items} {...w}/>;
  else if(['contact','custom','trade'].includes(page)) body=<Contact key={page}/>;
  else if(page.startsWith('p-')){ const p=items.find(x=>'p-'+x._id===page);
    body=p?<><h2>{p.name}</h2><p>Room: {p.room}. Colour: {p.color}. Size: 5×8 ft.</p><div style={{maxWidth:300}}><Card p={p} {...w}/></div></>:<p>Rug not found.</p>; }
  else if(page==='bag'){ const list=bag.map(id=>items.find(p=>p._id===id)).filter(Boolean);
    body=<><h2>Your bag</h2>{list.map((p,k)=><p key={k}>{p.name}, {rs(p.price)} <button onClick={()=>setBag(bag.filter((_,j)=>j!==k))}>Remove</button></p>)}<p>{list.length?'Total '+rs(list.reduce((s,p)=>s+p.price,0))+'. Checkout is not connected yet.':'Your bag is empty.'}</p></>; }
  else if(page==='saved') body=<><h2>Saved rugs</h2>{liked.length?row(items.filter(p=>liked.includes(p._id))):<p>Nothing saved yet.</p>}</>;
  else if(info[page]) body=<><h2>{info[page][0]}</h2>{info[page][1].map(([h,t])=><details key={h}><summary>{h}</summary><p>{t}</p></details>)}</>;
  else body=<><Slider/><h2>Bestsellers</h2>{row(items.filter(p=>p.best))}<h2>New in</h2>{row(items.slice(-4))}<h2>Shop your way</h2><p><a className="btn" href="#shop">By room, colour, weave or material</a></p></>;
  return <><nav><b>Gaanth Rugs</b>{['home','shop','collections','wallart','projects','journal','craft','custom','about','contact'].map(p=><a key={p} href={'#'+p}>{p}</a>)}<a href="#saved">saved ({liked.length})</a><a href="#bag">bag ({bag.length})</a></nav><main>{msg&&<p>{msg}</p>}{body}</main><footer><p>{['sizes','care','faq','shipping','visit','trade','privacy'].map(p=><a key={p} href={'#'+p} style={{margin:8}}>{p}</a>)}</p>Sample products, prices and policies.</footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
