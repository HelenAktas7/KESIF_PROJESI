from flask import Flask, jsonify
from flask_cors import CORS
from app.database.connection import init_engine, Base
from app.routes.categories_routes import bp as categories_bp
from app.routes.places_routes import bp as places_bp
from app.routes.admin_auth import bp as admin_auth_bp
from app.routes.admin_places import bp as admin_places_bp   
from app.services.category_service import seed_categories
import logging
from app.routes.admin_categories import bp as admin_categories_bp
from app.routes.public_places import bp as public_places_bp
from app.routes.admin_cities import bp as admin_cities_bp
from app.routes.admin_routes import bp as admin_routes_bp
from app.routes.home_routes import bp as home_routes_bp
from app.routes.public_cities import bp as public_cities_bp
from app.routes.public_routes import bp as public_routes_bp



DEFAULT_CATEGORIES = [
    ("Yoresel Lezzetler", "food"),
    ("Derin Tarih", "history"),
    ("Sonsuz Macera", "adventure")
]

def create_app():
    app = Flask(__name__)
    CORS(app, supports_credentials=True)

    app.register_blueprint(admin_auth_bp, url_prefix="/admin")
    app.register_blueprint(admin_places_bp, url_prefix="/admin")  
    app.register_blueprint(admin_categories_bp, url_prefix="/admin")
    app.register_blueprint(admin_cities_bp, url_prefix="/admin")
    app.register_blueprint(admin_routes_bp, url_prefix="/admin")


    app.register_blueprint(categories_bp, url_prefix="/categories")
    app.register_blueprint(places_bp, url_prefix="/api/places")


    app.register_blueprint(public_places_bp, url_prefix="/api")
    app.register_blueprint(home_routes_bp, url_prefix="/api")
    app.register_blueprint(public_cities_bp, url_prefix="/api")
    app.register_blueprint(public_routes_bp, url_prefix="/api")
  

    @app.route("/health")
    def health():
        return jsonify({"status": "ok"}), 200

    try:
        engine, Session = init_engine()
        Base.metadata.create_all(bind=engine)
        logging.info("DB tables created and categories seeded")
    except Exception:
        logging.exception("DB init failed")

    return app
