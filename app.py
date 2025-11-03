from flask import Flask, jsonify, render_template
import requests
import time

app = Flask(__name__)

API_KEY = "d40skv9r01qhkm8alqngd40skv9r01qhkm8alqo0"
STOCKS = ["AAPL", "TSLA", "MSFT", "GOOGL", "AMZN"]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/stocks")
def get_stocks():
    results = []
    for symbol in STOCKS:
        try:
            url = f"https://finnhub.io/api/v1/quote?symbol={symbol}&token={API_KEY}"
            response = requests.get(url, timeout=5)
            data = response.json()

            if "c" not in data or data["c"] is None:
                raise ValueError(f"No data for {symbol}")

            results.append({
                "symbol": symbol,
                "current": data["c"],
                "prev_close": data.get("pc", 0),
                "change": data.get("d", 0),
                "percent": data.get("dp", 0),
                "timestamp": int(time.time())
            })
        except Exception as e:
            print(f"Error fetching {symbol}: {e}")
            results.append({
                "symbol": symbol,
                "current": None,
                "prev_close": None,
                "change": None,
                "percent": None,
                "error": str(e)
            })

    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)
