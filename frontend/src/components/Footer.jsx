export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-24">
            <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-3">


                <div>
                    <h3 className="text-2xl font-bold text-white">
                        Karadeniz'in keşfedilmemiş köşeleri
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-gray-400">
                        Karadeniz’den başlayarak Türkiye’nin ve dünyanın
                        keşfedilmeyi bekleyen yerlerini bir araya getiriyoruz.
                    </p>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                        Hızlı Linkler
                    </h4>
                    <ul className="space-y-3 text-sm">
                        <li className="hover:text-white cursor-pointer">Ana Sayfa</li>
                        <li className="hover:text-white cursor-pointer">Keşfet</li>
                        <li className="hover:text-white cursor-pointer">Kategoriler</li>
                        <li className="hover:text-white cursor-pointer">Hakkımızda</li>
                    </ul>
                </div>


                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                        İletişim
                    </h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>Trabzon, Türkiye</li>
                        <li>info@kesifprojesi.com</li>
                    </ul>
                </div>

            </div>

            <div className="border-t border-gray-800 text-center py-6 text-sm text-gray-500">
                © {new Date().getFullYear()} Keşif Projesi. Tüm hakları saklıdır.
            </div>
        </footer>
    );
}
