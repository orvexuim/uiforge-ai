"""
UIForge AI — Flask Backend
Production-ready REST API
"""

from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "https://uiforge.ai"])

# Config
app.config["JWT_SECRET_KEY"] = os.environ.get("JWT_SECRET_KEY", "change-me-in-production")
app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL", "postgresql://localhost/uiforge")
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

jwt = JWTManager(app)

# Register blueprints
from routes.auth import auth_bp
from routes.generate import generate_bp
from routes.projects import projects_bp
from routes.analyze import analyze_bp
from routes.export import export_bp

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(generate_bp, url_prefix="/api/generate")
app.register_blueprint(projects_bp, url_prefix="/api/projects")
app.register_blueprint(analyze_bp, url_prefix="/api/analyze")
app.register_blueprint(export_bp, url_prefix="/api/export")

@app.route("/api/health")
def health():
    return {"status": "ok", "version": "1.0.0"}

if __name__ == "__main__":
    app.run(debug=True, port=5000)
