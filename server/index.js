import express from 'express';
import mongoose from 'mongoose';

const Product = mongoose.model('Product', new mongoose.Schema({name:String,room:String,weave:String,color:String,material:String,price:Number,best:Boolean,colors:[String],image:String}));
const Enquiry = mongoose.model('Enquiry', new mongoose.Schema({name:{type:String,required:true,maxlength:100},contact:{type:String,required:true,maxlength:100},message:{type:String,maxlength:1000}},{timestamps:true}));

const seed = [
 ['Neel Bagh','Living room','Hand knotted','Blue','Wool',48000,true,'#1f2a5a','#a3322c','#e9dfc8'],
 ['Laal Qila','Dining room','Hand knotted','Red','Wool and silk',56000,true,'#7d241f','#d99a1e','#2b2b45'],
 ['Haldi','Bedroom','Hand tufted','Yellow','Wool',18500,false,'#b87d0e','#f3e2b3','#8a3b25'],
 ['Sagar','Living room','Hand loom','Blue','Viscose',22000,true,'#14606b','#cfe3df','#1f2a5a'],
 ['Gulabi Nagar','Bedroom','Flat weave','Pink','Cotton',9800,false,'#b4486a','#f4d7d5','#7d241f'],
 ['Aravalli','Dining room','Flat weave','Green','Jute',12500,true,'#4d5d3a','#d8cfae','#8b6b45'],
 ['Titli','Kids room','Hand tufted','Blue','Wool',14500,false,'#2f7f8f','#f2c14e','#e8765c'],
 ['Chandni','Living room','Hand knotted','Grey','Silk',64000,true,'#8d8a86','#f4f1ea','#3d3b45'],
 ['Jharokha','Hallway','Hand knotted','Pink','Wool',32000,false,'#5a2a4f','#e0b04a','#f1e6d2'],
 ['Registan','Living room','Hand tufted','Brown','Wool',26000,false,'#a8622d','#ead7b0','#6e3b1f'],
 ['Baarish','Bedroom','Hand loom','Grey','Viscose',19800,false,'#4a5a72','#cdd5de','#2b3447'],
 ['Phulkari','Hallway','Flat weave','Red','Cotton',8600,false,'#c2452d','#f0b429','#2e6b4f']
].map(([name,room,weave,color,material,price,best,...colors])=>({name,room,weave,color,material,price,best,colors}));

const app = express();
app.use(express.json({limit:'10kb'}));
app.get('/api/products', async (req,res,next)=>{ try { res.json(await Product.find().lean()); } catch(e){ next(e); } });
app.post('/api/enquiries', async (req,res)=>{
  try { const {name,contact,message} = req.body; await Enquiry.create({name,contact,message}); res.status(201).json({ok:true}); }
  catch { res.status(400).json({ok:false}); }
});
app.use(express.static(new URL('../client/dist',import.meta.url).pathname));

await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/gaanth');
for (const p of seed) await Product.updateOne({name:p.name},{$setOnInsert:p},{upsert:true});
app.listen(process.env.PORT || 5000, ()=>console.log('API ready on 5000'));
