import os
import pdfplumber
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.corpus import wordnet
import pyrebase
import firebase_admin
from firebase_admin import firestore
from firebase_admin import credentials

# nltk.download('stopwords')
# nltk.download('wordnet')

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
cred = credentials.Certificate('serviceAccoutKey.json')
app = firebase_admin.initialize_app(cred)
database = firestore.client()


# Function to extract question-answer pairs from a PDF file
def extract_questions_from_pdf(pdf_path):
    # Open the PDF file
    with pdfplumber.open(pdf_path) as pdf:
        # Get all pages
        pages = pdf.pages
        answer_sheet = ""
        # Iterate through all pages
        for page in pages:
            # Extract text from the page
            text = page.extract_text()
            # Split text into lines
            lines = text.split("\n")
            # Add each line to the answer sheet string
            for line in lines:
                answer_sheet += line + " "

        # Define a regex pattern to match lines with format "number. answer"
        pattern = re.compile(r"(\d+)\.\s*([^1-9]+)")

        # Find all matches in the given answer sheet
        matches = pattern.findall(answer_sheet)

        # Create a dictionary using the matched number and answer pairs
        answer_dict = {number: answer for number, answer in matches}

        return answer_dict
def extract_keywords_from_text(text):
    # Text preprocessing
    text = text.lower()
    words = nltk.word_tokenize(text)
    words = [word for word in words if word.isalpha()]
    stop_words = set(stopwords.words('english'))
    words = [word for word in words if not word in stop_words]
    lemmatizer = WordNetLemmatizer()
    words = [lemmatizer.lemmatize(word) for word in words]
    text = " ".join(words)

    # Get synonyms of words in the text
    synonyms = []
    for word in words:
        word_synonyms = []
        for syn in wordnet.synsets(word):
            for lemma in syn.lemmas():
                word_synonyms.append(lemma.name())
        word_synonyms = list(set(word_synonyms))
        synonyms.append(word_synonyms)

    # Flatten the list of synonyms
    synonyms = [synonym for sublist in synonyms for synonym in sublist]

    # Combine original words and synonyms
    words += synonyms

    # Get TF-IDF vectors of keywords
    tfidf_vectorizer = TfidfVectorizer()
    tfidf_matrix = tfidf_vectorizer.fit_transform([text])
    feature_names = tfidf_vectorizer.get_feature_names_out()

    # Only keep keywords and their synonyms
    filtered_feature_names = []
    for feature_name in feature_names:
        for word in words:
            if word in feature_name:
                filtered_feature_names.append(feature_name)
                break

    return filtered_feature_names
# def extract_keywords_from_text(text):
#     # Text preprocessing
#     text = text.lower()
#     words = nltk.word_tokenize(text)
#     words = [word for word in words if word.isalpha()]
#     stop_words = set(stopwords.words('english'))
#     words = [word for word in words if not word in stop_words]
#     lemmatizer = WordNetLemmatizer()
#     words = [lemmatizer.lemmatize(word) for word in words]
#     text = " ".join(words)

#     tfidf_vectorizer = TfidfVectorizer()
#     tfidf_matrix = tfidf_vectorizer.fit_transform([text])
#     feature_names = tfidf_vectorizer.get_feature_names_out()
#     return feature_names
#def Similarity():
def calculate_cosine_similarity(student_path, teacher_path):
    student_answers = extract_questions_from_pdf(student_path)
    teacher_answers = extract_questions_from_pdf(teacher_path)
    
    if len(student_answers) != len(teacher_answers):
        print("Warning: The number of questions in the student and teacher PDFs do not match.")
    
    similarities = {}

    for answer_number, student_answer in student_answers.items():
        teacher_answer = teacher_answers[answer_number]
        student_keywords = extract_keywords_from_text(student_answer)
        teacher_keywords = extract_keywords_from_text(teacher_answer)
        vectorizer = TfidfVectorizer()
        corpus = [' '.join(student_keywords), ' '.join(teacher_keywords)]
        X = vectorizer.fit_transform(corpus)
        cos_sim = cosine_similarity(X)[0][1]
        similarities[answer_number] = cos_sim
    # print(similarities)
    marks = {}

    for ans_num, sim in similarities.items():
        marks[ans_num] = min(int((sim * 5 + 0.1) * 10), 10)
      
    return similarities, marks

def Similarity():
    import os
    # firebase=pyrebase.initialize_app(config)
    # database=firebase.database()
    
    
    students_folder = 'E:/Smart-evaluator/smart_evaluator_final/Pdf files'
    teacher_folder = 'E:/Smart-evaluator/smart_evaluator_final/Handwritten/Teacher'

    for file in os.listdir(teacher_folder):
        if file.endswith('.pdf'):
            teacher_file=os.path.join(teacher_folder,file)
            #print(teacher_file)
            break
            
    
    for student_file in os.listdir(students_folder):
        dict1={}
        name=student_file.split('.')[0]
        dict1["Name"]=name
        if student_file.endswith('.pdf'):
            student_path = os.path.join(students_folder, student_file)
            similarities, marks = calculate_cosine_similarity(student_path, teacher_file)   
            for ans_num in similarities.keys():
                sim = similarities[ans_num]
                mark = marks[ans_num]
                # print("Student: {}, Question {}: similarity={:.2f}, marks={}".format(student_file, ans_num, sim, mark))
                dict1['Question'+ans_num] =mark
                dict1['Similarity'+ans_num]=sim
            # print("Total marks for {}: {}".format(student_file, sum(marks.values())))
            dict1['Total']=sum(marks.values())
            #print(dict1)
            # print("Total marks for {}: {}".format(student_file, sum(marks)))  
            #here dict1["Total"]=sum(marks)
            print(type(dict1))
            doc_ref = database.collection('Students').document(name)
            doc=doc_ref.get()
            if doc.exists:
                print("Entry already exists")
                continue
            else:
            #database.child("Students").child(name).set(dict1)
                doc=database.collection('Students').document(name)
                doc.set(dict1)
                print("Updated in firebase")
# Similarity()


