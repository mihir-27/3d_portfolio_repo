
require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');

const app=express();
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>res.json({ok:true}));

const start=async()=>{
    await mongoose.connect(process.env.MONGODB_URI,{dbName:'portfolio'});
    app.listen(process.env.PORT||5000,()=>console.log('backend running'));
};
start();
