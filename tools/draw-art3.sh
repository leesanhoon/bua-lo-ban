#!/bin/bash
# Tranh cho bản làm đẹp (chân dung hội thoại, tư thế Minh, tranh 3 kết thúc). Gemini web, bỏ qua file đã có.
OUT=~/projects/bua-lo-ban/design/raw
mkdir -p "$OUT"
STYLE="hand-painted digital illustration, muted desaturated colors, dark teal shadows and warm sepia highlights, fine painterly detail, eerie quiet atmosphere"
SP="$STYLE, centered, isolated on a flat pure white background, no ground shadow, no text, no border"
MINH="a thin Vietnamese man around 32 years old in 1998, short messy black hair, tired worried face, faded light grey-beige short-sleeve collared shirt tucked into dark brown trousers with a brown belt, worn plastic sandals"
END="wide 16:9 cinematic horror game ending illustration, $STYLE, no text, no letters, no watermark, no UI"
gen(){ [ -f "$OUT/$1.png" ] && return; (cd ~/douyin-vi && . .venv/bin/activate && python gen_image.py "$2" "$OUT/$1.png"); ls -la "$OUT/$1.png" 2>/dev/null; }

gen por_minh "Head and shoulders portrait of $MINH, three-quarter view facing right, lit from below-right by warm oil lamp light, the rest in deep shadow, $SP"
gen minh_crouch "Full body character sprite for a 2D side-scrolling horror adventure game: $MINH, crouching down on one knee in exact side profile view facing right, reaching his right hand forward toward the ground as if picking something up, holding an old brass hurricane oil lamp in his left hand close to his body, $SP"
gen end_bay "$END. A broken wooden carpenter ruler snapped in two floating on a black river at night under a blood-red moon, ripples spreading, the silhouette of an old carpenter standing on the far bank in mist, ominous"
gen end_o "$END. A lonely old traditional Vietnamese wooden house (nha ruong) seen from the courtyard years later, a single man in his sixties kneeling at the ancestral altar inside lit by one oil lamp through the open doors, incense smoke, melancholy, quiet, moonlit"
gen end_tra "$END. Dawn at a wooden river landing in rural Vietnam: a single small paper lantern floating away on calm misty water toward the pale golden sunrise, three incense sticks burning at the end of the jetty, a cloth pouch and a box of carpenter tools resting on the planks, peaceful, released, soft warm light"
echo DONE
