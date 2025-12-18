from flask import Flask, render_template, request, jsonify
import json, os
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'static/uploads'

# Load furniture data
with open("furniture_data.json", "r") as f:
    furniture_data = json.load(f)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_image():
    file = request.files['roomImage']
    budget = int(request.form['budget'])
    if not os.path.exists(app.config['UPLOAD_FOLDER']):
        os.makedirs(app.config['UPLOAD_FOLDER'])

    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)

    filtered_items = [item for item in furniture_data if item['price'] <= budget]

    return jsonify({'imagePath': filepath, 'items': filtered_items})

# Simple chatbot route (rule-based)
@app.route('/chat', methods=['POST'])
def chat():
    msg = request.json['message'].lower()
    if "style" in msg:
        reply = "We have Modern, Minimal, and Bohemian styles. Which one do you prefer?"
    elif "budget" in msg:
        reply = "Please enter your budget in ₹ so we can suggest furniture within that range."
    else:
        reply = "Hi! I can help you choose furniture and place it in your room. Ask me about style or budget."
    return jsonify({'reply': reply})

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000, debug=True)
