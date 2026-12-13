export default function Home() {
  return (
    <main style={{minHeight:"100vh",background:"#f5f5f5"}}>
      <header style={{background:"#111",color:"#fff",padding:"22px 6%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h2 style={{letterSpacing:"2px"}}>VASTU FASHION</h2>
        <nav style={{display:"flex",gap:"20px",fontSize:"14px"}}>
          <a href="/" style={{color:"#fff",textDecoration:"none"}}>Home</a>
          <a href="/track" style={{color:"#fff",textDecoration:"none"}}>Track Order</a>
          <a href="/admin" style={{color:"#fff",textDecoration:"none"}}>Admin</a>
        </nav>
      </header>

      <section style={{background:"#171717",color:"#fff",padding:"75px 8%",textAlign:"center"}}>
        <p style={{color:"#d4ad70",letterSpacing:"4px"}}>MEN'S COLLECTION</p>
        <h1 style={{fontSize:"clamp(36px,7vw,65px)",margin:"18px 0"}}>STYLE THAT DEFINES YOU.</h1>
        <p style={{color:"#ccc",lineHeight:"1.8"}}>Discover your perfect look with Vastu Fashion Men's Wear.</p>
        <a href="#collection" style={{display:"inline-block",marginTop:"28px",background:"#d4ad70",color:"#111",padding:"14px 28px",textDecoration:"none",fontWeight:"bold"}}>EXPLORE COLLECTION</a>
      </section>

      <section id="collection" style={{padding:"55px 7%",textAlign:"center"}}>
        <p style={{color:"#a47b43",letterSpacing:"3px"}}>OUR COLLECTION</p>
        <h2 style={{fontSize:"32px",margin:"12px 0 30px"}}>Men's Fashion</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"20px",textAlign:"left"}}>
          {["Shirts","T-Shirts","Jeans","Lower & Track Pants"].map(item=>(
            <div key={item} style={{background:"#fff",padding:"35px 22px",borderRadius:"10px",boxShadow:"0 3px 15px #0000000d"}}>
              <h3>{item}</h3>
              <p style={{color:"#777",marginTop:"10px"}}>Explore the latest collection.</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{background:"#111",color:"#aaa",padding:"25px",textAlign:"center"}}>
        © 2026 Vastu Fashion Men's Wear
      </footer>
    </main>
  );
}
