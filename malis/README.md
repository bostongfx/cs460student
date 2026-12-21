# MALIS — malaria annotation tool

Open it: <https://serink123.github.io/cs460student/malis/>

A web app for microscope photos of thin blood smears: a YOLO model suggests boxes around parasites, white
blood cells and artifacts, you correct them, and export the labels as YOLO TXT or JSON. The model runs in the
browser (ONNX Runtime Web), so no server is needed and photos never leave your computer.

This folder is the built site. The source code, the model training and the documentation are in
<https://github.com/serink123/malaria-detection-cs460>.

AI predictions are suggestions for human review, not validated malaria diagnoses.
