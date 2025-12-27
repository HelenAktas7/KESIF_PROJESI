export default function PlaceHero({ place }) {
    const photos = place.photos?.slice(0, 3) || [];

    return (
        <section className="h-screen grid grid-cols-1 md:grid-cols-3">
            {photos.map((photo, i) => (
                <div
                    key={i}
                    className="group relative overflow-hidden bg-cover bg-center"
                    style={{ backgroundImage: `url(${photo.url})` }}
                >
                    {/* Hover blur */}
                    <div className="absolute inset-0 transition-all duration-500 group-hover:backdrop-blur-[2px]" />

                    {/* Koyu overlay */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500" />

                    {/* Yazı */}
                    <div className="absolute bottom-6 left-6 right-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <p className="text-sm uppercase tracking-wide opacity-80">
                            Keşfet →
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold leading-snug">
                            {place.title}
                        </h2>
                        <p className="mt-1 text-sm opacity-80">
                            {place.city}, {place.district}
                        </p>
                    </div>
                </div>
            ))}

            {/* ORTA BAŞLIK */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg">
                    {place.title}
                </h1>
                <p className="mt-4 text-lg opacity-90">
                    {place.city}, {place.district}
                </p>
            </div>
        </section>
    );
}
