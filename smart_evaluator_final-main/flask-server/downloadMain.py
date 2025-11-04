import pyrebase
import os

config = {
  'apiKey': "AIzaSyDEaOMUL3_9OA4NrkmMM4wgLVfjSPlRuMg",
  'authDomain': "subjective-answer-evalua-89860.firebaseapp.com",
  'projectId': "subjective-answer-evalua-89860",
  'storageBucket': "subjective-answer-evalua-89860.appspot.com",
  'databaseURL': "https://subjective-answer-evalua-89860-default-rtdb.asia-southeast1.firebasedatabase.app",
  'messagingSenderId': "365576141155",
  'appId': "1:365576141155:web:a67f6d778661a3669ffb56",
  'serviceAccount':"serviceAccoutKey.json"
}
dir=r'E:/Smart-evaluator/smart_evaluator_final/'
def downloadMainFile():
    firebase_storage=pyrebase.initialize_app(config)
    storage = firebase_storage.storage()
    all=storage.list_files()
    for file in all:
        print(file.name)
        file.download_to_filename(dir+file.name)