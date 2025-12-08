import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";

export default function PlaceCreate() {
    const [categories, setCategories] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);


    const [form, setForm] = useState({
        title: "",
        description: "",
        history_text: "",
        city: "",
        district: "",
        category_id: "",
        price: "",
        open_time: "",
        close_time: "",
        closed_day: "",
        difficulty_level: "",
        duration: "",
        lat: "",
        lng: "",
        photos: []
    });


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };


    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        setForm({ ...form, photos: files });

        const previews = files.map((file) => URL.createObjectURL(file));
        setPreviewImages(previews);
    };

    const handleSubmit = async () => {
        const token = localStorage.getItem("admin_token");

        const response = await fetch("http://localhost:5000/admin/places", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(form)
        });

        const data = await response.json();

        if (data.success) {
            alert("Yer başarıyla eklendi!");
            window.location.href = "/admin/places";
        } else {
            alert("Hata: " + data.message);
        }
    };

    useEffect(() => {
        fetch("http://localhost:5000/categories")
            .then((res) => res.json())
            .then((data) => setCategories(data.categories || []));
    }, []);

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold text-green-700 mb-6">
                Yeni Yer Ekle 🌿
            </h1>

            <div className="bg-white rounded-xl shadow p-8 border border-green-100">
                <form className="grid grid-cols-2 gap-6">


                    <div className="flex flex-col gap-4">

                        <label className="font-medium text-green-700">Başlık *</label>
                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Örn: Giresun Kalesi"
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                        />

                        <label className="font-medium text-green-700">Açıklama *</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Genel açıklama"
                            className="p-3 border rounded-lg h-24 focus:ring-2 focus:ring-green-400"
                        ></textarea>


                        <label className="font-medium text-green-700">Kategori *</label>
                        <select
                            name="category_id"
                            value={form.category_id}
                            onChange={handleChange}
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                        >
                            <option value="">Kategori seç</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>


                        {form.category_id === "2" && (
                            <>
                                <label className="font-medium text-green-700">Tarihçe (Derin Tarih İçin Zorunlu)</label>
                                <textarea
                                    name="history_text"
                                    value={form.history_text}
                                    onChange={handleChange}
                                    placeholder="Bu mekanın tarihi hakkında bilgi..."
                                    className="p-3 border rounded-lg h-24 focus:ring-2 focus:ring-green-400"
                                ></textarea>
                            </>
                        )}

                        <label className="font-medium text-green-700">Şehir *</label>
                        <input
                            type="text"
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            placeholder="Örn: Giresun"
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                        />

                        <label className="font-medium text-green-700">İlçe</label>
                        <input
                            type="text"
                            name="district"
                            value={form.district}
                            onChange={handleChange}
                            placeholder="Örn: Merkez"
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                        />

                    </div>

                    <div className="flex flex-col gap-4">

                        {form.category_id === "3" && (
                            <>
                                <label className="font-medium text-green-700">Zorluk Seviyesi *</label>
                                <input
                                    type="text"
                                    name="difficulty_level"
                                    value={form.difficulty_level}
                                    onChange={handleChange}
                                    placeholder="Kolay / Orta / Zor"
                                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                                />

                                <label className="font-medium text-green-700">Süre *</label>
                                <input
                                    type="text"
                                    name="duration"
                                    value={form.duration}
                                    onChange={handleChange}
                                    placeholder="Örn: 2 saat"
                                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                                />
                            </>
                        )}

                        {(form.category_id === "1" || form.category_id === "2") && (
                            <>
                                <label className="font-medium text-green-700">Açılış Saati</label>
                                <input
                                    type="time"
                                    name="open_time"
                                    value={form.open_time}
                                    onChange={handleChange}
                                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                                />

                                <label className="font-medium text-green-700">Kapanış Saati</label>
                                <input
                                    type="time"
                                    name="close_time"
                                    value={form.close_time}
                                    onChange={handleChange}
                                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                                />

                                <label className="font-medium text-green-700">Kapalı Gün</label>
                                <input
                                    type="text"
                                    name="closed_day"
                                    value={form.closed_day}
                                    onChange={handleChange}
                                    placeholder="Örn: Yok / Pazar"
                                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                                />
                            </>
                        )}

                        <label className="font-medium text-green-700">Ücret</label>
                        <input
                            type="text"
                            name="price"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="Ücretsiz / 50 TL"
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                        />

                        <label className="font-medium text-green-700">Lat (Enlem)</label>
                        <input
                            type="text"
                            name="lat"
                            value={form.lat}
                            onChange={handleChange}
                            placeholder="40.9123"
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                        />

                        <label className="font-medium text-green-700">Lng (Boylam)</label>
                        <input
                            type="text"
                            name="lng"
                            value={form.lng}
                            onChange={handleChange}
                            placeholder="38.3891"
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                        />

                    </div>

                </form>

                <div className="mt-8">
                    <label className="font-medium text-green-700">Fotoğraflar</label>
                    <input
                        type="file"
                        multiple
                        onChange={handleImageUpload}
                        className="mt-2"
                    />


                    <div className="flex gap-4 mt-4 flex-wrap">
                        {previewImages.map((img, idx) => (
                            <img
                                key={idx}
                                src={img}
                                className="w-24 h-24 rounded-lg object-cover shadow"
                                alt="preview"
                            />
                        ))}
                    </div>
                </div>


                <div className="mt-6 flex justify-end">
                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold 
             hover:bg-green-700 transition-all shadow"
                    >
                        Kaydet
                    </button>

                </div>

            </div>
        </AdminLayout>
    );
}
