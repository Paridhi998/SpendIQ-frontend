function Signup() {
    return(
        <div style={{ height: "100vh",
                      display: "flex", 
                      justifyContent: "center", 
                      alignItems: "center",background: "linear-gradient(135deg, #e0f2fe, #ffffff)"}}>
            <div style={{
                background: "white",
                padding: "30px",
                borderRadius: "12px",
                width: "320px",
                boxShadow: "0 10px 30px rgba(37,99,235,0.15)",
                border: "1px solid #e2e8f0"
            }}>
                <h1 style={{ marginBottom: "5px"}}>
                     Spend<span style={{ color: "#2563eb" }}>IQ</span>
</h1>

                   <p style={{ marginTop: "0", color: "#64748b", fontSize: "13px" }}>
  Sign in to manage your finances
</p>
                <input
  placeholder="Email"
  style={{
    padding: "10px",
    marginTop: "10px",
    width: "100%",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    outline: "none",
    transition: "0.2s ease"
  }}
  onFocus={(e) =>{
   e.target.style.border = "1px solid #2563eb";
   e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.15)";
  }}
  onBlur={(e) => {
    e.target.style.border = "1px solid #cbd5e1";
    e.target.style.boxShadow = "none";
  }}
/>
<input
  placeholder="Password"
  style={{
    padding: "10px",
    marginTop: "10px",
    width: "100%",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    outline: "none",
    transition: "0.2s ease"
  }}
  onFocus={(e) =>{
   e.target.style.border = "1px solid #2563eb";
   e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.15)";
  }}
  onBlur={(e) => {
    e.target.style.border = "1px solid #cbd5e1";
    e.target.style.boxShadow = "none";
  }}
/>
                <button style={{ padding: "10px",marginTop: "15px",width: "100%",background: "#2563eb",color: "white", border: "none", borderRadius: "8px",cursor: "pointer",transition: "0.2s ease"}}
                onMouseOver={(e) => {
                    e.target.style.background = "#1d4ed8";
                    e.target.style.transform = "translateY(-1px)";
                }}
                onMouseOut={(e) => {
                     e.target.style.background = "#2563eb";
                     e.target.style.transform = "translateY(0px)";
                }}
                >
                    Sign In
                    </button>
            </div>
            
        </div>
        

    );
}
export default Signup;
