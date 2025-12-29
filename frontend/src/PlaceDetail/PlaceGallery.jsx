export default function PlaceGallery({ photos = [] }) {
    if (!photos.length) return null;

    return (
        <section className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold mb-8">Seyahat tutkusu burada başlıyor.</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[420px]">
                {/* büyük görsel */}
                <img
                    src={photos[0]}
                    alt=""
                    className="col-span-2 row-span-2 object-cover rounded-2xl"
                />

                {/* küçükler */}
                {photos.slice(1, 5).map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        alt=""
                        className="object-cover rounded-2xl"
                    />
                ))}
            </div>
        </section>
    );
}
