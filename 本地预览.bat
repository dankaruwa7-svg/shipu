@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动本地预览：http://localhost:8765/
echo 关闭本窗口即可停止服务。
start "" /min cmd /c "timeout /t 2 >nul & start http://localhost:8765/"
python -m http.server 8765
