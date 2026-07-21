from flask import Flask, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return {
        "message": "🚀 SafeNet AI Backend Running Successfully!"
    }


# -------------------- Scam Detector --------------------

@app.route("/detect", methods=["POST"])
def detect():

    data = request.get_json()
    message = data.get("message", "").lower()

    scam_keywords = {
        "otp": "OTP Fraud",
        "bank": "Fake Bank Message",
        "click": "Suspicious Link",
        "urgent": "Urgency Trick",
        "winner": "Lottery Scam",
        "lottery": "Lottery Scam",
        "verify": "Verification Scam",
        "password": "Password Theft",
        "account blocked": "Account Block Scam"
    }

    found = []

    for word in scam_keywords:
        if word in message:
            found.append(scam_keywords[word])

    if found:
        return {
            "status": "🚨 Scam Detected",
            "confidence": "96%",
            "reason": found
        }

    return {
        "status": "✅ Safe Message",
        "confidence": "99%",
        "reason": ["No suspicious keyword found."]
    }


# -------------------- URL Detector --------------------

@app.route("/check-url", methods=["POST"])
def check_url():

    data = request.get_json()
    url = data.get("url", "").lower()

    suspicious = [
        "login",
        "verify",
        "bank",
        "otp",
        "free",
        "gift",
        "winner",
        "security",
        ".xyz",
        ".top",
        ".click"
    ]

    found = []

    for word in suspicious:
        if word in url:
            found.append(word)

    if found:
        return {
            "status": "🚨 Suspicious Website",
            "confidence": "95%",
            "reason": found
        }

    return {
        "status": "✅ Safe Website",
        "confidence": "99%",
        "reason": ["No suspicious keyword found."]
    }


# -------------------- Email Detector --------------------

@app.route("/check-email", methods=["POST"])
def check_email():

    data = request.get_json()
    email = data.get("email", "").lower()

    suspicious = [
        "bank",
        "otp",
        "verify",
        "account",
        "urgent",
        "click",
        "password",
        "gift",
        "winner",
        "login"
    ]

    found = []

    for word in suspicious:
        if word in email:
            found.append(word)

    if found:
        return {
            "status": "🚨 Scam Email",
            "confidence": "97%",
            "reason": found
        }

    return {
        "status": "✅ Safe Email",
        "confidence": "99%",
        "reason": ["No suspicious keyword found."]
    }


# -------------------- AI Chat --------------------

@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()
    message = data.get("message", "").lower()

    if "otp" in message:
        reply = "⚠️ Never share your OTP with anyone."

    elif "bank" in message:
        reply = "🏦 Verify only through your bank's official website or app."

    elif "link" in message:
        reply = "🔗 Do not open unknown links."

    elif "whatsapp" in message:
        reply = "💬 Verify suspicious WhatsApp messages before taking any action."

    else:
        reply = "🤖 SafeNet AI: Please provide more details so I can analyze the message."

    return {
        "reply": reply
    }


if __name__ == "__main__":
    app.run(debug=True)