import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useEffect, useState } from "react";


export default function PlaceHero({ place }) {
    const photos = place.photos || [];
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        setVisible(true);
    }, []);

    if (photos.length === 0) {
        return (
            <div className="h-[75vh] bg-gray-300 flex items-end p-10">
                <h1 className="text-white text-5xl font-bold">
                    {place.title}
                </h1>
            </div>
        );
    }

    return (
        <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 5000 }}
            loop
            className="h-[75vh]"
        >
            {photos.map((photo, index) => (
                <div
                    className={`transition-all duration-700 ease-out ${visible ? "opacity-100 scale-100" : "opacity-0 scale-105"
                        }`}
                >
                    <SwiperSlide key={index}>
                        <div className="relative w-full h-[75vh]">

                            <img
                                src={photo.url}
                                alt={place.title}
                                className="absolute inset-0 w-full h-full object-cover"
                            />


                            <div className="absolute inset-0 bg-black/40" />


                            <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black/70 to-transparent">
                                <h1 className="text-white text-5xl font-bold">
                                    {place.title}
                                </h1>
                                <p className="text-white/80 mt-2 text-lg">
                                    {place.city}, {place.district}
                                </p>
                            </div>

                        </div>
                    </SwiperSlide>
                </div>
            ))}
        </Swiper>
    );
}
