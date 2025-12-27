import os

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+psycopg2://kesif_user:kesif_pass@localhost:5432/kesifdb")
DEBUG = os.getenv("FLASK_ENV", "production") == "development"
SECRET_KEY = "supersecret_admin_key" 
MINIO_ENDPOINT = os.getenv("MINIO_ENDPOINT", "minio:9000")
MINIO_ACCESS_KEY = os.getenv("MINIO_ACCESS_KEY", "minioadmin")
MINIO_SECRET_KEY = os.getenv("MINIO_SECRET_KEY", "minioadmin")
MINIO_BUCKET = os.getenv("MINIO_BUCKET", "kesif-bucket")