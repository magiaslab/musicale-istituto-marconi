from pypdf import PdfReader

reader = PdfReader("Regolamento-dei-percorsi-ad-indirizzo-musicale-ai-sensi-del-DI-176-2022.pdf")
text = ""
for page in reader.pages:
    text += page.extract_text() + "\n"

with open("pdf_content.txt", "w", encoding="utf-8") as f:
    f.write(text)
