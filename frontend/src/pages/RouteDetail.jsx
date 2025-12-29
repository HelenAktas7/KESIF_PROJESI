import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RouteMap from "../components/RouteMap";

export default function RouteDetail() {
    const { id } = useParams();
    const [route, setRoute] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:5000/api/routes/${id}`)
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setRoute(data.route);
                }
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <div style={{ padding: 40 }}>Yükleniyor...</div>;
    }

    if (!route) {
        return <div style={{ padding: 40 }}>Rota bulunamadı</div>;
    }

    return (
        <div className="route-detail-page route-detail-spacing">


            <header className="route-header">
                <h1>{route.title}</h1>
                <p>{route.description}</p>

                <div className="route-meta">
                    🕒 {route.duration} • 📏 {route.distance_km} km
                </div>
            </header>

            <div className="route-content">

                <div className="route-stops">
                    {route.places.map((p, i) => (
                        <div key={p.id} className="route-stop-card">
                            <span className="stop-index">{i + 1}. Durak</span>
                            <h3>{p.title}</h3>

                            <div className="stop-images">
                                {p.images?.slice(0, 4).map((img, idx) => (
                                    <img key={idx} src={img} alt={p.title} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="route-map">
                    <RouteMap places={route.places} />
                </div>

            </div>
        </div>
    );
}
