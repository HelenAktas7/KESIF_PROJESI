import {
    MapPinIcon,
    ClockIcon,
    BanknotesIcon,
    SparklesIcon,
} from "@heroicons/react/24/outline";

export default function PlaceInfo({ place }) {
    return (
        <section className="py-24 px-4">
            <div className="max-w-4xl mx-auto space-y-20">

                {/* AÇIKLAMA */}
                <div
                    className="
            px-8 py-12
            rounded-2xl
            border border-transparent
            transition-all duration-300
            hover:border-gray-200
            hover:shadow-sm
            text-center
          "
                >
                    <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900">
                        {place.title} hakkında
                    </h2>

                    <p className="mt-8 text-lg leading-relaxed text-gray-700">
                        {place.description}
                    </p>
                </div>

                {/* TARİHÇE */}
                {place.history_text && (
                    <div
                        className="
              px-8 py-12
              rounded-2xl
              border border-transparent
              transition-all duration-300
              hover:border-gray-200
              hover:shadow-sm
              text-center
            "
                    >
                        <h3 className="text-2xl font-semibold text-gray-900">
                            Tarihçe
                        </h3>

                        <p className="mt-6 text-lg leading-relaxed text-gray-700">
                            {place.history_text}
                        </p>
                    </div>
                )}

                {/* BİLGİ KARTLARI */}
                <div
                    className="
            px-8 py-12
            rounded-2xl
            border border-transparent
            transition-all duration-300
            hover:border-gray-200
            hover:shadow-sm
          "
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                        {/* Konum */}
                        <div className="flex gap-4">
                            <MapPinIcon className="w-6 h-6 text-gray-500 mt-1" />
                            <div>
                                <p className="text-sm text-gray-500">Konum</p>
                                <p className="font-medium text-gray-900">
                                    {place.city}
                                    {place.district && `, ${place.district}`}
                                </p>
                            </div>
                        </div>

                        {/* Ücret */}
                        {place.price && (
                            <div className="flex gap-4">
                                <BanknotesIcon className="w-6 h-6 text-gray-500 mt-1" />
                                <div>
                                    <p className="text-sm text-gray-500">Giriş Ücreti</p>
                                    <p className="font-medium text-gray-900">
                                        {place.price}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Süre */}
                        {place.duration && (
                            <div className="flex gap-4">
                                <ClockIcon className="w-6 h-6 text-gray-500 mt-1" />
                                <div>
                                    <p className="text-sm text-gray-500">Ziyaret Süresi</p>
                                    <p className="font-medium text-gray-900">
                                        {place.duration}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Zorluk */}
                        {place.difficulty_level && (
                            <div className="flex gap-4">
                                <SparklesIcon className="w-6 h-6 text-gray-500 mt-1" />
                                <div>
                                    <p className="text-sm text-gray-500">Zorluk Seviyesi</p>
                                    <p className="font-medium text-gray-900">
                                        {place.difficulty_level}
                                    </p>
                                </div>
                            </div>
                        )}

                    </div>
                </div>

            </div>
        </section>
    );
}
