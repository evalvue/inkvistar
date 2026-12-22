import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'
import multer from 'multer'
import { randomUUID } from 'crypto'

const app=express()
app.use(helmet({crossOriginResourcePolicy:false}))
app.use(cors({origin:process.env.CLIENT_ORIGIN||true,credentials:true}))
app.use(express.json({limit:'2mb'}))
app.use('/api',rateLimit({windowMs:15*60*1000,max:200}))
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:10*1024*1024},fileFilter(_req,file,next){next(null,/^image\/(png|jpeg|svg\+xml)$|^application\/pdf$/.test(file.mimetype))}})

const enquirySchema=new mongoose.Schema({enquiryId:{type:String,required:true,unique:true,index:true},customerName:String,company:String,email:String,whatsapp:String,category:String,quantity:Number,sizes:String,colours:String,requirements:String,country:String,deliveryDate:Date,instructions:String,status:{type:String,default:'New',enum:['New','Reviewing','Quotation Sent','Approved','In Production','Dispatched','Completed','Cancelled']},createdAt:{type:String,default:()=>new Date().toISOString()}},{strict:true})
const contactSchema=new mongoose.Schema({name:String,email:String,phone:String,subject:String,message:String,createdAt:{type:String,default:()=>new Date().toISOString()}},{strict:true})
const Enquiry=mongoose.models.Enquiry||mongoose.model('Enquiry',enquirySchema)
const Contact=mongoose.models.Contact||mongoose.model('Contact',contactSchema)
let persistenceReady=false

app.get('/api/health',(_req,res)=>res.json({ok:true}))
app.post('/api/enquiries',upload.single('artwork'),async(req,res)=>{
 try{const body=req.body||{};const id='AVL-'+randomUUID().slice(0,8).toUpperCase();if(persistenceReady){const record=await Enquiry.create({...body,quantity:Number(body.quantity||0),enquiryId:id});return res.status(201).json({ok:true,enquiryId:record.enquiryId})}res.status(201).json({ok:true,enquiryId:id,persisted:false})}catch(error){res.status(500).json({ok:false,error:'Unable to save enquiry'})}
})
app.post('/api/contact',async(req,res)=>{try{if(persistenceReady)await Contact.create(req.body);res.status(201).json({ok:true,persisted:persistenceReady})}catch{res.status(500).json({ok:false,error:'Unable to save message'})}})

const port=Number(process.env.PORT||5000)
async function start(){try{if(process.env.MONGODB_URI){await mongoose.connect(process.env.MONGODB_URI);persistenceReady=true}else{console.warn('MONGODB_URI is not set; API persistence is disabled.')}app.listen(port,()=>console.log(`INKVISTAR API listening on http://localhost:${port}`))}catch(error){console.error(error);process.exit(1)}}start()
