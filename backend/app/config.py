import os

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+psycopg2://kesif_user:kesif_pass@localhost:5432/kesifdb")
DEBUG = os.getenv("FLASK_ENV", "production") == "development"
SECRET_KEY = "supersecret_admin_key" 
