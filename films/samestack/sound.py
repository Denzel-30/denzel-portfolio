#!/usr/bin/env python3
"""Scores the film: effects on what moves, plus an optional music bed. Times follow T in film.js.

    python3 sound.py <out.mp4> [<music file> <second of the track that lands on the logo> <tempo factor>]

Music: assets/sound/origami.mp3 at 44.19, "Origami" by Scott Buckley, CC-BY 4.0, www.scottbuckley.com.au
(https://www.scottbuckley.com.au/library/origami/). The credit must be visible wherever the film plays with sound.

Needs numpy. Effects (Pixabay licence, free, no credit) go in assets/sound/, which is not committed.
"""
import math, subprocess, sys
from pathlib import Path
import numpy as np

HERE, SR = Path(__file__).parent, 48000
FILM = HERE / "../../public/images/work/samestack/film.mp4"
MARK, TILE, EAT, LINE, ASK, SUM, LOGO, END = 2.0, 2.95, 4.5, 7.0, 11.75, 15.6, 19.0, 23.2


def load(path, *filters):
    cmd = ["ffmpeg", "-v", "error", "-i", str(path), *(["-af", ",".join(filters)] if filters else []), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(cmd, check=True, capture_output=True).stdout, np.float32).reshape(-1, 2).copy()


# file -> second its hit lands, measured
HIT = {"click": 0.052, "pop": 0.122, "key-press": 0.078, "impact-bass-1": 0.07, "riser": 3.036, "whoosh-short": 0.165, "whoosh-cinematic": 2.548}
fx = np.zeros((int(END * SR), 2), np.float32)


def play(name, at, db, pitch=1.0, pan=0.0, *filters):
    """Puts the sound's hit one frame after `at`. pan: -1 left, 1 right."""
    s = load(HERE / f"assets/sound/{name}.mp3", *([f"asetrate=44100*{pitch}"] if pitch != 1 else []), *filters)
    s = s / np.abs(s).max() * 10 ** (db / 20) * [min(1, 1 - pan), min(1, 1 + pan)]
    i = int((at + 1 / 60 - HIT[name] / pitch) * SR)
    s = s[max(0, -i):]; i = max(0, i); n = min(len(s), len(fx) - i)
    fx[i:i + n] += s[:n]


SOFT = "lowpass=f=5200"
TAIL = "afade=t=out:st=0.12:d=1.8:curve=exp"  # the recording stops while still loud
play("whoosh-short", 0.3, -20, 0.62, 0, SOFT)                      # the tools float in
play("whoosh-cinematic", MARK - 0.02, -15, 1.25, 0, "lowpass=f=7000")  # they gather
play("impact-bass-1", MARK + 0.05, -17, 1.1, 0, TAIL)                       # the mark
play("pop", TILE + 0.5, -18, 0.75)                                 # it becomes a tile
for i in range(3):
    play("whoosh-short", TILE + 0.65 + i * 0.13, -25, 0.95 + i * 0.08, -0.5, SOFT)  # messages arrive
    play("pop", EAT + i * 0.42 + 0.44, -14, 0.86 + i * 0.09, 0.15)                  # in goes one, out comes a task
play("whoosh-short", LINE, -20, 0.8, -0.4, SOFT)                   # the inquiry
play("pop", LINE + 0.74, -14, 0.84)
for i in range(4):  # the line reaches each app, as film.js works it out
    hit = LINE + 0.75 + 2.5 * math.acos(1 - 2 * (620 * (i + 1) - 125) / 2480) / math.pi
    play("key-press", hit, -15, 0.9 + i * 0.06)
    play("pop", hit + 0.16, -17, 1.0 + i * 0.1, 0.2)
play("whoosh-short", LINE + 3.75, -19, 0.55, 0, SOFT)              # pull back
play("pop", ASK + 0.62, -16, 0.8, 0.2)                             # the card that waits
play("click", ASK + 2.0, -9, 1.0, 0.15)                            # the click
play("pop", ASK + 2.08, -16, 1.15, 0.15)
play("whoosh-short", SUM - 0.35, -22, 1.0, 0.2, SOFT)
play("pop", SUM - 0.16, -15, 0.9)
for g in range(3):
    play("whoosh-short", SUM + g * 0.8 + 0.1, -23, 0.75 + g * 0.06, (-0.3, 0.3, 0)[g], SOFT)  # each group comes back
    play("pop", SUM + g * 0.8, -15, 0.84 + g * 0.1)
play("riser", LOGO - 0.06, -12, 1.3, 0, "highpass=f=120", "afade=t=out:st=2.34:d=0.5")          # it winds up...
play("impact-bass-1", LOGO, -9, 0.92, 0, TAIL)                              # ...and becomes the logo
play("whoosh-short", LOGO + 1.35, -22, 0.5, 0.1, SOFT)             # the name

mix = fx
if len(sys.argv) > 2:
    factor = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    bed = load(sys.argv[2], f"atempo={factor}")
    start = int((float(sys.argv[3]) / factor - LOGO) * SR)
    assert 0 <= start <= len(bed) - len(fx), "the track does not cover the whole film from there"
    bed = bed[start:start + len(fx)]
    bed = bed / np.sqrt((bed ** 2).mean()) * 10 ** (-21 / 20)
    t = np.arange(len(fx)) / SR
    # Held back, a step up at the mark and the line, a breath before the logo, then full; gone with the picture.
    level = np.interp(t, [0, 0.4, MARK - 0.1, MARK, LINE, LOGO - 0.7, LOGO - 0.1, LOGO, END - 1.3, END], [0, 0.5, 0.5, 0.8, 0.85, 0.85, 0.7, 1.1, 1.0, 0])
    mix = fx + bed * level[:, None]

mix[-int(0.05 * SR):] *= np.linspace(1, 0, int(0.05 * SR))[:, None]
raw = HERE / "assets/sound/mix.f32"
raw.write_bytes(mix.astype(np.float32).tobytes())
src = ["-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", str(raw)]
log = subprocess.run(["ffmpeg", "-hide_banner", *src, "-af", "ebur128", "-f", "null", "-"], check=True, capture_output=True, text=True).stderr
gain = -16 - float(log.rsplit("I:", 1)[1].split()[0])  # one fixed gain to -16 LUFS, so nothing pumps
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(FILM), *src, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                "-af", f"volume={gain}dB,alimiter=limit=0.8:level=false", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", sys.argv[1]], check=True)
print(f"gain {gain:.1f} dB")
