@echo off
echo Starting local web server for Tech Timeline...
echo This keeps the events.json working! Keep this window open.
start http://localhost:8000/index.html
python -m http.server 8000
