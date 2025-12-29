import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import PlaceHeroGrid from "./PlaceHeroGrid";
import PlaceInfo from "./PlaceInfo";
import PlaceMap from "./PlaceMap";
import RelatedPlaces from "./RelatedPlaces";
import PlaceGallery from "./PlaceGallery";

export default function PlaceDetail() {
    const { id } = useParams();
    const [place, setPlace] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch(`http://localhost:5000/api/public/places/${id}`)
            .then(res => {
                if (!res.ok) throw new Error("not found");
                return res.json();
            })
            .then(data => setPlace(data.place))
            .catch(() => setError(true));
    }, [id]);


    if (error) {
        return <div className="p-8 text-red-500">Yer bulunamadı.</div>;
    }

    if (!place) {
        return <div className="p-8">Yükleniyor...</div>;
    }

    return (
        <div>
            <PlaceHeroGrid place={place} />
            <PlaceInfo place={place} />
            <PlaceGallery photos={place.photos?.map(p => p.url)} />
            <PlaceMap place={place} />
            <RelatedPlaces currentPlaceId={place.id} />
        </div>
    );
}
