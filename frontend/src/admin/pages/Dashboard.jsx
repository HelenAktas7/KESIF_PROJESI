import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});
export default function Dashboard() {
    const navigate = useNavigate();
    const token = localStorage.getItem("admin_token");

    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);

    useEffect(() => {
        if (!token) {
            navigate("/admin/login");
            return;
        }

        fetch("http://localhost:5000/admin/dashboard", {
            headers: {
                Authorization: "Bearer " + token,
            },
        })
            .then((res) => {
                if (res.status === 401) {
                    navigate("/admin/login");
                    return null;
                }
                return res.json();
            })
            .then((json) => {
                if (json?.success) {
                    setData(json);
                }
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div className="text-gray-500">Dashboard yükleniyor…</div>;
    }

    if (!data) {
        return <div className="text-red-500">Dashboard verisi alınamadı.</div>;
    }

    const { kpis, top_cities, latest_places, map_places } = data;

    const card =
        "bg-white rounded-2xl shadow-sm border border-gray-100 p-5";

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Dashboard</h1>


            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className={card}>
                    <div className="text-sm text-gray-500">Şehir</div>
                    <div className="text-3xl font-bold">{kpis.city_count}</div>
                </div>

                <div className={card}>
                    <div className="text-sm text-gray-500">Yer</div>
                    <div className="text-3xl font-bold">{kpis.place_count}</div>
                </div>

                <div className={card}>
                    <div className="text-sm text-gray-500">Kategori</div>
                    <div className="text-3xl font-bold">{kpis.category_count}</div>
                </div>

                <div className={card}>
                    <div className="text-sm text-gray-500">En Popüler Şehir</div>
                    <div className="font-semibold">
                        {kpis.top_city?.name || "-"}
                    </div>
                    <div className="text-sm text-gray-500">
                        {kpis.top_city?.place_count || 0} yer
                    </div>
                </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

                <div className={`${card} lg:col-span-2`}>
                    <div className="font-semibold mb-3">
                        En Çok Yer Olan Şehirler
                    </div>

                    {top_cities.map((c) => (
                        <button
                            key={c.id}
                            onClick={() => navigate(`/admin/places?city_id=${c.id}`)}
                            className="w-full flex justify-between px-4 py-3 rounded-xl border hover:bg-gray-50 mb-2"
                        >
                            <span>{c.name}</span>
                            <span className="text-sm text-gray-500">
                                {c.place_count} yer
                            </span>
                        </button>
                    ))}
                </div>


                <div className={`${card} lg:col-span-3`}>
                    <div className="font-semibold mb-3">Yer Haritası</div>

                    <MapContainer
                        center={[39, 35]}
                        zoom={5}
                        style={{ height: 350, width: "100%" }}
                        scrollWheelZoom={false}
                    >
                        <TileLayer
                            attribution="&copy; OpenStreetMap"
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        {map_places.map((p) => (
                            <Marker key={p.id} position={[p.lat, p.lng]}>
                                <Popup>
                                    <div className="font-semibold">{p.title}</div>
                                    <div className="text-sm text-gray-500">
                                        {p.city_name}
                                    </div>
                                    <button
                                        onClick={() =>
                                            navigate(`/admin/places?city_id=${p.city_id}`)
                                        }
                                        className="text-xs text-blue-600 mt-1"
                                    >
                                        Şehirdeki yerler
                                    </button>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>
            </div>


            <div className={card}>
                <div className="font-semibold mb-3">Son Eklenen Yerler</div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {latest_places.map((p) => (
                        <button
                            key={p.id}
                            onClick={() =>
                                navigate(`/admin/places?city_id=${p.city_id}`)
                            }
                            className="px-4 py-3 border rounded-xl hover:bg-gray-50 text-left"
                        >
                            <div className="font-medium">{p.title}</div>
                            <div className="text-sm text-gray-500">
                                {p.city_name}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
