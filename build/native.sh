#!/bin/sh
# Native builds (MSVC) of the checking tools: build/native/shot.exe and gibake.exe.
# Runs at Idle priority on one core (build/lowpri.sh).
set -e
. "$(dirname "$0")/lowpri.sh"
cd "$(dirname "$0")/.."
VS="$("/c/Program Files (x86)/Microsoft Visual Studio/Installer/vswhere.exe" -latest -products '*' -property installationPath)"
ARCH="${ARCH:-$( [ "$PROCESSOR_ARCHITECTURE" = ARM64 ] && echo arm64 || echo x64 )}"
mkdir -p build/native/gb
cat > build/native/build.bat <<BAT
@call "$VS\\VC\\Auxiliary\\Build\\vcvarsall.bat" $ARCH >nul
cl /nologo /utf-8 /O2 /EHsc /std:c++17 /fp:fast /Isrc /Ithird_party src\\scene.cpp src\\render.cpp tools\\shot.cpp /Fobuild\\native\\ /Fe:build\\native\\shot.exe || exit /b 1
cl /nologo /utf-8 /O2 /EHsc /std:c++17 /fp:fast /Isrc /Ithird_party src\\scene.cpp src\\render.cpp tools\\gibake.cpp /Fobuild\\native\\gb\\ /Fe:build\\native\\gibake.exe || exit /b 1
BAT
cmd //c build\\native\\build.bat
