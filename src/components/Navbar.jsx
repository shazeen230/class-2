function Navbar(){
    return(
        <div style={{
            backgroundColor : "black",
            color:"white",
            padding:"15px 30px",
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center"
        }}>
            <h2 style={{color:"orange"}}>Amazon Clone</h2>

        <div style={{display:"flex",width:"40%"}}>
            <input  type="text" 
            placeholder="Search Amazon" 
            style={{width:"100%",padding:"10px",border:"none"}} />
            <button 
            style={{backgroundColor:"orange",padding:"10px 10px",border:"none",cursor:"pointer"}}>
                Search
            </button>
        </div>
        <ul 
        style={{display:"flex",gap:"20px",listStyle:"none"}}>
            <li>Home</li>
            <li>Orders</li>
            <li>Account</li>
            <li>Carts</li>
        </ul>
        </div>
        
    )
};

export default Navbar