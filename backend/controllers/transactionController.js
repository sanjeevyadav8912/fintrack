import Transaction from "../models/Transaction.js";
const valid = b => b.type && ["income","expense"].includes(b.type) && b.title?.trim() && b.category?.trim() && Number(b.amount) > 0 && Number.isFinite(Number(b.amount));
export async function list(req,res,next){ try {
  const filter={userId:req.user._id};
  if(req.query.type && ["income","expense"].includes(req.query.type)) filter.type=req.query.type;
  if(req.query.month && /^\d{4}-\d{2}$/.test(req.query.month)){ const [y,m]=req.query.month.split("-").map(Number); filter.date={$gte:new Date(y,m-1,1),$lt:new Date(y,m,1)}; }
  res.json(await Transaction.find(filter).sort({date:-1,createdAt:-1}));
} catch(e){next(e)}}
export async function create(req,res,next){ try {
  if(!valid(req.body)) return res.status(400).json({message:"Enter a valid type, title, category and positive amount"});
  const item=await Transaction.create({...req.body,amount:Number(req.body.amount),userId:req.user._id});
  res.status(201).json(item);
} catch(e){next(e)}}
export async function update(req,res,next){ try {
  const body=req.body;
  if(body.amount!==undefined && !(Number(body.amount)>0)) return res.status(400).json({message:"Amount must be greater than zero"});
  if(body.type && !["income","expense"].includes(body.type)) return res.status(400).json({message:"Invalid transaction type"});
  if(body.amount!==undefined) body.amount=Number(body.amount);
  const item=await Transaction.findOneAndUpdate({_id:req.params.id,userId:req.user._id},body,{new:true,runValidators:true});
  if(!item) return res.status(404).json({message:"Transaction not found"});
  res.json(item);
} catch(e){next(e)}}
export async function remove(req,res,next){ try {
  const item=await Transaction.findOneAndDelete({_id:req.params.id,userId:req.user._id});
  if(!item) return res.status(404).json({message:"Transaction not found"});
  res.json({message:"Transaction deleted"});
} catch(e){next(e)}}
