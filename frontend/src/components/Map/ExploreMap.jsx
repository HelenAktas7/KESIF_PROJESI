import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";


delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function ExploreMap() {
    const [places, setPlaces] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5000/api/public/places/map")
            .then(res => res.json())
            .then(data => setPlaces(data.places));
    }, []);


    return (
        <div>
            <h2 className="text-3xl font-bold mb-2 text-center">
                Haritadan Keşfet 🗺️
            </h2>
            <p className="text-gray-600 text-center mb-8">
                Türkiye’nin dört bir yanındaki keşif noktalarını harita üzerinden keşfet.
            </p>

            <MapContainer
                center={[39.0, 35.0]}
                zoom={6}
                scrollWheelZoom={false}
                className="h-[550px] w-full rounded-2xl"
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {places.map(place => (
                    <Marker
                        key={place.id}
                        position={[place.lat, place.lng]}
                        eventHandlers={{
                            click: () => navigate(`/places/${place.id}`)
                        }}
                    >

                        {/* 🔹 HOVER BALONU (dashboard’daki gibi) */}
                        <Tooltip
                            direction="top"
                            offset={[0, -10]}
                            opacity={1}
                            permanent={false}
                            className="custom-tooltip"
                        >
                            <div>
                                <div className="font-semibold">{place.title}</div>
                                {place.city && (
                                    <div className="text-sm text-gray-500">
                                        {place.city}
                                    </div>
                                )}
                            </div>
                        </Tooltip>

                        {/* 🔹 İstersen popup da kalsın */}
                        <Popup>
                            <strong>{place.title}</strong><br />
                            Detaya git →
                        </Popup>

                    </Marker>
                ))}

            </MapContainer>
        </div>
    );
}
