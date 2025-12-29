import SectionTitle from "../shared/SectionTitle";
import ImageCard from "../shared/ImageCard";
import { useNavigate } from "react-router-dom";

export default function FeaturedPlaces({ places = [] }) {
    const navigate = useNavigate();
    if (places.length === 0) return null;

    return (
        <section className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    title="Öne Çıkanlar"
                    subtitle="Türkiye'nin en güzel yönlerine hoş geldiniz."
                />

                <div className="relative mt-12">
                    <div
                        className="
                            flex gap-6 overflow-x-auto
                            scrollbar-hide
                            snap-x snap-mandatory
                            pb-4
                        "
                    >
                        {places.map(place => (
                            <div
                                key={place.id}
                                onClick={() => navigate(`/places/${place.id}`)}
                                className="
                                    min-w-[260px] sm:min-w-[300px] lg:min-w-[320px]
                                    snap-start
                                    cursor-pointer
                                    transform transition
                                "
                            >
                                <ImageCard
                                    image={place.photos?.[0]?.url}
                                    title={place.title}
                                    label={place.city_name || place.district}
                                />
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
