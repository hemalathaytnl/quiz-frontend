@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-21.0.11"
set "PATH=%JAVA_HOME%\bin;%PATH%"
cd /d "%~dp0backend"
"C:\Users\New\tools\maven\bin\mvn.cmd" spring-boot:run
