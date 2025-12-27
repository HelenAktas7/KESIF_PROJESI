// src/components/ExploreFilters.jsx
export default function ExploreFilters() {
    return (
        <div className="bg-white border-b sticky top-[64px] z-40">
            {/* 64px = navbar yüksekliği */}
            <div className="max-w-7xl mx-auto px-6 py-4 flex gap-3 overflow-x-auto">
                <button className="px-4 py-2 rounded-full bg-black text-white">
                    Keşfet
                </button>
                <button className="px-4 py-2 rounded-full bg-gray-100">
                    Yöresel Lezzetler
                </button>
                <button className="px-4 py-2 rounded-full bg-gray-100">
                    Tarih
                </button>
                <button className="px-4 py-2 rounded-full bg-gray-100">
                    Doğa
                </button>
                <button className="px-4 py-2 rounded-full bg-gray-100">
                    Macera
                </button>
            </div>
        </div>
    );
}
