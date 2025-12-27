import SectionTitle from "../shared/SectionTitle";
import ImageCard from "../shared/ImageCard";

export default function FeaturedPlaces({ places = [] }) {
    if (places.length === 0) return null;

    return (
        <section className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    title="Öne Çıkanlar"
                    subtitle="Türkiye'nin en güzel yönlerine hoş geldiniz."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {places.map(place => (
                        <ImageCard
                            key={place.id}
                            image={place.photos?.[0]?.url}
                            title={place.title}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}