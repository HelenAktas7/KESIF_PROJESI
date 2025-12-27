import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cities() {
    const navigate = useNavigate();
    const [cities, setCities] = useState([]);
    const [newCity, setNewCity] = useState("");
    const [newCityCode, setNewCityCode] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editingName, setEditingName] = useState("");

    const token = localStorage.getItem("admin_token");

    const fetchCities = async () => {
        const res = await fetch("http://localhost:5000/admin/cities", {
            headers: { Authorization: "Bearer " + token },
        });
        const data = await res.json();
        setCities(data.cities || []);
    };

    useEffect(() => {
        fetchCities();
    }, []);

    const addCity = async () => {
        const name = newCity.trim();
        const code = newCityCode.trim();

        if (!name || !code) {
            alert("Şehir adı ve kod zorunlu");
            return;
        }

        const res = await fetch("http://localhost:5000/admin/cities", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
            },
            body: JSON.stringify({ name, code }),
        });

        const data = await res.json();
        if (!res.ok) {
            alert(data.error || "Şehir eklenemedi");
            return;
        }

        setNewCity("");
        setNewCityCode("");
        fetchCities();
    };

    const startEdit = (city) => {
        setEditingId(city.id);
        setEditingName(city.name);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditingName("");
    };

    const saveEdit = async () => {
        const name = editingName.trim();
        if (!name) return;

        const res = await fetch(`http://localhost:5000/admin/cities/${editingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
            },
            body: JSON.stringify({ name }),
        });

        if (!res.ok) {
            alert("Şehir güncellenemedi");
            return;
        }

        cancelEdit();
        fetchCities();
    };

    const deleteCity = async (id) => {
        if (!window.confirm("Bu şehri silmek istiyor musun?")) return;

        await fetch(`http://localhost:5000/admin/cities/${id}`, {
            method: "DELETE",
            headers: { Authorization: "Bearer " + token },
        });

        setCities((prev) => prev.filter((c) => c.id !== id));
    };

    const inputClass =
        "border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500";

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Şehirler</h1>

            <div className="flex gap-3 mb-6">
                <input
                    type="text"
                    placeholder="Yeni şehir adı"
                    className={`${inputClass} w-64`}
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Şehir kodu (örn: trabzon)"
                    className={`${inputClass} w-52`}
                    value={newCityCode}
                    onChange={(e) => setNewCityCode(e.target.value)}
                />
                <button
                    onClick={addCity}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md"
                >
                    Ekle
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm divide-y">
                {cities.map((city) => {
                    const isEditing = editingId === city.id;

                    return (
                        <div
                            key={city.id}
                            className="flex justify-between items-center px-6 py-4 hover:bg-gray-50 transition"
                        >

                            <div className="min-w-0">
                                {!isEditing ? (
                                    <>
                                        <div className="font-semibold text-gray-800">
                                            {city.name}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            Kod: <span className="font-mono">{city.code}</span>
                                        </div>
                                    </>
                                ) : (
                                    <input
                                        className={`${inputClass} w-64`}
                                        value={editingName}
                                        onChange={(e) => setEditingName(e.target.value)}
                                        autoFocus
                                    />
                                )}
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-500">
                                    {city.place_count ?? 0} yer
                                </span>

                                <button
                                    onClick={() =>
                                        navigate(`/admin/places?city_id=${city.id}`)
                                    }
                                    className="px-4 py-1.5 text-sm rounded-md border border-green-500 text-green-600 hover:bg-green-50 transition"
                                >
                                    Yerleri Gör
                                </button>

                                {!isEditing ? (
                                    <>
                                        <button
                                            onClick={() => startEdit(city)}
                                            className="text-blue-600 text-sm"
                                        >
                                            Düzenle
                                        </button>
                                        <button
                                            onClick={() => deleteCity(city.id)}
                                            className="text-red-600 text-sm"
                                        >
                                            Sil
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={saveEdit}
                                            className="text-green-600 text-sm"
                                        >
                                            Kaydet
                                        </button>
                                        <button
                                            onClick={cancelEdit}
                                            className="text-gray-500 text-sm"
                                        >
                                            Vazgeç
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}

                {cities.length === 0 && (
                    <div className="px-6 py-10 text-gray-500 text-sm">
                        Henüz şehir eklenmemiş.
                    </div>
                )}
            </div>
        </div>
    );

}
