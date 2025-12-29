import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import { useMemo } from "react";

export default function RouteMap({ places }) {

    const orderedPlaces = useMemo(() => {
        if (!places) return [];
        return [...places].sort((a, b) => a.order - b.order);
    }, [places]);

    if (orderedPlaces.length === 0) return null;

    const points = orderedPlaces.map(p => [p.lat, p.lng]);

    return (
        <MapContainer
            center={points[0]}
            zoom={12}
            style={{ height: 400, width: "100%", borderRadius: 16 }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {orderedPlaces.map((p, i) => (
                <Marker key={p.id} position={[p.lat, p.lng]}>
                    <Popup>
                        {i + 1}. Durak<br />
                        {p.title}
                    </Popup>
                </Marker>
            ))}

            {points.length > 1 && (
                <Polyline positions={points} color="#2563eb" />
            )}
        </MapContainer>
    );
}
