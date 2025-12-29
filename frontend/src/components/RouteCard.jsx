import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function RouteCard({ route }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!route.images || route.images.length === 0) return;

        const timer = setInterval(() => {
            setIndex(i => (i + 1) % route.images.length);
        }, 4000);

        return () => clearInterval(timer);
    }, [route.images]);

    const bg =
        route.images && route.images.length > 0
            ? route.images[index]
            : "/placeholder.jpg";

    return (
        <Link to={`/routes/${route.id}`} className="route-card">
            <div
                className="route-card-bg"
                style={{ backgroundImage: `url(${bg})` }}
            />

            <div className="route-card-overlay">
                <h2>{route.title}</h2>
                <div className="route-meta">
                    🕒 {route.duration} &nbsp;•&nbsp;
                    📍 {route.place_count} durak &nbsp;•&nbsp;
                    📏 {route.distance_km} km
                </div>
            </div>
        </Link>
    );
}
