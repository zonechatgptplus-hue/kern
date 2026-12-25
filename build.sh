#!/bin/sh
# Собирает index.html из папки src
cd "$(dirname "$0")/src" && cat 00_head.html 01_core.js 02_shaders.js 03_world.js 04_models.js 04a_kit.js 04b_hand.js 04c_more.js 04d_tools.js 05_audio.js 06_game.js 06b_more.js 07_render.js 08_ui.js 08b_shop.js 08c_dev.js 09_trailer.js 09b_ident.js 10_main.js > ../index.html
