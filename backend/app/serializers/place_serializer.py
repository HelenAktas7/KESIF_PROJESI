def place_serializer(place):
    images = [{"url": img.image_url} for img in place.images] if place.images else []

    return {
        "id": place.id,
        "title": place.title,
        "description": place.description,

        "price": place.price,
        "district": place.district,
        "duration": place.duration,
        "difficulty_level": place.difficulty_level,

        "lat": place.lat,
        "lng": place.lng,
        "city_id": place.city_id,
        "category_id": place.category_id,

        "photos": images,
        "main_photo_url": images[0]["url"] if images else None
    }
