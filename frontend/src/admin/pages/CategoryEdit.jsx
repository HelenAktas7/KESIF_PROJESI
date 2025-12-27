import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function CategoryEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:5000/admin/categories`, {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("admin_token"),
            },
        })
            .then(res => res.json())
            .then(data => {
                const cat = data.categories.find(c => c.id === Number(id));
                if (!cat) {
                    alert("Kategori bulunamadı");
                    navigate("/admin/categories");
                    return;
                }
                setName(cat.name);
                setCode(cat.code);
                setLoading(false);
            });
    }, [id, navigate]);

    const saveCategory = async () => {
        const res = await fetch(
            `http://localhost:5000/admin/categories/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + localStorage.getItem("admin_token"),
                },
                body: JSON.stringify({ name, code }),
            }
        );

        if (res.ok) {
            navigate("/admin/categories");
        } else {
            alert("Kategori güncellenemedi");
        }
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className="max-w-xl">
            <h1 className="text-2xl font-bold mb-6">Kategori Düzenle</h1>

            <div className="mb-4">
                <label className="block text-sm mb-1">Kategori Adı</label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>

            <div className="mb-6">
                <label className="block text-sm mb-1">Kategori Kodu</label>
                <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>

            <div className="flex gap-3">
                <button
                    onClick={saveCategory}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Kaydet
                </button>

                <button
                    onClick={() => navigate("/admin/categories")}
                    className="border px-4 py-2 rounded"
                >
                    Vazgeç
                </button>
            </div>
        </div>
    );
}
