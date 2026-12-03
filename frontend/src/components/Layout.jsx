import {NavLink,Outlet,useNavigate} from "react-router-dom";
import {Wallet,LayoutDashboard,ArrowLeftRight,PiggyBank,Target,LogOut} from "lucide-react";
import {useAuth} from "../context/AuthContext";
export default function Layout(){const {user,logout}=useAuth();const nav=useNavigate();const links=[["/","Dashboard",LayoutDashboard],["/transactions","Transactions",ArrowLeftRight],["/budgets","Budgets",PiggyBank],["/goals","Savings goals",Target]];
return <div className="shell"><aside className="sidebar"><div className="brand"><Wallet/> FinTrack</div><p className="muted small">PERSONAL FINANCE</p><nav>{links.map(([to,label,Icon])=><NavLink end={to==="/"} to={to} key={to}><Icon size={18}/>{label}</NavLink>)}</nav><div className="sidebottom"><span>{user?.name}</span><button className="ghost" onClick={()=>{logout();nav("/login")}}><LogOut size={17}/> Sign out</button></div></aside><main className="main"><Outlet/></main></div>}
