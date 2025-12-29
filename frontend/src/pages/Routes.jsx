import { useEffect, useState } from "react";
import RouteCard from "../components/RouteCard";

export default function RoutesPage() {
    const [routes, setRoutes] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/routes")
            .then(res => res.json())
            .then(data => {
                if (data.success) setRoutes(data.routes);
            });
    }, []);

    return (
        <div className="routes-page">
            <div className="routes-grid">
                {routes.map(r => (
                    <RouteCard key={r.id} route={r} />
                ))}
            </div>
        </div>
    );
}
