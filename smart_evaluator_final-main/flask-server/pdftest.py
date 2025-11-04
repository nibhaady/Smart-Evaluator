import fitz
import pythoncom
from similarity import *

from PIL import Image
from VisionApi_test import *
# from reportlab.lib.pagesizes import LETTER  
# from reportlab.lib.units import inch 
from docx import Document
import docx
from docx2pdf import convert
import os


HandwrittenFile='E:/Smart-evaluator/smart_evaluator_final/Handwritten'
# Path of the PDF file
def convertHandwritten():
    for file_name in os.listdir(HandwrittenFile):#traverse through each file in handwritten
        #print(file_name)
        path=r"E:/Smart-evaluator/smart_evaluator_final/Pdf files/"+file_name
        if os.path.exists(path):#check if the file already exists in Pdf files
            continue
    
        else:
            input_file = r"E:/Smart-evaluator/smart_evaluator_final/Handwritten/"+file_name
 
        
            file_handle = fitz.open(input_file)
        # split name to customize the name
            split_val=file_name.split('.')
            name=split_val[0]
    

        # Opening the PDF file and creating a handle for it
            document = docx.Document()

            for page in file_handle:
                page_img = page.get_pixmap()#send page as png format
                page_img.save('E:/Smart-evaluator/smart_evaluator_final/Images/PDF_page.png')
                file=r"E:/Smart-evaluator/smart_evaluator_final/Images/PDF_page.png"
                document.add_paragraph(extract(file))#call api function

        #save the doc file
            document.save('E:/Smart-evaluator/smart_evaluator_final/Doc files/'+name+'.docx')
            pythoncom.CoInitialize()
        #convert the doc to pdf
            convert("E:/Smart-evaluator/smart_evaluator_final/Doc files/"+name+".docx","E:/Smart-evaluator/smart_evaluator_final/Pdf files/"+name+".pdf")
            Similarity()

