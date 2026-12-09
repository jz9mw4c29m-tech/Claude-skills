---
name: tiktok-explainer3d
description: Robi pionowe filmy produktowe na TikTok Shop w stylu gładkich animacji 3D-wyjaśniaczy („jak to działa w środku”, makro, slow-mo, przekroje ciała, odnośniki z kreską i etykietą). Polski lektor, napisy słowo po słowie, prawdziwe zdjęcie produktu na końcu. Używaj, gdy użytkownik prosi o film „3D explainer”, „w stylu zach films / zack d films”, „jak to działa w środku”, „animacja 3D gładka”, albo o drugi, nie-pikselowy wariant filmu produktowego.
---

# TikTok Shop: film 3D-wyjaśniacz (gładkie 3D)

Gatunek: gładkie, czyste animacje 3D „co się dzieje w środku”. Bierzemy tylko gatunek. Nie kopiujemy logo, intro, postaci ani nazw żadnego kanału.
Sprawdzone na 4 produktach (saszetki Poucher, Drops 50 ml, białko OstroVit, Syrup Zero). Przykłady pełnych `body.js` + `over.html` są w `examples/`.

## Zasady treści (te same co w `tiktok-lowpoly`)
- CTA zawsze **„kliknij w żółty koszyk”** (głos + napis). Nigdy „link w koszyku”.
- Każdy film to inny koncept i inne teksty.
- Ton potoczny, śmieszny, lekkie przekleństwa OK.
- Suplementy: tylko oświadczenia zdrowotne zatwierdzone w UE.
  - Białko: „Białko przyczynia się do wzrostu masy mięśniowej” + przypis.
  - Kofeina: żadnych obietnic energii ani skupienia.
- Na końcu prawdziwe zdjęcie produktu.

## Struktura (~32–38 s)
1. **Hak makro**: ekstremalne zbliżenie zjawiska, np. kropla formuje się na kroplomierzu albo proszek spada ze scoopa.
2. **Slow-mo / wnętrze**: krater i korona kropli, grudki rozpuszczają się w łańcuchy, syrop opada smugami.
3. **Przekrój / podróż**: przezroczyste ciało, przełyk, żołądek, enzymy tną łańcuchy, naczynie z krwinkami, włókna mięśnia rosną.
4. **Bohater-produkt**: obrót na studyjnym podłożu, odnośniki z kreską („420 ml”, „ZERO CUKRU”), linijka skali.
5. **Zastosowania**: 3–4 obiekty w rzędzie, produkt podskakuje nad każdym.
6. **Lineup smaków**, potem **CTA**: przyciemnienie, karta ze zdjęciem, pigułki, żółty koszyk.

Każda scena stoi w innym miejscu świata (x = 0, 10, 20, …). Kamera tnie między nimi. Przełączaj `group.visible` per ujęcie, żeby nic nie wchodziło w kadr.

## Silnik
- `engine/zlib.js`: three.js z MeshStandardMaterial + RoomEnvironment (PMREM), cienie PCF, render 720x1280 z antyaliasingiem.
  - `studio(bg, floor, keyI)` zwraca `{hemi,key,rim,floor}`: key z cieniem, rim, okrągła podłoga r = 30 i mgła.
  - Materiały: `std`, `glassM`, `basicM`; tekstury `tex(w,h,draw)` i `imgTex('prodraw')` (zdjęcie produktu jako tekstura).
  - Bryły: `rbox, box, cyl, sph, cap, tor, lathe, grp`; `human()` to gładki manekin.
  - Kamera i UI: `setCam(pos, look, fov)`; `partSet(n, geo, m)` dla cząsteczek; `callout(id, a, Vector3, dx, dy)` to odnośnik HTML przypięty do punktu 3D; `show(id,a,dy,sc)`; `scr(v)`; `captions(t)`.
  - Easingi: `eo`, `eio`, `smooth`, `rg`, `lerp`.
- `engine/zmk.py <dir> <total> "hot,słowa"`: składa `scene.html` + `spec.lowpoly.json` z `body.js`, `over.html`, `words.json`, `product.png`. Czcionki bierze z `../tiktok-lowpoly/engine/fonts`.
- `engine/render.sh <dir> <abs out.mp4>`: render przez `low-poly/build.py` z paczki claude-animation-skills (`KIT=...`), potem mux z `vo.mp3` i loudnorm. Na końcu dopisuje `MUXED` do `build.log`.
- Render trwa ok. 45 min na film. Odpalaj filmy równolegle w tle i czekaj na `MUXED`.

### Kroki
```bash
export KIT=<claude-animation-skills>; E=skills/tiktok-explainer3d/engine
P=<projekt>; mkdir -p $P && cp product.png vo.mp3 words.json $P/   # lektor jak w tiktok-lowpoly
# napisz $P/body.js i $P/over.html (wzór: examples/*)
python3 $E/zmk.py $P <sekundy> "słowa,na,żółto"
(cd $P && python3 $KIT/skills/low-poly/build.py spec.lowpoly.json --snap 1,4,8,12,...)   # podgląd
$E/render.sh $P $PWD/out.mp4
```

### Pułapki (naprawione w przykładach)
- Podłoga ma promień 30. Sceny od x ≥ 30 wymagają `S.floor.scale.setScalar(3 lub 4)`, inaczej widać krawędź.
- Mgła: jeśli ujęcie zmienia `scene.fog.near/far`, resetuj je w każdej klatce na początku `renderAt`.
- Grudki i bloby: SphereGeometry z przesunięciem wierzchołków szumem, nie losowe „kolce”.
- Odnośniki nie mogą zasłaniać napisów (y > ~1300 px). Ustawiaj `dy` ujemne, etykiety nad obiektem.
- Tekstura etykiety z prawdziwego zdjęcia: przytnij `repeat`/`offset` do samej etykiety (np. `.5,.907` / `.244,.058`).
- Przypisy prawne (`#tfoot`) trzymaj w `over.html`, mały tekst nad CTA.

### Kontrola jakości
Przed renderem: `--snap` co 3–4 s i obejrzyj. Po renderze: `ffmpeg -i out.mp4 -vf "fps=1/3,scale=216:384,tile=6x2" -frames:v 1 sheet.png`. Sprawdź:
- produkt w kadrze, bez krawędzi podłogi i zabłąkanych obiektów;
- napisy czytelne, CTA kompletne.
