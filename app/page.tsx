export default function AdminPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#111",
      color: "white",
      padding: "40px 20px"
    }}>
      <div style={{
        maxWidth: "400px",
        margin: "60px auto",
        background: "#222",
        padding: "30px",
        borderRadius: "12px"
      }}>
        <h1>VASTU FASHION</h1>
        <h2>Admin Panel</h2>
        <p>Manage your store products and orders.</p>

        <input
          type="email"
          placeholder="Admin Email"
          style={{width:"100%",padding:"13px",marginTop:"20px"}}
        />

        <input
          type="password"
          placeholder="Password"
          style={{width:"100%",padding:"13px",marginTop:"12px"}}
        />

        <button style={{
          width:"100%",
          padding:"14px",
          marginTop:"20px",
          background:"#d4ad70",
          border:"none",
          fontWeight:"bold"
        }}>
          LOGIN
        </button>
      </div>
    </main>
  );
}
