export default function ImageCard({ image, label, title, large = false }) {
    return (
        <div className="overflow-hidden rounded-3xl group cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300">
            <div
                className={`relative w-full ${large
                    ? "h-[420px] md:h-[480px] lg:h-[520px]"
                    : "h-[320px] md:h-[360px]"
                    }`}
            >
                <img
                    src={image}
                    alt={title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* karartma */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                {/* yazılar */}
                <div className="absolute bottom-5 left-5 right-5 text-white">
                    {label && (
                        <div className="text-xs md:text-sm uppercase tracking-widest text-yellow-400 mb-1">
                            {label}
                        </div>
                    )}
                    <div className="font-semibold text-lg md:text-xl lg:text-2xl leading-snug">
                        {title}
                    </div>
                </div>
            </div>
        </div>
    );
}
