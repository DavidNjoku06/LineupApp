from flask import Flask, render_template, request, jsonify
import json

app = Flask(__name__)
DATA_FILE = "lineup_data.json"

def load_data():
    with open(DATA_FILE, "r") as f:
        return json.load(f)

def save_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2)

@app.route("/")
def index():
    data = load_data()
    formations = list(data["lineups"].keys())
    return render_template("index.html", formations=formations)

@app.route("/get-lineup/<formation>")
def get_lineup(formation):
    data = load_data()
    lineup = data["lineups"].get(formation, [])
    return jsonify(lineup)

@app.route("/save-lineup", methods=["POST"])
def save_lineup():
    data = request.get_json()
    formation = data["formation"]
    lineup = data["lineup"]

    all_data = load_data()
    all_data["lineups"][formation] = lineup
    save_data(all_data)

    return jsonify({"status": "success", "message": f"Lineup saved for {formation}!"})

if __name__ == "__main__":
    app.run(debug=True)
