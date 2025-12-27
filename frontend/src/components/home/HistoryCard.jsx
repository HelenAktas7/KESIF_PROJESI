import { useNavigate } from "react-router-dom";

export default function HistoryCard({ place, large = false }) {
    const navigate = useNavigate();

    if (!place?.image) return null;

    return (
        <div
            onClick={() => navigate(`/places/${place.id}`)}
            className="relative group cursor-pointer overflow-hidden rounded-2xl w-full h-full"
        >
            <img
                src={place.image}
                alt={place.title}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />

            {/* karartma + blur */}
            <div className="absolute inset-0 bg-black/20 backdrop-blur-0 group-hover:backdrop-blur-sm transition" />

            {/* hover açıklama */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <p className="text-white text-sm px-6 text-center">
                    {place.description}
                </p>
            </div>

            {/* başlık */}
            <div className="absolute bottom-4 left-4 right-4 text-white font-semibold text-lg">
                {place.title}
            </div>
        </div>
    );
}
