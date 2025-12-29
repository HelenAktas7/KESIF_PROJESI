import { useEffect, useRef, useState } from "react";
import PlaceCard from "../components/PlaceCard";

export default function RelatedPlaces({ currentPlaceId }) {
    const [places, setPlaces] = useState([]);
    const sliderRef = useRef(null);
    const intervalRef = useRef(null);
    useEffect(() => {
        fetch("http://localhost:5000/api/places")
            .then(res => res.json())
            .then(data => {
                if (!data.success) {
                    console.error("API başarısız:", data);
                    return;
                }

                const filtered = data.places.filter(
                    p => p.id !== Number(currentPlaceId)
                );

                setPlaces(filtered);
            })
            .catch(err => console.error("Places fetch error:", err));
    }, [currentPlaceId]);


    const getStep = () => {

        return 460;
    };

    const scrollNext = () => {
        const el = sliderRef.current;
        if (!el) return;

        const step = getStep();
        const maxScrollLeft = el.scrollWidth - el.clientWidth;

        if (el.scrollLeft >= maxScrollLeft - 5) {
            el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
            el.scrollBy({ left: step, behavior: "smooth" });
        }
    };

    const scrollPrev = () => {
        const el = sliderRef.current;
        if (!el) return;

        const step = getStep();

        if (el.scrollLeft <= 5) {
            el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
        } else {
            el.scrollBy({ left: -step, behavior: "smooth" });
        }
    };

    const startAuto = () => {
        stopAuto();
        intervalRef.current = setInterval(scrollNext, 3500);
    };

    const stopAuto = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {

        if (places.length > 0) startAuto();
        return stopAuto;

    }, [places.length]);

    return (
        <section className="py-20">
            <div className="text-center mb-12">
                <h2 className="text-5xl font-extrabold text-gray-900">Öne Çıkanlar</h2>
                <p className="mt-3 text-gray-600">Karadeniz'in en güzel yönlerine hoş geldiniz.</p>
            </div>


            <div className="relative">

                <button
                    onClick={() => {
                        scrollPrev();
                        startAuto();
                    }}
                    className="absolute left-6 top-1/2 -translate-y-1/2 z-10
                     bg-white/80 hover:bg-white shadow-md
                     w-12 h-12 rounded-full
                     flex items-center justify-center
                     opacity-0 group-hover:opacity-100
                     transition-opacity"
                    aria-label="Önceki"
                >
                    ‹
                </button>

                <button
                    onClick={() => {
                        scrollNext();
                        startAuto();
                    }}
                    className="absolute right-6 top-1/2 -translate-y-1/2 z-10
                     bg-white/80 hover:bg-white shadow-md
                     w-12 h-12 rounded-full
                     flex items-center justify-center
                     opacity-0 group-hover:opacity-100
                     transition-opacity"
                    aria-label="Sonraki"
                >
                    ›
                </button>


                <div className="overflow-hidden">
                    <div
                        ref={sliderRef}
                        onMouseEnter={stopAuto}
                        onMouseLeave={startAuto}
                        className="
              flex gap-10 px-10
              overflow-x-auto scroll-smooth
              [scrollbar-width:none] [-ms-overflow-style:none]
            "
                        style={{ WebkitOverflowScrolling: "touch" }}
                    >
                        <style>{`
              .no-scrollbar::-webkit-scrollbar { display: none; }
            `}</style>

                        {places.map((place) => (
                            <div key={place.id} className="flex-shrink-0">
                                <PlaceCard place={place} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
