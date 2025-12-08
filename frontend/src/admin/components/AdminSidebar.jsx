import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar() {
    const location = useLocation();

    const menuItems = [
        { name: "Dashboard", path: "/admin/dashboard" },
        { name: "Yerler", path: "/admin/places" },
        { name: "Yeni Yer Ekle", path: "/admin/places/new" },
        { name: "Kategoriler", path: "/admin/categories" },
        { name: "Şehirler", path: "/admin/cities" },
    ];

    return (
        <div className="w-64 min-h-screen bg-[#f0f7f4] border-r border-gray-200 p-5">

            <h1 className="text-2xl font-bold text-green-700 mb-10 tracking-wide">
                Keşif Paneli
            </h1>

            <nav className="flex flex-col gap-2">
                {menuItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.path);

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`p-3 rounded-lg font-medium transition-all
                ${isActive
                                    ? "bg-green-200 text-green-900"
                                    : "text-gray-700 hover:bg-green-100 hover:text-green-800"
                                }`}
                        >
                            {item.name}
                        </Link>
                    );
                })}


                <button
                    onClick={() => {
                        localStorage.removeItem("admin_token");
                        window.location.href = "/admin/login";
                    }}
                    className="mt-5 p-3 rounded-lg text-red-600 hover:bg-red-100 font-medium text-left"
                >
                    Çıkış Yap
                </button>
            </nav>
        </div>
    );
}
