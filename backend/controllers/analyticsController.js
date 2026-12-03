import Transaction from "../models/Transaction.js";
export async function summary(req,res,next){try{
 const now=new Date(), start=new Date(now.getFullYear(),now.getMonth(),1), end=new Date(now.getFullYear(),now.getMonth()+1,1);
 const rows=await Transaction.find({userId:req.user._id,date:{$gte:start,$lt:end}});
 const income=rows.filter(x=>x.type==="income").reduce((s,x)=>s+x.amount,0);
 const expenses=rows.filter(x=>x.type==="expense").reduce((s,x)=>s+x.amount,0);
 const byCategory={}; rows.filter(x=>x.type==="expense").forEach(x=>byCategory[x.category]=(byCategory[x.category]||0)+x.amount);
 res.json({income,expenses,balance:income-expenses,transactionCount:rows.length,byCategory});
}catch(e){next(e)}}
