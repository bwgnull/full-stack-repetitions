import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
    const [favorites, setFavorites] = useState();

    useEffect(() => {
        fetch("http://localhost:8000/") // your API endpoint
            .then((res) => res.json())
            .then((data) => {
                setFavorites(data);
            })
            .catch((err) => {
                console.error("Error fetching favorites:", err);
            })
    }, []);

    return (
        <div>
            <h1>Favorite movies</h1>
            <p>{favorites}</p>
        </div>
    );
}

export default App;