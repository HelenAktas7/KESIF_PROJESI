import { useEffect, useState } from "react";
import PlaceCard from "../../components/PlaceCard";
import { useSearchParams } from "react-router-dom";

export default function PlacesList() {
    const [places, setPlaces] = useState([]);
    const [params] = useSearchParams();

    const categoryId = params.get("category_id");
    const cityId = params.get("city_id"); // 🔹 EKLENDİ

    useEffect(() => {
        let url = "http://localhost:5000/admin/places";
        const query = []; // 🔹 EKLENDİ

        if (categoryId) query.push(`category_id=${categoryId}`);
        if (cityId) query.push(`city_id=${cityId}`); // 🔹 EKLENDİ

        if (query.length > 0) {
            url += "?" + query.join("&");
        }

        fetch(url, {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("admin_token"),
            },
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setPlaces(data.places);
                }
            })
            .catch((err) => {
                console.error("Places fetch error:", err);
            });
    }, [categoryId, cityId]);

    const handleDelete = async (id) => {
        if (!window.confirm("Bu yeri silmek istiyor musun?")) return;

        await fetch(`http://localhost:5000/admin/places/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: "Bearer " + localStorage.getItem("admin_token"),
            },
        });

        setPlaces((prev) => prev.filter((p) => p.id !== id));
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-items-center">
            {places.map((place) => (
                <PlaceCard
                    key={place.id}
                    place={place}
                    isAdmin
                    onDelete={handleDelete}
                />
            ))}
        </div>
    );
}
