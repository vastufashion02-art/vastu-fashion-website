"use client";

import { useState } from "react";

export default function Admin() {
  const [orders, setOrders] = useState([
    { id: "VF1001", customer: "Sample Customer", product: "Men's Shirt", status: "Order Confirmed" }
  ]);

  const statuses = ["Order Confirmed", "Processing", "Packed", "Shipped", "Out for Delivery", "Delivered"];

  return (
    <main style={{minHeight:"100vh",background:"#f3f4f6",padding:"25px"}}>
      <div style={{maxWidth:"1000px",margin:"auto"}}>
        <a href="/" style={{color:"#555",textDecoration:"none"}}>← Home</a>
        <h1 style={{margin:"25px 0 8px"}}>VASTU FASHION — ADMIN</h1>
        <p style={{color:"#777"}}>Order Management Dashboard</p>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:"15px",margin:"25px 0"}}>
          {[
            ["Total Orders",orders.length],
            ["Processing",orders.filter(o=>o.status!=="Delivered").length],
            ["Delivered",orders.filter(o=>o.status==="Delivered").length]
          ].map(([name,value])=>(
            <div key={name} style={{background:"white",padding:"22px",borderRadius:"10px"}}>
              <p style={{color:"#777"}}>{name}</p>
              <h2 style={{marginTop:"10px"}}>{value}</h2>
            </div>
          ))}
        </div>

        <section style={{background:"white",padding:"22px",borderRadius:"10px"}}>
          <h2 style={{marginBottom:"20px"}}>Manage Orders</h2>
          {orders.map(order=>(
            <div key={order.id} style={{borderTop:"1px solid #eee",padding:"18px 0",display:"flex",justifyContent:"space-between",gap:"15px",flexWrap:"wrap"}}>
              <div>
                <b>{order.id}</b>
                <p style={{color:"#777",marginTop:"6px"}}>{order.customer} — {order.product}</p>
              </div>
              <select value={order.status} onChange={e=>setOrders(old=>old.map(o=>o.id===order.id?{...o,status:e.target.value}:o))} style={{padding:"10px",border:"1px solid #ddd",borderRadius:"7px"}}>
                {statuses.map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </section>
        <p style={{color:"#b45309",marginTop:"18px"}}>Demo dashboard: orders are temporary and changes are not saved yet.</p>
      </div>
    </main>
  );
}
