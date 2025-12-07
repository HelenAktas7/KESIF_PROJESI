from flask import Blueprint, jsonify
from app.services.category_service import list_categories

bp = Blueprint("categories", __name__)

@bp.route("/", methods=["GET"])
def categories_list():
    cats = list_categories()
    return jsonify({"success": True, "categories": cats}), 200
