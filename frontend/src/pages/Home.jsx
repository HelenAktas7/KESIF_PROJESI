import { useEffect, useState } from "react";
import Hero from "../components/home/Hero";
import IntroText from "../components/home/IntroText";
import FeaturedPlaces from "../components/home/FeaturedPlaces";
import ExperienceSection from "../components/home/ExperienceSection";
import HistorySection from "../components/home/HistorySection";
import FoodSection from "../components/home/FoodSection";
import ExploreMap from "../components/Map/ExploreMap";

export default function Home() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/api/home")
            .then(res => res.json())
            .then(json => {
                if (json.success === false) {
                    setData(null);
                } else {
                    setData(json);
                }
            })
            .catch(() => setData(null))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div className="p-10 text-gray-500">Yükleniyor…</div>;
    }

    if (!data) {
        return <div className="p-10 text-red-500">Veri alınamadı</div>;
    }

    return (
        <>
            <Hero />
            <IntroText />

            <FeaturedPlaces places={data.nature} />
            <ExperienceSection places={data.experiences} />
            <HistorySection places={data.history} />
            <FoodSection places={data.food} />

            <section className="py-24 bg-gray-50">
                <ExploreMap places={data.map_places} />
            </section>
        </>
    );
}
