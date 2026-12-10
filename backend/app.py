from flask import Flask, jsonify


app = Flask(__name__)


@app.get("/")
def home():
    return jsonify(message="CookBot AI Backend is running successfully")


@app.get("/api/test")
def test_api():
    return jsonify(message="CookBot AI API is working")


if __name__ == "__main__":
    app.run(debug=True)
