@echo off
echo Starting local server...
echo Opening browser at http://localhost:800
start http://localhost:800
python -m http.server 800
pause
