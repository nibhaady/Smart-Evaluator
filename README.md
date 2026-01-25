
```markdown
# Smart Evaluator – Automated Subjective Answer Grading

Smart Evaluator is a Python-based system that automates the evaluation of
**subjective (descriptive) answers** using **Natural Language Processing (NLP)**
and **Machine Learning techniques**.

The project aims to reduce manual grading effort by comparing student answers
against reference answers using text similarity metrics and producing
consistent, data-driven scores.

---

## 🔍 Project Overview

Evaluating subjective answers is time-consuming and often inconsistent.
Smart Evaluator addresses this problem by:

- Extracting text from answers (including OCR-based inputs)
- Preprocessing and cleaning textual data
- Converting text into numerical representations
- Measuring semantic similarity between student and model answers
- Scoring answers based on similarity and evaluation metrics

---

## ✨ Key Features

- Automated grading of subjective answers
- NLP-based text preprocessing
- Feature extraction using **TF-IDF**
- Similarity computation using **Cosine Similarity**
- Evaluation using **Precision and Recall**
- Modular and extensible Python pipeline

---

## 🧰 Tech Stack

- **Programming Language:** Python  
- **Core Concepts:** NLP, Machine Learning  
- **Techniques Used:**
  - Text preprocessing
  - TF-IDF vectorization
  - Cosine similarity
  - Model evaluation using precision and recall
- **Optional Components:** OCR for text extraction from scanned answers

---

## 🗂️ Project Structure


## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/nibhaady/Smart-Evaluator.git
   cd Smart-Evaluator
````

2. **Create a virtual environment**

   ```bash
   python -m venv venv
   source venv/bin/activate   # macOS/Linux
   venv\Scripts\activate      # Windows
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Run the evaluator**

   ```bash
   python src/evaluator.py
   ```

---

## 🧠 Methodology

1. **Text Extraction**

   * Extracts answer text (direct input or OCR-based text)

2. **Preprocessing**

   * Tokenization
   * Stop-word removal
   * Text normalization

3. **Feature Extraction**

   * TF-IDF vectorization of student and reference answers

4. **Similarity Measurement**

   * Cosine similarity to measure semantic closeness

5. **Evaluation**

   * Uses precision and recall to analyze scoring effectiveness

---

## 📊 Output

The system produces:

* Similarity scores between student and reference answers
* Automated grading results
* Evaluation metrics for performance analysis

---

## 🚀 Future Improvements

* Improve OCR accuracy for handwritten responses
* Support larger datasets and batch evaluation
* Experiment with advanced similarity techniques
* Add visualization for score analysis


```
