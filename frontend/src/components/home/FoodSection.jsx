import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import SectionTitle from "../shared/SectionTitle";
import ImageCard from "../shared/ImageCard";
import { useNavigate } from "react-router-dom";

export default function FoodSection({ places }) {
    const navigate = useNavigate();

    if (!places || places.length === 0) return null;

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    title="Yöresel Lezzetler"
                    subtitle="Gittiğiniz yerleri tadıyla hatırlayın."
                />

                <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={32}
                    slidesPerView={1.05}
                    breakpoints={{
                        640: { slidesPerView: 1.6 },
                        1024: { slidesPerView: 2.6 },
                        1280: { slidesPerView: 3.2 },
                    }}
                    className="mt-12"
                >

                    {places.map(place => (
                        <SwiperSlide key={place.id}>
                            <div
                                onClick={() => navigate(`/places/${place.id}`)}
                                className="cursor-pointer"
                            >
                                <ImageCard
                                    image={place.photos?.[0]?.url}
                                    title={place.title}
                                    label={place.city_name || place.district}
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </section>
    );
}
