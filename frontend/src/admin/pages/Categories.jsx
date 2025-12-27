import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [newCategoryCode, setNewCategoryCode] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5000/admin/categories", {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("admin_token"),
            },
        })
            .then(res => res.json())
            .then(data => setCategories(data.categories || []));
    }, []);

    const addCategory = async () => {
        const name = newCategoryName.trim();
        const code = newCategoryCode.trim();

        if (!name || !code) {
            alert("Kategori adı ve kodu zorunludur");
            return;
        }

        const res = await fetch("http://localhost:5000/admin/categories", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + localStorage.getItem("admin_token"),
            },
            body: JSON.stringify({ name, code }),
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.error || "Kategori eklenemedi");
            return;
        }

        setCategories(prev => [...prev, data.category]);
        setNewCategoryName("");
        setNewCategoryCode("");
    };

    const deleteCategory = async (id) => {
        const ok = window.confirm("Bu kategoriyi silmek istiyor musun?");
        if (!ok) return;

        await fetch(`http://localhost:5000/admin/categories/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: "Bearer " + localStorage.getItem("admin_token"),
            },
        });

        setCategories(prev => prev.filter(c => c.id !== id));
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Kategoriler</h1>

            {/* ➕ Kategori ekleme */}
            <div className="flex gap-3 mb-6">
                <input
                    type="text"
                    placeholder="Kategori adı (örn: Macera)"
                    className="border rounded px-3 py-2 w-64"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Kategori kodu (örn: adventure)"
                    className="border rounded px-3 py-2 w-64"
                    value={newCategoryCode}
                    onChange={(e) => setNewCategoryCode(e.target.value)}
                />

                <button
                    onClick={addCategory}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Ekle
                </button>
            </div>

            {/* 📋 Liste */}
            <div className="bg-white rounded-xl shadow-sm divide-y">
                {categories.map(cat => (
                    <div
                        key={cat.id}
                        className="flex justify-between items-center px-6 py-4 hover:bg-gray-50 transition"
                    >
                        <div>
                            <div className="text-lg font-semibold text-gray-800">
                                {cat.name}
                            </div>
                            <div className="text-sm text-gray-500">
                                Kod: <span className="font-mono">{cat.code}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500">
                                {typeof cat.place_count === "number"
                                    ? `${cat.place_count} yer`
                                    : "0 yer"}
                            </span>

                            <button
                                onClick={() =>
                                    navigate(`/admin/places?category_id=${cat.id}`)
                                }
                                className="px-4 py-1.5 text-sm rounded-md border border-gray-300 hover:bg-gray-100 transition"
                                disabled={cat.place_count === 0}
                            >
                                Yerleri Gör ({cat.place_count})
                            </button>

                            <button
                                onClick={() =>
                                    navigate(`/admin/categories/${cat.id}/edit`)
                                }
                                className="px-4 py-1.5 text-sm rounded-md border border-blue-500 text-blue-600 hover:bg-blue-50"
                            >
                                Düzenle
                            </button>

                            <button
                                onClick={() => deleteCategory(cat.id)}
                                className="px-4 py-1.5 text-sm rounded-md border border-red-500 text-red-600 hover:bg-red-50 transition"
                            >
                                Sil
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
