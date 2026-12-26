#!/bin/sh
# Собирает index.html из папки src
cd "$(dirname "$0")/src" && cat 00_head.html 01_core.js 02_shaders.js 03_world.js 03b_sites.js 04_models.js 04a_kit.js 04b_hand.js 04c_more.js 04d_tools.js 04e_camp.js 04f_kiosk.js 04g_crew.js 04k_crew3.js 04h_rig.js 04i_ch2.js 04j_ch3.js 05_audio.js 06_game.js 06a_day.js 06b_more.js 06c_boost.js 06e_crew.js 06f_rig.js 06g_ch2.js 06h_ch3.js 06i_ch3b.js 06j_sync.js 06d_book.js 07_render.js 08_ui.js 08a_help.js 08b_shop.js 08c_dev.js 08d_photo.js 08e_chap.js 09_trailer.js 09b_ident.js 09c_travel.js 09d_hint.js 09e_moon.js 10_main.js > ../index.html
