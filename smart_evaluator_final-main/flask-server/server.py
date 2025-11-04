from flask import Flask,jsonify
from download import *
from downloadMain import *

app = Flask(__name__)

@app.route('/data')
def data():
    returning_data=downloadFile()
    return jsonify(returning_data)

# @app.route('/upload')
# def upload():
#     returning_data=downloadMainFile()
#     return jsonify(returning_data)

    
    

if __name__ == '__main__':
    app.run(debug=True)