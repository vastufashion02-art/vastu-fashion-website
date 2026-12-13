"use client";

import { useState } from "react";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState(false);

  return (
    <main style={{minHeight:"100vh",background:"#f4f4f4",padding:"30px 15px"}}>
      <div style={{maxWidth:"650px",margin:"auto"}}>
        <a href="/" style={{color:"#777",textDecoration:"none"}}>← Back to Home</a>
        <section style={{background:"#111",color:"white",padding:"45px 25px",textAlign:"center",marginTop:"25px",borderRadius:"12px"}}>
          <p style={{color:"#d4ad70",letterSpacing:"3px"}}>VASTU FASHION</p>
          <h1 style={{fontSize:"32px",margin:"15px 0"}}>Track Your Order</h1>
          <p style={{color:"#ccc"}}>Enter your order ID to check delivery status.</p>
        </section>

        <section style={{background:"white",padding:"28px",borderRadius:"12px",marginTop:"20px"}}>
          <label style={{fontWeight:"bold"}}>Order ID</label>
          <input value={orderId} onChange={e=>setOrderId(e.target.value)} placeholder="Example: VF1025" style={{width:"100%",padding:"14px",border:"1px solid #ddd",borderRadius:"7px",marginTop:"10px"}} />
          <button onClick={()=>setResult(true)} style={{width:"100%",padding:"14px",background:"#111",color:"white",border:0,borderRadius:"7px",marginTop:"15px"}}>TRACK ORDER</button>
          {result && <p style={{marginTop:"18px",color:"#b45309"}}>{orderId.trim() ? "Order details will appear here after order tracking is connected." : "Please enter your Order ID."}</p>}
        </section>
      </div>
    </main>
  );
}
