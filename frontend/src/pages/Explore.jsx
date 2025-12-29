import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function Explore() {
    const [params] = useSearchParams();
    const cityId = params.get("city_id");
    const lat = params.get("lat");
    const lng = params.get("lng");

    const [places, setPlaces] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    useEffect(() => {
        setLoading(true);

        let url = "http://localhost:5000/api/places";

        if (cityId) {
            url += `?city_id=${cityId}`;
        } else if (lat && lng) {
            url += `?lat=${lat}&lng=${lng}`;
        }

        fetch(url)
            .then(res => {
                if (!res.ok) {
                    return res.text().then(text => {
                        console.error("PLACES API ERROR:", res.status, text);
                        return null;
                    });
                }
                return res.json();
            })
            .then(data => {
                if (data && data.places) {
                    setPlaces(data.places);
                } else {
                    setPlaces([]);
                }
            });

        fetch("http://localhost:5000/categories")
            .then(res => {
                if (!res.ok) {
                    return res.text().then(text => {
                        console.error("CATEGORIES API ERROR:", res.status, text);
                        return null;
                    });
                }
                return res.json();
            })
            .then(data => {
                if (data && data.categories) {
                    setCategories(data.categories);
                }
            })
            .finally(() => setLoading(false));

    }, [cityId, lat, lng]);



    const filteredPlaces = selectedCategory
        ? places.filter(p => p.category_id === selectedCategory)
        : places;

    if (loading) {
        return <div className="p-10">Yükleniyor…</div>;
    }

    return (
        <>

            <div className="sticky top-[64px] z-30 bg-white border-b h-[72px] flex items-center">
                <div className="max-w-7xl mx-auto px-6 flex gap-3 overflow-x-auto">
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className={`px-4 py-2 rounded-full whitespace-nowrap ${selectedCategory === null
                            ? "bg-black text-white"
                            : "bg-gray-100"
                            }`}
                    >
                        Tümü
                    </button>

                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-4 py-2 rounded-full whitespace-nowrap ${selectedCategory === cat.id
                                ? "bg-black text-white"
                                : "bg-gray-100"
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[72px]" />

            <div className="max-w-7xl mx-auto px-6 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPlaces.map(place => (
                    <div
                        key={place.id}
                        onClick={() => navigate(`/places/${place.id}`)}
                        className="
                        group bg-white rounded-2xl overflow-hidden
                        shadow-sm hover:shadow-xl
                        transition-all duration-700
                        hover:-translate-y-1 cursor-pointer
                    "
                    >
                        <div className="relative h-80 overflow-hidden">

                            <img
                                src={place.photos?.[0]?.url}
                                alt={place.title}
                                className="
            w-full h-full object-cover
            transition-transform duration-700
            group-hover:scale-110
        "
                            />

                            <div
                                className="
            absolute inset-0
            bg-black/20
            opacity-0
            group-hover:opacity-100
            transition-opacity duration-500
            backdrop-blur-sm
        "
                            />

                            <div
                                className="
            absolute inset-0
            flex items-end pb-8 justify-center 
            px-6
            text-center
            text-white
            opacity-0
            group-hover:opacity-100
            transition-opacity duration-500
        "
                            >
                                <p className="text-sm leading-relaxed">
                                    {place.description
                                        ? place.description.slice(0, 120) + "…"
                                        : "Bu nokta Karadeniz’in keşfedilmeyi bekleyen özel duraklarından biridir."}
                                </p>
                            </div>

                            <div
                                className="
            absolute top-3 left-3
            bg-black/60 text-white text-xs
            px-3 py-1 rounded-full
            z-10
        "
                            >
                                {place.district}
                            </div>
                        </div>

                        <div className="p-5">
                            <div className="font-semibold text-gray-900 mb-1">
                                {place.title}
                            </div>
                            <div className="text-sm text-gray-500">
                                {place.distance_km
                                    ? `${place.distance_km} km uzaklıkta`
                                    : place.district}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );


}
