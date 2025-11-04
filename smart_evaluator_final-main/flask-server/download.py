import pyrebase
import os
from pdftest import *
#from firebase import *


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
dir='E:/Smart-evaluator/smart_evaluator_final/Handwritten/'
def downloadFile():
    firebase_storage=pyrebase.initialize_app(config)
    storage = firebase_storage.storage()
    all_files=storage.list_files()
    for file in all_files:
        try:
            #split_val=file.name.split('.')
            path='E:/Smart-evaluator/smart_evaluator_final/Handwritten/'+file.name
            if os.path.exists(path):
                continue
            else:
                print(file.name)
                file.download_to_filename(dir+file.name)
                convertHandwritten()
                
                
        except:
            
            print("Warning")
            
#downloadFile()