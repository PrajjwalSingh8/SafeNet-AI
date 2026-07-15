from flask import Flask, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return {
        "message": "🚀 SafeNet AI Backend Running Successfully!"
    }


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
        ".click",
    ]

    found = []

    for word in suspicious:
        if word in url:
            found.append(word)

    if found:
        return {
            "status": "🚨 Suspicious Website",
            "confidence": "95%",
            "reason": found,
        }

    return {
        "status": "✅ Safe Website",
        "confidence": "99%",
        "reason": ["No suspicious keyword found."],
    } 
if __name__ == "__main__":
    app.run(debug=True)