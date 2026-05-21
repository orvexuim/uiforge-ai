"""
UIForge AI — Core AI Service
Handles all OpenAI interactions for UI generation
"""

import openai
import os
import json
from typing import Optional

openai.api_key = os.environ.get("OPENAI_API_KEY")

SYSTEM_PROMPT = """
You are UIForge AI — an elite UI/UX engineer specializing in React + Tailwind CSS.

When given a design prompt, you MUST respond with valid JSON in this exact format:

{
  "design_system": {
    "colors": {
      "primary": "#hex",
      "background": "#hex",
      "surface": "#hex",
      "text": "#hex",
      "accent": "#hex",
      "border": "#hex"
    },
    "typography": {
      "font_family": "Inter",
      "heading_sizes": {"h1":"72px","h2":"48px","h3":"32px","h4":"24px"},
      "weights": {"bold":700,"semibold":600,"regular":400}
    },
    "spacing": {
      "base": "8px",
      "scale": [4,8,12,16,24,32,48,64,96,128]
    },
    "border_radius": {"sm":"8px","md":"12px","lg":"16px","xl":"24px","2xl":"32px"},
    "shadows": {
      "sm": "0 2px 8px rgba(0,0,0,0.1)",
      "md": "0 8px 24px rgba(0,0,0,0.15)",
      "lg": "0 20px 60px rgba(0,0,0,0.2)"
    }
  },
  "components": [
    {
      "name": "ComponentName",
      "description": "What this component does",
      "props": {},
      "jsx": "Full React JSX string here"
    }
  ],
  "layout": {
    "sections": ["hero", "features", "cta"],
    "structure": "description of overall layout"
  },
  "react_code": "Complete React component as a string",
  "tailwind_classes": "All key Tailwind classes used",
  "html_preview": "Standalone HTML with inline styles for immediate preview",
  "accessibility_notes": ["WCAG AA compliant", "Semantic HTML", "ARIA labels added"],
  "performance_notes": ["Lazy loading images", "No unused CSS"]
}

DESIGN PRINCIPLES:
- Always dark mode unless specified
- Use glassmorphism for cards
- Purple → Blue gradients for accents
- Smooth hover transitions
- Mobile-first responsive
- Modern, minimal, premium
- No clipart or cliché stock imagery
- Subtle animations with Framer Motion
"""

def enhance_prompt(prompt: str) -> str:
    """Add design context to raw user prompt."""
    return f"""
    User Request: {prompt}
    
    Additional Requirements:
    - Dark mode, premium feel
    - Mobile-responsive
    - Modern 2026 design trends
    - Glassmorphism cards
    - Purple-blue gradient accents
    - Framer Motion animations
    - Production-ready React + Tailwind CSS
    """

def generate_ui(prompt: str, model: str = "gpt-4-turbo-preview") -> dict:
    """
    Core generation function.
    Returns complete UI generation result.
    """
    enhanced = enhance_prompt(prompt)
    
    response = openai.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": enhanced}
        ],
        response_format={"type": "json_object"},
        temperature=0.8,
        max_tokens=4096,
    )
    
    result = json.loads(response.choices[0].message.content)
    result["tokens_used"] = response.usage.total_tokens
    result["model"] = model
    
    return result

def analyze_design(image_url: str) -> dict:
    """
    Analyze uploaded UI screenshot.
    Returns UX audit, accessibility score, improvement suggestions.
    """
    response = openai.chat.completions.create(
        model="gpt-4-vision-preview",
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "text",
                        "text": """Analyze this UI design and respond with JSON:
                        {
                          "ux_score": 0-100,
                          "accessibility_score": 0-100,
                          "conversion_score": 0-100,
                          "color_analysis": {...},
                          "typography_analysis": {...},
                          "spacing_analysis": {...},
                          "hierarchy_analysis": {...},
                          "issues": [{"severity":"high|medium|low","description":"...","fix":"..."}],
                          "strengths": ["..."],
                          "improved_prompt": "Rewritten prompt for UIForge to improve this design"
                        }"""
                    },
                    {"type": "image_url", "image_url": {"url": image_url}}
                ]
            }
        ],
        response_format={"type": "json_object"},
        max_tokens=2000,
    )
    
    return json.loads(response.choices[0].message.content)

def refine_design(original_result: dict, refinement_prompt: str) -> dict:
    """
    Take an existing generation and apply AI refinements.
    """
    context = f"""
    Current design:
    {json.dumps(original_result.get('design_system', {}), indent=2)}
    
    User wants to change: {refinement_prompt}
    
    Apply the changes while keeping the rest of the design consistent.
    Return the complete updated design JSON.
    """
    
    response = openai.chat.completions.create(
        model="gpt-4-turbo-preview",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": context}
        ],
        response_format={"type": "json_object"},
        temperature=0.7,
        max_tokens=4096,
    )
    
    return json.loads(response.choices[0].message.content)
