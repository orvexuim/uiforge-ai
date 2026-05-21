"""
UIForge AI — Generation Routes
POST /api/generate/ui
POST /api/generate/refine
"""

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.ai_service import generate_ui, refine_design
import time

generate_bp = Blueprint("generate", __name__)

@generate_bp.route("/ui", methods=["POST"])
@jwt_required()
def generate_ui_endpoint():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data or not data.get("prompt"):
        return jsonify({"error": "Prompt is required"}), 400
    
    prompt = data["prompt"].strip()
    if len(prompt) < 5:
        return jsonify({"error": "Prompt too short"}), 400
    if len(prompt) > 2000:
        return jsonify({"error": "Prompt too long (max 2000 chars)"}), 400
    
    # Check rate limits (free plan: 5/day)
    # TODO: Implement Redis-based rate limiting
    
    start_time = time.time()
    
    try:
        result = generate_ui(
            prompt=prompt,
            model=data.get("model", "gpt-4-turbo-preview")
        )
        
        generation_time_ms = int((time.time() - start_time) * 1000)
        
        # Save to DB (projects + generations table)
        # TODO: db.session.add(...)
        
        return jsonify({
            "success": True,
            "generation_time_ms": generation_time_ms,
            "data": result
        })
        
    except Exception as e:
        return jsonify({"error": str(e), "success": False}), 500


@generate_bp.route("/refine", methods=["POST"])
@jwt_required()
def refine_endpoint():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data or not data.get("project_id") or not data.get("refinement"):
        return jsonify({"error": "project_id and refinement are required"}), 400
    
    # Load original project
    # original = Project.query.get(data["project_id"])
    
    try:
        result = refine_design(
            original_result={},  # Load from DB
            refinement_prompt=data["refinement"]
        )
        return jsonify({"success": True, "data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
