function Hero() {
    return (
        <div
            style={{
                backgroundImage:
                    "url('https://m.media-amazon.com/images/I/71qcoYgEhzL._SX3000_.jpg')",
                height: "500px",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <div
                style={{
                    backgroundColor: "rgba(0,0,0,0.6)",
                    padding: "30px",
                    color: "white",
                    textAlign: "center",
                    borderRadius: "10px"
                }}
            >
                <h1>Welcome to Amazon Clone</h1>
                <p>Best Deals on Electronics & Fashion</p>
            </div>
        </div>
    );
}

export default Hero;