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
            .then(res => res.json())
            .then(data => setPlaces(data.places || []));

        fetch("http://localhost:5000/categories")
            .then(res => res.json())
            .then(data => setCategories(data.categories || []))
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
            {/* FİLTRE BAR */}
            <div className="sticky top-[64px] bg-white z-30 border-b">
                <div className="max-w-7xl mx-auto px-6 py-4 flex gap-3 overflow-x-auto">
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className={`px-4 py-2 rounded-full ${selectedCategory === null ? "bg-black text-white" : "bg-gray-100"
                            }`}
                    >
                        Tümü
                    </button>

                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-4 py-2 rounded-full whitespace-nowrap ${selectedCategory === cat.id ? "bg-black text-white" : "bg-gray-100"
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* KARTLAR */}
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlaces.map(place => (
                    <div
                        key={place.id}
                        onClick={() => navigate(`/places/${place.id}`)}
                        className="
              rounded-xl overflow-hidden shadow
              hover:shadow-xl hover:-translate-y-1
              transition-all duration-300 cursor-pointer
            "
                    >
                        <img
                            src={place.photos?.[0]?.url}
                            alt={place.title}
                            className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
                        />

                        <div className="p-4">
                            <div className="font-semibold">{place.title}</div>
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
