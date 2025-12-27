import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";


export default function PlaceCard({ place, isAdmin = false, onDelete }) {
    const navigate = useNavigate();

    const photos = place.photos && place.photos.length > 0
        ? place.photos.map(p => p.url)
        : [
            place.main_photo_url ||
            place.image ||
            "https://via.placeholder.com/400x300?text=Kesif+Projesi"
        ];

    const [index, setIndex] = useState(0);
    useEffect(() => {
        if (photos.length <= 1) return;

        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % photos.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [photos.length]);

    const next = (e) => {
        e.stopPropagation();
        setIndex((prev) => (prev + 1) % photos.length);
    };

    const prev = (e) => {
        e.stopPropagation();
        setIndex((prev) =>
            prev === 0 ? photos.length - 1 : prev - 1
        );
    };


    return (
        <div
            onClick={() => navigate(`/places/${place.id}`)}
            className="
    relative group
    rounded-2xl
    overflow-hidden
    shadow-xl
    cursor-pointer

    w-[520px]
    min-w-[520px]   /* 🔴 KRİTİK */
    flex-shrink-0   /* 🔴 KRİTİK */
  "
        >


            <div className="relative">
                <img
                    src={photos[index]}
                    alt={place.title}
                    className="
    w-full
    h-72 md:h-80 lg:h-[22rem]
    object-cover
    group-hover:blur-[2px]
    duration-300
  "
                />


                {photos.length > 1 && (
                    <button
                        onClick={prev}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-2 py-1 rounded-full text-lg opacity-0 group-hover:opacity-100 duration-300"
                    >
                        ‹
                    </button>
                )}

                {photos.length > 1 && (
                    <button
                        onClick={next}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-2 py-1 rounded-full text-lg opacity-0 group-hover:opacity-100 duration-300"
                    >
                        ›
                    </button>
                )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h2 className="text-white text-xl font-bold">
                    {place.title}</h2>
                <p className="text-gray-200 text-sm">
                    {place.city}{place.district ? ", " + place.district : ""}
                </p>
            </div>

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 duration-300 p-6 flex flex-col justify-end">
                <p className="text-white text-sm line-clamp-3">
                    {place.description || "Açıklama için tıklayın."}
                </p>

                <button className="mt-2 text-yellow-300 text-sm underline"
                    onClick={() => navigate(`/places/${place.id}`)}
                >
                    Daha Fazla →
                </button>

                {isAdmin && (
                    <div className="mt-4 flex gap-2">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/admin/places/${place.id}/edit`);
                            }}
                            className="bg-white px-2 py-1 rounded text-xs"
                        >
                            Düzenle
                        </button>

                        <button
                            className="bg-red-600 text-white px-2 py-1 rounded text-xs"
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete(place.id);
                            }}
                        >
                            Sil
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
