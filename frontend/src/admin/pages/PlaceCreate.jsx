import { useState, useEffect } from "react";

export default function PlaceCreate() {
    const [categories, setCategories] = useState([]);
    const [cities, setCities] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        history_text: "",
        city_id: "",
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


    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("admin_token");
        const fd = new FormData();

        Object.keys(form).forEach((key) => {
            if (key === "lat" || key === "lng") {
                fd.append(key, form[key] ? parseFloat(form[key]) : "");
            } else if (key !== "photos") {
                fd.append(key, form[key]);
            }
        });

        form.photos.forEach((photo) => {
            fd.append("photos", photo);
        });

        const res = await fetch("http://localhost:5000/admin/places", {
            method: "POST",
            headers: {
                Authorization: "Bearer " + token,
            },
            body: fd,
        });

        const data = await res.json();

        if (data.success) {
            alert("Yer başarıyla eklendi!");
            window.location.href = "/admin/places";
        } else {
            alert("Hata: " + data.error);
        }
    };


    useEffect(() => {
        fetch("http://localhost:5000/categories")
            .then((res) => res.json())
            .then((data) => setCategories(data.categories || []));
    }, []);

    useEffect(() => {
        fetch("http://localhost:5000/admin/cities", {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("admin_token"),
            },
        })
            .then((res) => res.json())
            .then((data) => setCities(data.cities || []));
    }, []);


    const selectedCategory = categories.find(
        (c) => String(c.id) === String(form.category_id)
    );

    const isAdventure = selectedCategory?.code === "adventure";
    const isHistory = selectedCategory?.code === "history";

    const inputClass =
        "border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500";


    return (
        <>
            <h1 className="text-3xl font-bold text-green-700 mb-6">
                Yeni Yer Ekle 🌿
            </h1>

            <div className="bg-white rounded-xl shadow p-8 border border-green-100">
                <form
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    onSubmit={handleSubmit}
                >
                    <div className="flex flex-col gap-4">
                        <label>Başlık *</label>
                        <input
                            name="title"
                            className={inputClass}
                            placeholder="Örn: Giresun Kalesi"
                            value={form.title}
                            onChange={handleChange}
                        />

                        <label>Açıklama *</label>
                        <textarea
                            name="description"
                            className={inputClass}
                            placeholder="Yer hakkında kısa açıklama..."
                            value={form.description}
                            onChange={handleChange}
                        />

                        <label>Kategori *</label>
                        <select
                            name="category_id"
                            className={inputClass}
                            value={form.category_id}
                            onChange={handleChange}
                        >
                            <option value="">Kategori seç</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>

                        {isHistory && (
                            <>
                                <label>Tarihçe</label>
                                <textarea
                                    name="history_text"
                                    className={inputClass}
                                    placeholder="Tarihçe bilgisi..."
                                    value={form.history_text}
                                    onChange={handleChange}
                                />
                            </>
                        )}

                        <label>Şehir *</label>
                        <select
                            name="city_id"
                            className={inputClass}
                            value={form.city_id}
                            onChange={handleChange}
                        >
                            <option value="">Şehir seç</option>
                            {cities.map((city) => (
                                <option key={city.id} value={city.id}>
                                    {city.name}
                                </option>
                            ))}
                        </select>

                        <label>İlçe</label>
                        <input
                            name="district"
                            className={inputClass}
                            placeholder="Örn: Merkez"
                            value={form.district}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="flex flex-col gap-4">

                        {isAdventure && (
                            <>
                                <label>Zorluk Seviyesi</label>
                                <input
                                    name="difficulty_level"
                                    className={inputClass}
                                    placeholder="Örn: Orta"
                                    value={form.difficulty_level}
                                    onChange={handleChange}
                                />

                                <label>Süre</label>
                                <input
                                    name="duration"
                                    className={inputClass}
                                    placeholder="Örn: 3 saat"
                                    value={form.duration}
                                    onChange={handleChange}
                                />
                            </>
                        )}

                        <label>Ücret</label>
                        <input
                            name="price"
                            className={inputClass}
                            placeholder="Ücretsiz / 50 TL"
                            value={form.price}
                            onChange={handleChange}
                        />

                        <label>Lat (Enlem)</label>
                        <input
                            name="lat"
                            className={inputClass}
                            placeholder="Örn: 40.9123"
                            value={form.lat}
                            onChange={handleChange}
                        />

                        <label>Lng (Boylam)</label>
                        <input
                            name="lng"
                            className={inputClass}
                            placeholder="Örn: 38.3891"
                            value={form.lng}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="col-span-1 md:col-span-2 mt-4">
                        <label>Fotoğraflar</label>
                        <input
                            type="file"
                            multiple
                            onChange={handleImageUpload}
                        />

                        <div className="flex gap-4 mt-4 flex-wrap">
                            {previewImages.map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    className="w-24 h-24 rounded-lg border"
                                    alt="preview"
                                />
                            ))}
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 flex justify-end mt-4">
                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow"
                        >
                            Kaydet
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
