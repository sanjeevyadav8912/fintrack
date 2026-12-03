import SavingsGoal from "../models/SavingsGoal.js";
export async function list(req,res,next){try{res.json(await SavingsGoal.find({userId:req.user._id}).sort({createdAt:-1}))}catch(e){next(e)}}
export async function create(req,res,next){try{
 const {title,targetAmount,savedAmount=0,targetDate}=req.body;
 if(!title?.trim() || !(Number(targetAmount)>0) || Number(savedAmount)<0 || Number(savedAmount)>Number(targetAmount)) return res.status(400).json({message:"Enter a title, positive target and valid saved amount"});
 const goal=await SavingsGoal.create({userId:req.user._id,title,targetAmount:Number(targetAmount),savedAmount:Number(savedAmount),targetDate:targetDate||undefined});res.status(201).json(goal);
}catch(e){next(e)}}
export async function update(req,res,next){try{
 const data={...req.body}; for(const k of ["targetAmount","savedAmount"]) if(data[k]!==undefined)data[k]=Number(data[k]);
 const goal=await SavingsGoal.findOneAndUpdate({_id:req.params.id,userId:req.user._id},data,{new:true,runValidators:true});if(!goal)return res.status(404).json({message:"Goal not found"});res.json(goal);
}catch(e){next(e)}}
export async function remove(req,res,next){try{const x=await SavingsGoal.findOneAndDelete({_id:req.params.id,userId:req.user._id});if(!x)return res.status(404).json({message:"Goal not found"});res.json({message:"Goal deleted"})}catch(e){next(e)}}
