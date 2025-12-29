import SectionTitle from "../shared/SectionTitle";
import ImageCard from "../shared/ImageCard";
import { useNavigate } from "react-router-dom";
export default function ExperienceSection({ places = [] }) {
    const navigate = useNavigate();
    if (places.length === 0) return null;

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    title="Deneyimler"
                    subtitle="Doğanın kalbinde unutulmaz maceralar."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    {places.map(place => (
                        <div
                            key={place.id}
                            onClick={() => navigate(`/places/${place.id}`)}
                            className="cursor-pointer"
                        >
                            <ImageCard
                                image={place.photos?.[0]?.url}
                                title={place.title}
                                label={place.difficulty_level || "Macera"}
                            />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
