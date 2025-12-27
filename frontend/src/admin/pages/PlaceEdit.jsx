import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function PlaceEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = localStorage.getItem("admin_token");

    const [categories, setCategories] = useState([]);
    const [photos, setPhotos] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        history_text: "",
        category_id: "",
        city: "",
        district: "",
        price: "",
        lat: "",
        lng: "",
        difficulty_level: "",
        duration: "",
    });

    useEffect(() => {
        const loadData = async () => {
            const placeRes = await fetch(`http://localhost:5000/admin/places/${id}`, {
                headers: { Authorization: "Bearer " + token },
            });
            const placeData = await placeRes.json();
            setForm(placeData.place);

            const catRes = await fetch("http://localhost:5000/categories");
            const catData = await catRes.json();
            setCategories(catData.categories);
        };
        loadData();
    }, [id, token]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const fd = new FormData();

        Object.entries(form).forEach(([k, v]) => {
            if (v !== null && v !== undefined) {
                fd.append(k, v);
            }
        });

        if (photos.length > 0) {
            photos.forEach(p => fd.append("photos", p));
        }

        const res = await fetch(`http://localhost:5000/admin/places/${id}`, {
            method: "PUT",
            headers: {
                Authorization: "Bearer " + token
            },
            body: fd
        });

        if (res.ok) {
            navigate("/admin/places");
        } else {
            alert("Güncelleme hatası");
        }
    };



    const selectedCategory = categories.find(
        c => String(c.id) === String(form.category_id)
    );

    return (
        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto p-8 bg-white rounded-xl shadow-sm space-y-10">

            <h1 className="text-2xl font-semibold text-gray-800">Yer Düzenle</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Başlık *</label>
                        <input
                            name="title"
                            value={form.title || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Açıklama *</label>
                        <textarea
                            name="description"
                            value={form.description || ""}
                            onChange={handleChange}
                            className="w-full h-64 px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 resize-none focus:outline-none focus:border-green-500"
                            required
                        />
                    </div>

                    {selectedCategory && (
                        <div className="text-sm text-gray-500">
                            Kategori: <span className="font-medium">{selectedCategory.name}</span>
                        </div>
                    )}

                    {selectedCategory?.slug === "history" && (
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Tarihçe</label>
                            <textarea
                                name="history_text"
                                value={form.history_text || ""}
                                onChange={handleChange}
                                className="w-full h-40 px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 resize-none focus:outline-none focus:border-green-500"
                            />
                        </div>
                    )}

                    {selectedCategory?.slug === "adventure" && (
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                name="difficulty_level"
                                value={form.difficulty_level || ""}
                                onChange={handleChange}
                                className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                            />
                            <input
                                name="duration"
                                value={form.duration || ""}
                                onChange={handleChange}
                                className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                            />
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Ücret</label>
                        <input
                            name="price"
                            value={form.price || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Lat (Enlem)</label>
                        <input
                            name="lat"
                            value={form.lat || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Lng (Boylam)</label>
                        <input
                            name="lng"
                            value={form.lng || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <input
                            name="city"
                            value={form.city || ""}
                            onChange={handleChange}
                            className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                        />
                        <input
                            name="district"
                            value={form.district || ""}
                            onChange={handleChange}
                            className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Fotoğraflar</label>
                        <input
                            type="file"
                            multiple
                            onChange={(e) => setPhotos([...e.target.files])}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-700"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button className="px-10 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition">
                    Kaydet
                </button>
            </div>
        </form>
    );
}
