# Daymark

A countdown to the day you are home again in Bangladesh.

A red sun over a green river, a nouka with its majhi, a village house with the family cooking, a kid with a kite, and a plane flying home. The days are counted in Bangla, with English below. The scene changes by itself and never repeats in the same order.

## Use it

Open **[surjo11.github.io/daymark](https://surjo11.github.io/daymark/)** on a phone or computer.

1. Pick the day you go home.
2. Add a short note if you like, and press **Start counting**.
3. Press **Play sound** for the music.

To change something later, press **Change date or note**.

The date and note are saved only in your own browser. Nothing is sent anywhere. Each browser or phone needs its own date.

## Files

| File | What it is |
|---|---|
| `index.html` | The words and the date box |
| `style.css` | Colours, sizes and the phone layout |
| `script.js` | The river scene, the movement, the countdown and the sound |
| `music/` | Six tunes, downloaded only when someone presses **Play sound** |
| `fonts/` | The Bangla and English letters |

## Run it yourself

There is no build step. Put this folder on any static host. To try it on your own computer, run `python3 -m http.server` in the folder and open `http://localhost:8000`. If you open `index.html` with a double click, the page works but the music does not, because browsers do not let a local file load other files.

## Credits

- Letters: Tiro Bangla, The Indigo Project Authors, SIL Open Font License 1.1 ([license](fonts/OFL.txt))
- Flute, reeds and plucked strings: FluidR3 GM by Frank Wen, MIT ([license](music/fluidr3-gm-MIT.txt))
- Tabla by dio_333 and crow by davidworksonline, CC0, via Sonic Pi
- River by Gluckose and birds by kvgarlic, CC0, and crickets by Lisa Redfern, public domain, via Blanket
- Melodies written for Daymark
