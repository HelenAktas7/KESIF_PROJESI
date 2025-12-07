from flask import Flask, jsonify
from flask_cors import CORS
from app.database.connection import init_engine, Base
from app.routes.categories_routes import bp as categories_bp
from app.routes.places_routes import bp as places_bp
import logging
from app.routes.admin_routes import bp as admin_auth_bp




def create_app():
    app = Flask(__name__)
    CORS(app)

    app.register_blueprint(admin_auth_bp, url_prefix="/admin")
    app.register_blueprint(categories_bp, url_prefix="/categories")
    app.register_blueprint(places_bp, url_prefix="/places")

    @app.route("/health")
    def health():
        return jsonify({"status": "ok"}), 200

    try:
        engine, Session = init_engine()
        Base.metadata.create_all(bind=engine)
        logging.info("DB tables created/checked")
    except Exception:
        logging.exception("DB init failed (maybe DB not ready yet) - continue")

    return app
