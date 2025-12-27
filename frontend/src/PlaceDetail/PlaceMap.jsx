export default function PlaceMap({ place }) {
    if (!place.lat || !place.lng) return null;

    const mapUrl = `https://www.google.com/maps?q=${place.lat},${place.lng}&hl=tr&z=15&output=embed`;
    const externalMapUrl = `https://www.google.com/maps?q=${place.lat},${place.lng}`;

    return (
        <section className="py-20 px-4">
            <div className="max-w-5xl mx-auto">


                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                    Konum
                </h3>

                <div className="rounded-2xl overflow-hidden border bg-white shadow-sm hover:shadow-md transition">

                    <iframe
                        src={mapUrl}
                        className="w-full h-[400px] border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Harita"
                    />

                    <div className="flex items-center justify-between p-4">
                        <p className="text-sm text-gray-600">
                            {place.city}{place.district ? `, ${place.district}` : ""}
                        </p>

                        <a
                            href={externalMapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-blue-600 hover:underline"
                        >
                            Google Maps’te aç →
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
