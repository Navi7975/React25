import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>React Mini Projects</h1>

            <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "30px" }}>

                <Link to="/accordian">
                    <button>Accordion</button>
                </Link>

                <Link to="/random-color">
                    <button>Random Color</button>
                </Link>

                <Link to="/star-rating">
                    <button>Star Rating</button>
                </Link>

                <Link to="/image-slider">
                    <button>Image Slider</button>
                </Link>

            </div>
        </div>
    );
}