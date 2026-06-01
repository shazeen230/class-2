function Category() {
    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "20px",
                padding: "30px"
            }}
        >
            <Card title="Smart Watch"  img="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" />

            <Card title="Headphones" img="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" />

            <Card title="Laptop" img="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" />

            <Card title="Gaming" img="https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500" />

            <Card title="Mobile" img="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" />

            <Card title="Camera" img="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" />

            <Card title="Shoes" img="https://plus.unsplash.com/premium_photo-1682125177822-63c27a3830ea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2hvZXN8ZW58MHx8MHx8fDA%3D" />

            <Card title="Speaker" img="https://images.unsplash.com/photo-1608538770329-65941f62f9f8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D" />

            <Card title="Tablet" img="https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500" />

            <Card title="Keyboard" img="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" />

            <Card title="Mouse" img="https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" />

            <Card title="Watch Pro" img="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500" />

              <Card title="T-Shirt" img="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dC1zaGlydHxlbnwwfHwwfHx8MA%3D%3D" />

            <Card title="Hoodie" img="https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9vZGllfGVufDB8fDB8fHww" />

            <Card title="Make-up" img="https://plus.unsplash.com/premium_photo-1684407616442-8d5a1b7c978e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFrZXVwfGVufDB8fDB8fHww" />

            <Card title="Charger" img="https://images.unsplash.com/photo-1603539444875-76e7684265f6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNoYXJnZXJ8ZW58MHx8MHx8fDA%3D" />

            <Card title="Kitchen accessories" img="https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG90fGVufDB8fDB8fHww" />

            <Card title="Camera" img="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" />

            <Card title="Shoes" img="https://plus.unsplash.com/premium_photo-1682125177822-63c27a3830ea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2hvZXN8ZW58MHx8MHx8fDA%3D" />

            <Card title="Speaker" img="https://images.unsplash.com/photo-1608538770329-65941f62f9f8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D" />

            <Card title="Tablet" img="https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500" />

            <Card title="Keyboard" img="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" />

            <Card title="Mouse" img="https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" />

            <Card title="Watch Pro" img="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500" />
        </div>
    );
}

/* Card component inside same file */
function Card({ title, img }) {
    return (
        <div
            style={{
                width: "200px",
                backgroundColor: "white",
                padding: "20px",
                textAlign: "center",
                borderRadius: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
            }}
        >
            <img
                src={img}
                style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    objectFit: "cover"
                }}
            />

            <h3>{title}</h3>
        </div>
    );
}

export default Category;