import os
import uuid
from minio import Minio
from app.config import MINIO_ENDPOINT, MINIO_ACCESS_KEY, MINIO_SECRET_KEY, MINIO_BUCKET

endpoint = MINIO_ENDPOINT.replace("http://", "").replace("https://", "")

client = Minio(
    endpoint,
    access_key=MINIO_ACCESS_KEY,
    secret_key=MINIO_SECRET_KEY,
    secure=False
)

if not client.bucket_exists(MINIO_BUCKET):
    client.make_bucket(MINIO_BUCKET)

def upload_photo(file):
    ext = os.path.splitext(file.filename)[1]  # .png .jpg
    filename = f"{uuid.uuid4()}{ext}"

    client.put_object(
        MINIO_BUCKET,
        filename,
        file.stream,
        length=-1,
        part_size=10 * 1024 * 1024,
        content_type=file.content_type
    )

    return f"http://localhost:9000/{MINIO_BUCKET}/{filename}"
