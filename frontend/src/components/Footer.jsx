import { NavLink } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-24">
            <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-3">

                <div>
                    <h3 className="text-2xl font-bold text-white">
                        Karadeniz'in keşfedilmemiş köşeleri
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-gray-400 max-w-sm">
                        Karadeniz’den başlayarak Türkiye’nin ve dünyanın
                        keşfedilmeyi bekleyen yerlerini bir araya getiriyoruz.
                    </p>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                        Hızlı Linkler
                    </h4>

                    <ul className="space-y-3 text-sm">
                        <FooterLink to="/">Ana Sayfa</FooterLink>
                        <FooterLink to="/explore">Keşfet</FooterLink>
                        <FooterLink to="/routes">Rotalar</FooterLink>
                        <FooterLink to="/about">Hakkımızda</FooterLink>
                    </ul>
                </div>


                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                        İletişim
                    </h4>

                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>Trabzon, Türkiye</li>
                        <li>
                            <a
                                href="mailto:info@kesifprojesi.com"
                                className="hover:text-white transition"
                            >
                                info@kesifprojesi.com
                            </a>
                        </li>
                    </ul>

                    <div className="flex gap-4 mt-6">
                        <SocialIcon href="#" label="Instagram">
                            📸
                        </SocialIcon>
                        <SocialIcon href="#" label="X">
                            𝕏
                        </SocialIcon>
                        <SocialIcon href="#" label="LinkedIn">
                            in
                        </SocialIcon>
                    </div>
                </div>

            </div>

            <div className="border-t border-gray-800 text-center py-6 text-sm text-gray-500">
                © {new Date().getFullYear()} Keşif Projesi. Tüm hakları saklıdır.
            </div>
        </footer>
    );
}

function FooterLink({ to, children }) {
    return (
        <li>
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `relative inline-block transition
                     ${isActive
                        ? "text-white after:w-full"
                        : "hover:text-white after:w-0"
                    }
                     after:absolute after:left-0 after:-bottom-1
                     after:h-[2px] after:bg-white after:transition-all after:duration-300`
                }
            >
                {children}
            </NavLink>
        </li>
    );
}

function SocialIcon({ href, children, label }) {
    return (
        <a
            href={href}
            aria-label={label}
            className="w-9 h-9 flex items-center justify-center
                       rounded-full bg-white/10 text-white
                       hover:bg-white hover:text-gray-900
                       transition"
        >
            {children}
        </a>
    );
}
