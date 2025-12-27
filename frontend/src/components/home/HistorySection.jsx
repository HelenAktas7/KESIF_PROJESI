import SectionTitle from "../shared/SectionTitle";
import HistoryCard from "./HistoryCard";

export default function HistorySection({ places = [] }) {

    // 🔑 BACKEND → FRONTEND DÖNÜŞÜM (en kritik kısım)
    const items = places.slice(0, 5).map(p => ({
        id: p.id,
        title: p.title,
        description: p.description || "Detayları görmek için tıklayın",
        image: p.photos?.[0]?.url
    }));

    if (items.length === 0) return null;

    return (
        <section className="py-24">
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    title="Tarihi Keşifler"
                    subtitle="Geçmişin izini sürebileceğiniz eşsiz rotalar."
                />

                <div className="grid grid-cols-4 gap-6 auto-rows-[220px] mt-14">

                    {/* SOL BÜYÜK */}
                    <div className="col-span-2 row-span-2">
                        <HistoryCard place={items[0]} large />
                    </div>

                    {/* SAĞ ÜST */}
                    <div className="col-span-2">
                        <HistoryCard place={items[1]} />
                    </div>

                    {/* SAĞ ALT */}
                    <div className="col-span-2">
                        <HistoryCard place={items[2]} />
                    </div>

                    {/* ALT SOL */}
                    <div className="col-span-2">
                        <HistoryCard place={items[3]} />
                    </div>

                    {/* ALT SAĞ */}
                    <div className="col-span-2">
                        <HistoryCard place={items[4]} />
                    </div>

                </div>
            </div>
        </section>
    );
}
