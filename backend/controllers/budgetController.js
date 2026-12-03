import Budget from "../models/Budget.js";
export async function list(req,res,next){try{res.json(await Budget.find({userId:req.user._id}).sort({month:-1}))}catch(e){next(e)}}
export async function create(req,res,next){try{
 const {category,limit,month}=req.body;
 if(!category?.trim() || !(Number(limit)>0) || !/^\d{4}-\d{2}$/.test(month||"")) return res.status(400).json({message:"Category, positive limit and month (YYYY-MM) are required"});
 const item=await Budget.create({userId:req.user._id,category:category.trim(),limit:Number(limit),month});res.status(201).json(item);
}catch(e){next(e)}}
export async function update(req,res,next){try{
 const data={...req.body}; if(data.limit!==undefined && !(Number(data.limit)>0)) return res.status(400).json({message:"Limit must be positive"}); if(data.limit!==undefined)data.limit=Number(data.limit);
 const item=await Budget.findOneAndUpdate({_id:req.params.id,userId:req.user._id},data,{new:true,runValidators:true});if(!item)return res.status(404).json({message:"Budget not found"});res.json(item);
}catch(e){next(e)}}
export async function remove(req,res,next){try{const x=await Budget.findOneAndDelete({_id:req.params.id,userId:req.user._id});if(!x)return res.status(404).json({message:"Budget not found"});res.json({message:"Budget deleted"})}catch(e){next(e)}}
