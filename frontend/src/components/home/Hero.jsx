import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HERO_IMAGES } from "../../data/heroImages";

export default function Hero() {
    const [index, setIndex] = useState(0);
    const navigate = useNavigate();
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex(prev => (prev + 1) % HERO_IMAGES.length);
        }, 6000);

        return () => clearInterval(timer);
    }, []);

    const current = HERO_IMAGES[index];

    useEffect(() => {
        fetch("http://localhost:5000/api/cities")
            .then(res => res.json())
            .then(data => setCities(data.cities || []))
            .catch(() => setCities([]));
    }, []);

    const goCityExplore = () => {
        if (!selectedCity) return;
        navigate(`/explore?city_id=${selectedCity}`);
    };

    const goNearMe = () => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                navigate(
                    `/explore?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`
                );
            },
            () => alert("Konum izni gerekli")
        );
    };


    return (
        <section
            className="relative min-h-screen bg-cover bg-center transition-all duration-700"
            style={{ backgroundImage: `url(${current.image})` }}
        >
            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-white text-5xl font-extrabold mb-4">
                        Şehrini seç, rotanı bul.
                    </h1>

                    <p className="text-white/80 max-w-xl mb-10">
                        Türkiye’nin dört bir yanından seçilmiş keşif noktalarını keşfet.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">

                        <div className="rounded-2xl bg-white/15 backdrop-blur p-5">
                            <div className="text-white font-semibold mb-2">
                                Şehre göre keşfet
                            </div>

                            <div className="flex gap-2">
                                <div className="relative">
                                    <button
                                        onClick={() => setOpen(!open)}
                                        className="w-full rounded-xl px-4 py-3 bg-white text-left flex justify-between items-center"
                                    >
                                        {selectedCity
                                            ? cities.find(c => c.id === Number(selectedCity))?.name
                                            : "Şehir seç..."}
                                        <span>▾</span>
                                    </button>

                                    {open && (
                                        <div className="absolute z-20 mt-2 w-full max-h-60 overflow-y-auto rounded-xl bg-white shadow-lg">
                                            {cities.map(city => (
                                                <div
                                                    key={city.id}
                                                    onClick={() => {
                                                        setSelectedCity(city.id);
                                                        setOpen(false);
                                                    }}
                                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                                >
                                                    {city.name}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>


                                <button
                                    onClick={goCityExplore}
                                    className="px-5 rounded-xl bg-black text-white hover:bg-black/80 transition"
                                >
                                    Ara
                                </button>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-white/15 backdrop-blur p-5">
                            <div className="text-white font-semibold mb-2">
                                Konuma göre keşfet
                            </div>

                            <button
                                onClick={goNearMe}
                                className="w-full rounded-xl bg-white py-3 font-semibold hover:bg-white/90 transition"
                            >
                                Yakınımdaki yerleri bul
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
