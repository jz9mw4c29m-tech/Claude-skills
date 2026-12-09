---
name: tiktok-lowpoly
description: Robi pionowe filmy produktowe na TikTok Shop w stylu low-poly / PS1 (chunky piksele, drżące wierzchołki, dithering) — zabawna scenka 3D z polskim lektorem, napisami słowo po słowie i prawdziwym zdjęciem produktu na końcu. Używaj, gdy użytkownik prosi o film "low poly", "pixel 3d", "w stylu PS1", "taki jak z szybą / kreatyną / kubkiem", albo o nowy film produktowy na TikTok Shop w tym stylu.
---

# TikTok Shop: film low-poly (PS1)

Sprawdzone na: kreatyna (nocna siłownia, ~30 s) i kubek termiczny (przystanek zimą, ~33 s). Użytkownik ocenił oba jako „super”. Trzymaj ten poziom detali.

## Zasady treści (obowiązkowe)
- CTA zawsze: **„kliknij w żółty koszyk”** (głos + napis). Nigdy „link w koszyku”.
- Każdy film to **inny koncept, scenka i teksty**. Nie powtarzaj kwestii ani struktury z poprzednich filmów.
- Ton: chwytliwy, potoczny, śmieszny. Wolno lekko przeklinać („kurde”, „do cholery”, „parzę sobie mordy”). Ostrzejsze przekleństwa obcinają zasięgi TikTok Shop.
- Suplementy: tylko oświadczenia zdrowotne zatwierdzone w UE. Kreatyna: „zwiększa wydolność fizyczną przy krótkich, intensywnych ćwiczeniach” + napis „*przy spożyciu 3 g dziennie”. Żadnych obietnic mięśni/sterydów. Nie „czysty monohydrat” (produkt SFD ma taurynę).
- Kubek termiczny: **nie podawaj ceny**. Mów „ogromna promocja”, „kosztuje grosze”, „sprawdź kupony”. Na końcu pokaż prawdziwe zdjęcie produktu.
- Język polski.

## Struktura filmu (~30 s)
1. **Hak** 0–2 s: od razu sytuacja z życia („Ostatnia seria na klatę…”, „Szósta rano. Przystanek. Minus dziesięć.”).
2. **Problem w przesadzie**, śmiesznie (sztanga przygniata, autobus +40 MIN, kawa zamarza w lodową breję).
3. **Gag / cutaway** dosłownie ilustrujący żart z tekstu (zdechły chomik z X na oczach, kubek przewrócony a kawa nie wylewa się, bo zamarzła).
4. **Produkt w scenie 3D**, model low-poly (puszka z etykietą, termos z LCD „68°C”) + konkretna cecha.
5. **Puenta** (koleś robi powtórzenia, autobus dalej nie jedzie, a kawa gorąca; śnieg zasypuje typa w time-lapsie).
6. **CTA** ostatnie ~5 s: przyciemniona scena 3D, karta z prawdziwym zdjęciem produktu (biała, zaokrąglona, czarna ramka), pigułki w Pixelify Sans, żółta pigułka z ikoną koszyka „KLIKNIJ W ŻÓŁTY KOSZYK”.

## Lektor (ElevenLabs)
- `creative_generate_speech`, model `eleven_v4`, `generations_count: 1`. Tagi typu `[annoyed]`, `[tired]`, `[laughs]`, `[sighs]`.
- Głosy: Casper `D8ErlhVOf4GjkEycIO7I` (energiczny), Radek `EddyV9SbH4NOAFUULPyo` (luźny). Zmieniaj między filmami.
- Koszt ~450 kredytów za ~30 s. Przed partią sprawdź `account_get_usage`.
- Z wyniku `creative_get_flow_run_status` weź `words` (bez tokenów `[...]`) → `words.json`; pobierz mp3 z `media[].url` curlem.

## Silnik
Renderer: `low-poly/build.py` z paczki **claude-animation-skills** (zip od użytkownika; `bash kit/setup.sh` raz; three.js + HyperFrames, headless Chrome z WebGL).
Ten skill dodaje:
- `engine/lib.js`: shader PS1 (snap wierzchołków + dither Bayer 4x4), `lam`/`basic`, tekstury rysowane w kodzie (`tex`, `noise`, `ptext` z progowaniem alfy = ostry piksel-tekst), `box`/`cyl`/`grp`, **`person()`**: postać z boxów z biodrami/kolanami/barkami/łokciami/dłońmi i teksturowymi minami (`n, strain, happy, meh, shock, tired, sip`), opcje `tank, wide, cap, beanie, scarf, beard, gloves, zip, sleeveShort`, `sit()`, `resetPose()`, `captions()`, `show()`.
- `engine/mk.py`: składa `scene.html` (render 360x640 → 1080x1920 pixelated, czcionki base64, zdjęcie produktu base64, napisy z grupowaniem słów) + `spec.lowpoly.json` (`hold = total - 4.8`).
- `examples/kreatyna`, `examples/kubek`, `examples/poucher`, `examples/drops`, `examples/protein`, `examples/syrup`: pełne `body.js` + `over.html` jako wzór. Nowsze przykłady mają cienie (`renderer.shadowMap`, światło z `castShadow`, `scene.traverse` ustawiający cast/receive) i miny `angry`, `stuffed`, `zombie`, `sour` (kwaśna mina). `examples/zelki_zmywanie` pokazuje trzymanie przedmiotu w dłoni (`armK`, `holdAt`) i ujęcie, które dojeżdża do trzymanego przedmiotu (`camMix`).
- Gładki, nie-pikselowy wariant tego samego produktu: skill `tiktok-explainer3d`.

### Kroki
```bash
P=<projekt>; mkdir -p $P && cp product.png $P/   # prawdziwe zdjęcie produktu
# vo.mp3 + words.json z ElevenLabs do $P
# napisz $P/body.js (scena: T={} tekstury, M materiały, świat, postacie, renderAt(t) z ujęciami wg czasów słów)
# napisz $P/over.html (dodatkowe pigułki/przypisy; #prod i #cart są w szablonie)
python3 engine/mk.py $P <sekundy_całość> "słowa,na,żółto"          # HOT: słowa bez interpunkcji
cd $P && python3 <kit>/skills/low-poly/build.py spec.lowpoly.json --snap 1,5,10,...   # podgląd PNG
python3 <kit>/skills/low-poly/build.py spec.lowpoly.json                             # render raw.mp4 (~10-15 min)
ffmpeg -i raw.mp4 -i vo.mp3 -map 0:v -map 1:a -c:v libx264 -crf 20 -pix_fmt yuv420p \
  -af "apad,loudnorm=I=-14:TP=-1.5" -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4
```
Całość = długość lektora + ~1,5 s.

### Wzorce w body.js, które działają
- Ujęcia jako `if (t < X) {...} else if ...` z kamerą `setCam(pos, lookAt, fov)` i powolnym dolly/push-in w każdym ujęciu (`lerp` po `rg(t,a,b)`). Cięcia na czasach słów.
- Bogate tło: siłownia (lustro, plakat NO PAIN NO GAIN, neon IRON GYM 24/7, zegar 23:47, okno z nocnym miastem, migająca świetlówka, stojak z hantlami, kettle, bieżnia, ręcznik, bidon, torba); przystanek (bloki z losowo zapalonymi oknami, niebo o świcie, krzyż apteki z „-10°C”, tablica LED z „+40 MIN”, plakat „ZIMA NIE MA LITOŚCI”, znak D-15, latarnie z PointLight, auto pod śniegiem, kosz, drzewa ze śniegiem, opady jako `THREE.Points` size 2).
- Cząsteczki: pot, proszek ze scoopa, para (boxy z malejącą opacity), iskierki wokół produktu, oddech na mrozie.
- Przedmiot w dłoni: `P.handR.getWorldPosition(v)` po `P.g.updateMatrixWorld(true)` i ustawienie obiektu w świecie (nie jako dziecko dłoni).
- Leżenie na ławce: `g.rotation.x = -PI/2`; ręce przy wyciskaniu: `sh.rotation.set(-PI/2,0,-s*a)`, `el.rotation.z = s*a`.
- Postaci, które zasłaniają produkt w zbliżeniu, chowaj (`P.g.visible = false`).
- Tekst na teksturach: canvas ≥ 64 px wysokości na linię LED/termometru, inaczej cyfry się zlewają (06:88).

### Kontrola jakości
Zawsze `--snap` kilku czasów, sklej `ffmpeg ... hstack` i obejrzyj przed pełnym renderem. Sprawdź: produkt w kadrze, kamera nie w środku obiektu, napisy czytelne, CTA kompletne. Po renderze wyciągnij kilka klatek z gotowego mp4.
