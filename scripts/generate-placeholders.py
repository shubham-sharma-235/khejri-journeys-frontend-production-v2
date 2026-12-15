#!/usr/bin/env python3
"""
Generates art-directed DEVELOPMENT PLACEHOLDER images for every slot in
src/data/image-manifest.json.

These are stylised illustrations in the Khejri Journeys palette, labelled
"Placeholder" in the corner, so layouts can be judged before licensed
photography arrives. Replace each file with a real photograph at the same
path (same aspect ratio) and set `placeholder: false` in the manifest.

Usage:  python3 scripts/generate-placeholders.py [--only key1,key2] [--no-label]
Requires: Pillow, numpy
"""
from __future__ import annotations

import argparse
import json
import math
import os
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "src" / "data" / "image-manifest.json"
PUBLIC = ROOT / "public"

MOODS = {
    "golden": dict(top="#d6b489", bottom="#f4e6c9", sun="#fff3da", layers=["#cfa57a", "#a97b56", "#7a5640", "#47352a"], accent="#56634c", water="#c7b18f"),
    "warm":   dict(top="#dcc2a3", bottom="#f6ecdb", sun="#fff6e8", layers=["#cfae8c", "#a8825f", "#755640", "#433326"], accent="#56634c", water="#c9b9a0"),
    "dusk":   dict(top="#595a72", bottom="#e3ad8c", sun="#f8d9b8", layers=["#9a7a7a", "#6b5258", "#463641", "#2a2229"], accent="#c98a5e", water="#8f7f86"),
    "dawn":   dict(top="#b5c0c4", bottom="#f2dfcc", sun="#fff4e6", layers=["#b3b8aa", "#8b9683", "#5f6b56", "#344536"], accent="#d9a77c", water="#c9cdc4"),
    "day":    dict(top="#a7bfc8", bottom="#eaeee3", sun="#ffffff", layers=["#bcc6ad", "#8f9e80", "#5f6f52", "#344536"], accent="#b9825a", water="#9fb5b4"),
    "rose":   dict(top="#e3b4a2", bottom="#f7e6da", sun="#fff3ea", layers=["#d8a18c", "#b77a66", "#82533f", "#4d3128"], accent="#56634c", water="#d2b2a5"),
    "night":  dict(top="#1d262c", bottom="#4d4a55", sun="#ece4cb", layers=["#4a4b52", "#34363d", "#24262b", "#151719"], accent="#f0c27c", water="#2f3640"),
}

BLUES = ["#5f8299", "#7d9fb2", "#a6bccb", "#4b6a80", "#8fb0c2", "#6d8fa5"]
FABRIC = ["#56634c", "#34506b", "#a65e43", "#8b6b3e", "#344536"]


def hex2rgb(h):
    if isinstance(h, tuple):
        return h
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def mix(a, b, t):
    a, b = hex2rgb(a), hex2rgb(b)
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def gradient(W, H, top, bottom, horizon=1.0):
    t = np.clip(np.linspace(0, 1, H) / horizon, 0, 1)[:, None]
    a, b = np.array(hex2rgb(top)), np.array(hex2rgb(bottom))
    arr = (a + (b - a) * t[..., None]) * np.ones((1, W, 1))
    return Image.fromarray(arr.astype("uint8"), "RGB")


def glow(img, cx, cy, r, color, strength=0.55):
    W, H = img.size
    yy, xx = np.mgrid[0:H, 0:W]
    d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r
    a = np.clip(1 - d, 0, 1) ** 2 * strength
    base = np.asarray(img).astype(float)
    c = np.array(hex2rgb(color), float)
    out = base + (c - base) * a[..., None]
    return Image.fromarray(out.clip(0, 255).astype("uint8"), "RGB")


def ridge_points(W, base, amp, rng, freq=3.0, steps=160):
    phase = [rng.uniform(0, 6.28) for _ in range(3)]
    pts = []
    for i in range(steps + 1):
        x = W * i / steps
        u = i / steps
        y = base - amp * (0.55 * math.sin(u * freq * 3.1 + phase[0]) + 0.3 * math.sin(u * freq * 7.3 + phase[1]) + 0.15 * math.sin(u * freq * 13.1 + phase[2]))
        pts.append((x, y))
    return pts


def ridge(d, W, H, base, amp, color, rng, freq=3.0):
    pts = ridge_points(W, base, amp, rng, freq)
    d.polygon(pts + [(W, H), (0, H)], fill=color)
    return pts


def chhatri(d, cx, base, w, color):
    h = w * 0.9
    d.rectangle([cx - w * 0.45, base - h * 0.55, cx + w * 0.45, base], fill=color)
    d.pieslice([cx - w / 2, base - h * 1.05, cx + w / 2, base - h * 0.15], 180, 360, fill=color)
    d.polygon([(cx - w * 0.06, base - h * 0.95), (cx, base - h * 1.25), (cx + w * 0.06, base - h * 0.95)], fill=color)


def onion_dome(d, cx, base, w, h, color):
    d.ellipse([cx - w / 2, base - h * 0.95, cx + w / 2, base - h * 0.05], fill=color)
    d.rectangle([cx - w / 2, base - h * 0.5, cx + w / 2, base], fill=color)
    d.polygon([(cx - w * 0.2, base - h * 0.85), (cx, base - h * 1.35), (cx + w * 0.2, base - h * 0.85)], fill=color)
    d.line([(cx, base - h * 1.35), (cx, base - h * 1.55)], fill=color, width=max(2, int(w * 0.04)))


def fort(d, x0, x1, base, height, color, rng):
    W = x1 - x0
    d.rectangle([x0, base - height * 0.55, x1, base + 5], fill=color)
    # crenellations
    step = max(6, int(W / 70))
    for x in range(int(x0), int(x1), step * 2):
        d.rectangle([x, base - height * 0.55 - step * 0.9, x + step, base - height * 0.55], fill=color)
    # towers and bastions
    n = rng.randint(4, 7)
    for i in range(n):
        tx = x0 + W * (i + 0.5) / n + rng.uniform(-W * 0.03, W * 0.03)
        tw = W * rng.uniform(0.05, 0.09)
        th = height * rng.uniform(0.75, 1.05)
        d.rounded_rectangle([tx - tw / 2, base - th, tx + tw / 2, base + 5], radius=tw * 0.25, fill=color)
        if rng.random() < 0.7:
            chhatri(d, tx, base - th, tw * 0.8, color)
    # palace block
    px = x0 + W * rng.uniform(0.35, 0.55)
    pw = W * 0.22
    d.rectangle([px, base - height * 1.15, px + pw, base], fill=color)
    for k in range(3):
        chhatri(d, px + pw * (0.2 + 0.3 * k), base - height * 1.15, pw * 0.16, color)


def camel(d, x, y, s, color):
    d.ellipse([x - s, y - s * 0.55, x + s, y + s * 0.25], fill=color)
    d.ellipse([x - s * 0.45, y - s * 0.95, x + s * 0.35, y - s * 0.1], fill=color)
    d.polygon([(x + s * 0.8, y - s * 0.2), (x + s * 1.35, y - s * 1.1), (x + s * 1.55, y - s * 1.05), (x + s * 1.05, y - s * 0.05)], fill=color)
    d.ellipse([x + s * 1.3, y - s * 1.25, x + s * 1.85, y - s * 0.95], fill=color)
    lw = max(2, int(s * 0.14))
    for lx in (-0.7, -0.45, 0.45, 0.7):
        d.line([(x + s * lx, y), (x + s * lx * 1.05, y + s * 1.35)], fill=color, width=lw)


def palm(d, x, base, h, color, rng, lean=0.0):
    pts = []
    for i in range(21):
        t = i / 20
        pts.append((x + lean * h * t * t, base - h * t))
    d.line(pts, fill=color, width=max(3, int(h * 0.035)))
    tx, ty = pts[-1]
    for k in range(9):
        ang = -math.pi / 2 + (k - 4) * 0.42 + rng.uniform(-0.1, 0.1)
        L = h * rng.uniform(0.28, 0.4)
        fpts = []
        for j in range(12):
            t = j / 11
            fpts.append((tx + math.cos(ang) * L * t, ty + math.sin(ang) * L * t + (L * 0.5) * t * t))
        d.line(fpts, fill=color, width=max(2, int(h * 0.02)))


def tree_canopy(d, cx, top, w, h, color, rng, n=14):
    for _ in range(n):
        ex = cx + rng.uniform(-w / 2, w / 2)
        ey = top + rng.uniform(0, h * 0.6)
        r = rng.uniform(w * 0.1, w * 0.2)
        d.ellipse([ex - r, ey - r * 0.7, ex + r, ey + r * 0.7], fill=color)


def pointed_arch(d, x, y, w, h, color):
    """Arch opening: rectangle with a pointed (two-centred) top. y is top of arch."""
    spring = y + w * 0.55
    d.rectangle([x, spring, x + w, y + h], fill=color)
    pts = []
    for i in range(21):
        t = i / 20
        ang = math.pi - t * (math.pi / 3)
        pts.append((x + w + math.cos(ang) * w, spring - math.sin(ang) * w * 0.55 / 0.84))
    left = [(x + (p[0] - x), p[1]) for p in pts]
    right = [(x + w - (p[0] - x), p[1]) for p in reversed(pts)]
    d.polygon([(x, spring)] + left[1:] + right[:-1] + [(x + w, spring)], fill=color)


# ------------------------------------------------------------------ scenes

def scene_fort(img, W, H, P, rng):
    img = glow(img, W * rng.uniform(0.6, 0.8), H * 0.32, W * 0.45, P["sun"], 0.6)
    d = ImageDraw.Draw(img)
    d.ellipse([W * 0.7 - W * 0.04, H * 0.28 - W * 0.04, W * 0.7 + W * 0.04, H * 0.28 + W * 0.04], fill=mix(P["sun"], P["bottom"], 0.15))
    ridge(d, W, H, H * 0.62, H * 0.06, P["layers"][0], rng, 2)
    pts = ridge(d, W, H, H * 0.72, H * 0.07, P["layers"][1], rng, 1.6)
    fort(d, W * 0.18, W * 0.82, H * 0.66, H * 0.2, P["layers"][2], rng)
    ridge(d, W, H, H * 0.86, H * 0.05, P["layers"][3], rng, 2.4)
    return img


def scene_facade(img, W, H, P, rng):
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, H], fill=P["layers"][0])
    cols = 6 if W > H else 5
    cw = W / cols
    rows = int(H / (cw * 1.25)) + 2
    for r in range(rows):
        off = (cw / 2) if r % 2 else 0
        for c in range(-1, cols + 1):
            x = c * cw + off + cw * 0.18
            y = r * cw * 1.25 - cw * 0.2
            w = cw * 0.64
            d.rounded_rectangle([x - cw * 0.08, y - cw * 0.1, x + w + cw * 0.08, y + cw * 1.08], radius=cw * 0.1, fill=mix(P["layers"][0], P["layers"][1], 0.35))
            pointed_arch(d, x, y, w, cw * 0.95, P["layers"][2])
            pointed_arch(d, x + w * 0.12, y + w * 0.1, w * 0.76, cw * 0.8, mix(P["layers"][3], P["layers"][2], 0.3))
            d.rectangle([x - cw * 0.06, y + cw * 0.95, x + w + cw * 0.06, y + cw * 1.02], fill=P["bottom"])
            for k in range(1, 4):
                d.line([(x + w * k / 4, y + w * 0.5), (x + w * k / 4, y + cw * 0.95)], fill=P["layers"][1], width=max(1, int(cw * 0.012)))
    img = glow(img, W * 0.15, H * 0.1, max(W, H) * 0.9, P["sun"], 0.35)
    return img


def scene_textile(img, W, H, P, rng):
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, H], fill="#efe6d4")
    s = min(W, H) / 7
    ink = rng.sample(FABRIC, 2)
    for gy in range(-1, int(H / s) + 2):
        for gx in range(-1, int(W / s) + 2):
            cx = gx * s + (s / 2 if gy % 2 else 0) + rng.uniform(-2, 2)
            cy = gy * s + rng.uniform(-2, 2)
            col = ink[0]
            for k in range(6):
                a = k * math.pi / 3
                px, py = cx + math.cos(a) * s * 0.2, cy + math.sin(a) * s * 0.2
                d.ellipse([px - s * 0.12, py - s * 0.12, px + s * 0.12, py + s * 0.12], fill=col)
            d.ellipse([cx - s * 0.09, cy - s * 0.09, cx + s * 0.09, cy + s * 0.09], fill="#efe6d4")
            d.ellipse([cx - s * 0.04, cy - s * 0.04, cx + s * 0.04, cy + s * 0.04], fill=ink[1])
    # wooden block
    bx, by, bw = W * 0.52, H * 0.46, min(W, H) * 0.34
    d.rounded_rectangle([bx + 12, by + 16, bx + bw + 12, by + bw * 0.7 + 16], radius=bw * 0.06, fill=(90, 70, 55))
    d.rounded_rectangle([bx, by, bx + bw, by + bw * 0.7], radius=bw * 0.06, fill="#8a5f3e")
    d.rounded_rectangle([bx + bw * 0.35, by - bw * 0.22, bx + bw * 0.65, by + bw * 0.05], radius=bw * 0.08, fill="#6f4a30")
    img = img.filter(ImageFilter.GaussianBlur(0.6))
    return glow(img, W * 0.3, H * 0.2, max(W, H), "#fff8ea", 0.25)


def scene_dunes(img, W, H, P, rng):
    img = glow(img, W * 0.3, H * 0.42, W * 0.5, P["sun"], 0.7)
    d = ImageDraw.Draw(img)
    d.ellipse([W * 0.3 - W * 0.035, H * 0.4 - W * 0.035, W * 0.3 + W * 0.035, H * 0.4 + W * 0.035], fill=P["sun"])
    bases = [0.55, 0.64, 0.74, 0.86]
    crest = None
    for i, b in enumerate(bases):
        col = P["layers"][i]
        pts = ridge(d, W, H, H * b, H * (0.05 + i * 0.012), col, rng, 1.2 + i * 0.4)
        if i == 1:
            crest = pts
        hl = [(x, y + H * 0.008) for x, y in pts]
        d.line(hl, fill=mix(col, P["sun"], 0.25), width=max(2, int(H * 0.004)))
    if crest:
        x, y = crest[int(len(crest) * 0.68)]
        camel(d, x, y - H * 0.025, H * 0.022, P["layers"][3])
    return img


def scene_road(img, W, H, P, rng):
    img = glow(img, W * 0.5, H * 0.45, W * 0.55, P["sun"], 0.55)
    d = ImageDraw.Draw(img)
    hz = H * 0.52
    ridge(d, W, H, hz - H * 0.02, H * 0.08, P["layers"][0], rng, 1.4)
    ridge(d, W, H, hz + H * 0.04, H * 0.05, P["layers"][1], rng, 2.2)
    d.rectangle([0, hz + H * 0.07, W, H], fill=P["layers"][2])
    vx = W * 0.52
    pts_l, pts_r = [], []
    for i in range(41):
        t = i / 40
        y = hz + H * 0.06 + (H - hz) * t
        cx = vx + math.sin(t * 2.6) * W * 0.12 * (1 - t) + (t ** 2) * W * -0.05
        half = W * 0.004 + W * 0.36 * t ** 1.4
        pts_l.append((cx - half, y))
        pts_r.append((cx + half, y))
    d.polygon(pts_l + list(reversed(pts_r)), fill=P["layers"][3])
    for i in range(0, 40, 3):
        a = ((pts_l[i][0] + pts_r[i][0]) / 2, pts_l[i][1])
        b = ((pts_l[i + 1][0] + pts_r[i + 1][0]) / 2, pts_l[i + 1][1])
        d.line([a, b], fill=mix(P["sun"], P["layers"][3], 0.3), width=max(1, int((i / 40) * W * 0.008)))
    for k in range(7):
        side = -1 if k % 2 else 1
        t = rng.uniform(0.1, 0.6)
        idx = int(t * 40)
        x = (pts_l[idx][0] - W * 0.05) if side < 0 else (pts_r[idx][0] + W * 0.05)
        y = pts_l[idx][1]
        s = H * 0.03 + H * 0.12 * t
        d.line([(x, y), (x, y - s)], fill=P["layers"][3], width=max(2, int(s * 0.06)))
        tree_canopy(d, x, y - s * 1.3, s * 1.1, s * 0.5, P["layers"][3], rng, 8)
    return img


def palace_skyline(d, x0, x1, base, h, color, rng):
    W = x1 - x0
    d.rectangle([x0, base - h * 0.5, x1, base], fill=color)
    x = x0
    while x < x1:
        bw = W * rng.uniform(0.05, 0.12)
        bh = h * rng.uniform(0.55, 0.95)
        d.rectangle([x, base - bh, x + bw, base], fill=color)
        if rng.random() < 0.6:
            chhatri(d, x + bw / 2, base - bh, bw * 0.5, color)
        x += bw * rng.uniform(0.9, 1.3)


def scene_lake(img, W, H, P, rng):
    hz = H * 0.56
    img = glow(img, W * 0.62, hz - H * 0.12, W * 0.5, P["sun"], 0.6)
    d = ImageDraw.Draw(img)
    ridge(d, W, H, hz - H * 0.04, H * 0.05, P["layers"][1], rng, 1.5)
    palace_skyline(d, W * 0.2, W * 0.7, hz, H * 0.16, mix(P["layers"][0], P["bottom"], 0.35), rng)
    water = gradient(W, int(H - hz), P["water"], mix(P["water"], P["layers"][3], 0.5))
    img.paste(water, (0, int(hz)))
    top = img.crop((0, int(hz - (H - hz)), W, int(hz))).transpose(Image.FLIP_TOP_BOTTOM)
    top = top.filter(ImageFilter.GaussianBlur(H * 0.004))
    refl = Image.new("RGB", img.size)
    refl.paste(top, (0, int(hz)))
    mask = Image.new("L", img.size, 0)
    md = ImageDraw.Draw(mask)
    for y in range(int(hz), H):
        md.line([(0, y), (W, y)], fill=int(120 * (1 - (y - hz) / (H - hz))))
    img = Image.composite(refl, img, mask)
    d = ImageDraw.Draw(img)
    for i in range(60):
        y = hz + (H - hz) * rng.random() ** 1.6
        x = rng.uniform(0, W)
        L = W * rng.uniform(0.02, 0.09)
        d.line([(x, y), (x + L, y)], fill=mix(P["sun"], P["water"], 0.5), width=1)
    ridge(d, W, H, H * 0.97, H * 0.03, P["layers"][3], rng, 3)
    return img


def scene_bluecity(img, W, H, P, rng):
    img = glow(img, W * 0.7, H * 0.15, W * 0.6, P["sun"], 0.45)
    d = ImageDraw.Draw(img)
    fort(d, W * 0.1, W * 0.9, H * 0.3, H * 0.13, mix(P["layers"][1], "#8a6a55", 0.3), rng)
    ridge(d, W, H, H * 0.36, H * 0.03, mix(P["layers"][1], "#8a6a55", 0.3), rng, 2)
    y = H * 0.34
    row = 0
    while y < H:
        x = -rng.uniform(0, W * 0.1)
        hgt = H * (0.05 + 0.03 * row)
        while x < W:
            w = hgt * rng.uniform(0.9, 1.8)
            c = rng.choice(BLUES)
            d.rectangle([x, y, x + w, y + hgt * 1.6], fill=c)
            d.rectangle([x, y, x + w, y + hgt * 0.08], fill=mix(c, "#ffffff", 0.35))
            for _ in range(rng.randint(1, 3)):
                wx = x + rng.uniform(0.1, 0.7) * w
                wy = y + rng.uniform(0.25, 0.8) * hgt
                d.rectangle([wx, wy, wx + w * 0.12, wy + hgt * 0.25], fill=mix(c, "#1f2b33", 0.6))
            x += w + rng.uniform(0, hgt * 0.05)
        y += hgt * rng.uniform(0.6, 0.85)
        row += 1
    return img


def shikhara(d, cx, base, w, h, color):
    pts = []
    for i in range(21):
        t = i / 20
        pts.append((cx - w / 2 * (1 - t ** 1.6), base - h * t))
    pts += [(cx + w / 2 * (1 - (1 - i / 20) ** 1.6), base - h * (1 - i / 20)) for i in range(21)]
    d.polygon(pts, fill=color)
    d.ellipse([cx - w * 0.12, base - h - w * 0.15, cx + w * 0.12, base - h + w * 0.05], fill=color)


def scene_ghats(img, W, H, P, rng):
    img = glow(img, W * 0.25, H * 0.3, W * 0.5, P["sun"], 0.6)
    d = ImageDraw.Draw(img)
    ridge(d, W, H, H * 0.45, H * 0.04, P["layers"][0], rng, 1.4)
    for i in range(6):
        cx = W * (0.45 + i * 0.09) + rng.uniform(-10, 10)
        hh = H * rng.uniform(0.12, 0.22)
        col = mix(P["layers"][1], P["bottom"], 0.25)
        d.rectangle([cx - W * 0.04, H * 0.5 - hh * 0.3, cx + W * 0.04, H * 0.52], fill=col)
        shikhara(d, cx, H * 0.5 - hh * 0.3, W * 0.05, hh, col)
    d.rectangle([0, H * 0.5, W, H], fill=P["water"])
    n = 14
    for i in range(n):
        y0 = H * 0.52 + i * H * 0.03
        x0 = W * 0.38 + i * W * 0.014
        d.polygon([(x0, y0), (W, y0 - H * 0.04), (W, y0 - H * 0.04 + H * 0.022), (x0 + W * 0.01, y0 + H * 0.022)], fill=mix(P["layers"][1], P["layers"][2], i / n))
    for k in range(4):
        bx = W * rng.uniform(0.05, 0.35)
        by = H * rng.uniform(0.62, 0.92)
        bw = W * rng.uniform(0.07, 0.12)
        d.polygon([(bx, by), (bx + bw, by), (bx + bw * 0.85, by + bw * 0.12), (bx + bw * 0.15, by + bw * 0.12)], fill=P["layers"][3])
    return img


def scene_dome(img, W, H, P, rng):
    img = glow(img, W * 0.5, H * 0.3, W * 0.6, P["sun"], 0.5)
    d = ImageDraw.Draw(img)
    marble = mix("#f3efe6", P["bottom"], 0.35)
    shade = mix(marble, P["layers"][1], 0.25)
    cx, base = W * 0.5, H * 0.56
    u = min(W, H * 1.2) * 0.32
    d.rectangle([cx - u * 1.15, base - u * 0.12, cx + u * 1.15, base], fill=shade)
    d.rectangle([cx - u * 0.62, base - u * 0.75, cx + u * 0.62, base - u * 0.1], fill=marble)
    pointed_arch(d, cx - u * 0.17, base - u * 0.68, u * 0.34, u * 0.58, shade)
    for s in (-1, 1):
        pointed_arch(d, cx + s * u * 0.42 - u * 0.08, base - u * 0.62, u * 0.16, u * 0.25, shade)
        pointed_arch(d, cx + s * u * 0.42 - u * 0.08, base - u * 0.32, u * 0.16, u * 0.2, shade)
    d.rectangle([cx - u * 0.3, base - u * 0.92, cx + u * 0.3, base - u * 0.74], fill=marble)
    onion_dome(d, cx, base - u * 0.9, u * 0.58, u * 0.5, marble)
    for s in (-1, 1):
        chhatri(d, cx + s * u * 0.45, base - u * 0.75, u * 0.16, marble)
        mx = cx + s * u * 1.05
        d.rectangle([mx - u * 0.035, base - u * 1.05, mx + u * 0.035, base - u * 0.1], fill=marble)
        chhatri(d, mx, base - u * 1.05, u * 0.1, marble)
    d.rectangle([0, base, W, H], fill=P["layers"][2])
    pool_w = u * 0.35
    d.polygon([(cx - pool_w * 0.4, base), (cx + pool_w * 0.4, base), (cx + pool_w * 2.2, H), (cx - pool_w * 2.2, H)], fill=P["water"])
    for s in (-1, 1):
        for i in range(7):
            t = i / 7
            x = cx + s * (pool_w * 0.8 + pool_w * 3.6 * t)
            y = base + (H - base) * (0.05 + t * 0.9)
            hh = u * (0.15 + t * 0.9)
            d.ellipse([x - hh * 0.14, y - hh, x + hh * 0.14, y], fill=P["layers"][3])
    return img


def scene_arches(img, W, H, P, rng):
    d = ImageDraw.Draw(img)
    wall = P["layers"][1] if P is not MOODS["day"] else "#a8664c"
    d.rectangle([0, 0, W, H], fill=wall)
    n = 4 if W > H else 3
    aw = W / n
    for i in range(n):
        x = i * aw + aw * 0.14
        pointed_arch(d, x, H * 0.16, aw * 0.72, H * 0.84, mix(wall, "#ffffff", 0.18))
        pointed_arch(d, x + aw * 0.06, H * 0.2, aw * 0.6, H * 0.8, mix(P["bottom"], P["sun"], 0.3))
        pointed_arch(d, x + aw * 0.16, H * 0.34, aw * 0.4, H * 0.66, mix(wall, "#1a1a1a", 0.35))
    d.rectangle([0, H * 0.9, W, H], fill=mix(wall, "#2a2420", 0.4))
    for i in range(n):
        x = i * aw + aw * 0.3
        d.polygon([(x, H * 0.9), (x + aw * 0.3, H * 0.9), (x + aw * 0.55, H), (x + aw * 0.1, H)], fill=mix(P["sun"], wall, 0.45))
    return img


def scene_forest(img, W, H, P, rng):
    img = glow(img, W * 0.55, H * 0.35, W * 0.6, P["sun"], 0.5)
    d = ImageDraw.Draw(img)
    greens = ["#9aa58a", "#7b8a6c", "#5e6d52", "#3c4a35"] if P is not MOODS["night"] else P["layers"]
    tint = lambda c, i: mix(c, P["bottom"], 0.45 - i * 0.12)
    ridge(d, W, H, H * 0.48, H * 0.05, tint(greens[0], 0), rng, 2)
    d.rectangle([0, H * 0.6, W, H * 0.7], fill=P["water"])
    for layer in range(3):
        col = tint(greens[layer + 1], layer + 1)
        base = H * (0.6 + layer * 0.12)
        for k in range(10 + layer * 4):
            x = rng.uniform(-W * 0.05, W * 1.05)
            h = H * rng.uniform(0.12, 0.25) * (1 + layer * 0.5)
            d.line([(x, base), (x + rng.uniform(-8, 8), base - h)], fill=mix(col, "#2a2420", 0.3), width=max(2, int(h * 0.04)))
            tree_canopy(d, x, base - h * 1.15, h * 0.9, h * 0.4, col, rng, 10)
        d.rectangle([0, base, W, H], fill=col) if layer == 2 else None
    for _ in range(80):
        x, y = rng.uniform(0, W), rng.uniform(H * 0.86, H)
        d.line([(x, y), (x + rng.uniform(-6, 6), y - H * rng.uniform(0.03, 0.08))], fill=mix(greens[1], P["sun"], 0.35), width=2)
    return img


def scene_river(img, W, H, P, rng):
    hz = H * 0.42
    img = glow(img, W * 0.7, hz - H * 0.05, W * 0.5, P["sun"], 0.7)
    d = ImageDraw.Draw(img)
    x = 0
    col = mix(P["layers"][1], P["bottom"], 0.3)
    while x < W:
        bw = W * rng.uniform(0.03, 0.08)
        bh = H * rng.uniform(0.06, 0.16)
        d.rectangle([x, hz - bh, x + bw, hz], fill=col)
        if rng.random() < 0.25:
            shikhara(d, x + bw / 2, hz - bh, bw * 0.8, bh * 0.8, col)
        x += bw
    d.rectangle([0, hz, W, hz + H * 0.03], fill=mix(col, P["layers"][2], 0.4))
    water = gradient(W, int(H - hz - H * 0.03), P["water"], mix(P["water"], P["layers"][3], 0.4))
    img.paste(water, (0, int(hz + H * 0.03)))
    d = ImageDraw.Draw(img)
    for i in range(40):
        y = hz + H * 0.05 + (H - hz) * rng.random() ** 1.3
        x = rng.uniform(0, W)
        d.line([(x, y), (x + W * rng.uniform(0.02, 0.06), y)], fill=mix(P["sun"], P["water"], 0.4), width=1)
    for k in range(5):
        t = rng.uniform(0.2, 1)
        by = hz + (H - hz) * t * 0.9
        bw = W * (0.06 + 0.18 * t)
        bx = rng.uniform(-bw * 0.2, W - bw * 0.8)
        d.polygon([(bx, by), (bx + bw, by - bw * 0.05), (bx + bw * 0.9, by + bw * 0.08), (bx + bw * 0.12, by + bw * 0.09)], fill=P["layers"][3])
        if P in (MOODS["dusk"], MOODS["night"]):
            for j in range(3):
                lx = bx + bw * rng.uniform(0.2, 0.8)
                d.ellipse([lx - 3, by - 8, lx + 3, by - 2], fill=P["accent"])
    if P in (MOODS["dusk"], MOODS["night"]):
        for _ in range(60):
            x, y = rng.uniform(0, W), hz + (H - hz) * rng.uniform(0.1, 0.8)
            r = rng.uniform(1.5, 3.5)
            d.ellipse([x - r, y - r, x + r, y + r], fill="#f6c27a")
    return img


def scene_backwaters(img, W, H, P, rng):
    hz = H * 0.55
    img = glow(img, W * 0.5, hz - H * 0.1, W * 0.5, P["sun"], 0.5)
    d = ImageDraw.Draw(img)
    green = mix("#4f6a48", P["layers"][2], 0.4)
    d.rectangle([0, hz - H * 0.03, W, hz], fill=mix(green, P["bottom"], 0.4))
    for k in range(6):
        x = rng.uniform(0, W)
        tree_canopy(d, x, hz - H * 0.1, W * 0.12, H * 0.08, mix(green, P["bottom"], 0.35), rng, 8)
    water = gradient(W, int(H - hz), P["water"], mix(P["water"], "#2f4a45", 0.4))
    img.paste(water, (0, int(hz)))
    d = ImageDraw.Draw(img)
    for s, x0 in ((-1, 0), (1, W)):
        for k in range(4):
            x = x0 - s * W * rng.uniform(0.02, 0.2)
            palm(d, x, hz + H * 0.05, H * rng.uniform(0.45, 0.7), mix(green, "#1d241b", 0.5), rng, lean=s * 0.25)
        d.polygon([(x0, hz - H * 0.02), (x0 - s * W * 0.28, hz + H * 0.04), (x0 - s * W * 0.22, H), (x0, H)] if s == -1 else [(x0, hz - H * 0.02), (x0 - W * 0.26, hz + H * 0.04), (x0 - W * 0.2, H), (x0, H)], fill=mix(green, "#1d241b", 0.6))
    bx, by, bw = W * 0.38, hz + H * 0.12, W * 0.26
    d.polygon([(bx, by), (bx + bw, by), (bx + bw * 0.92, by + bw * 0.08), (bx + bw * 0.08, by + bw * 0.08)], fill="#3e2c20")
    d.pieslice([bx + bw * 0.12, by - bw * 0.2, bx + bw * 0.88, by + bw * 0.08], 180, 360, fill="#b38a5c")
    d.rectangle([bx + bw * 0.12, by - bw * 0.06, bx + bw * 0.88, by], fill="#8a6a46")
    return img


def scene_courtyard(img, W, H, P, rng):
    """Frontal two-tier arcade around a courtyard with a central pool."""
    d = ImageDraw.Draw(img)
    wall = mix(P["layers"][0], P["bottom"], 0.25)
    d.rectangle([0, 0, W, H], fill=wall)
    shade = mix(P["layers"][2], P["layers"][3], 0.35)
    deep = mix(P["layers"][3], "#1a1512", 0.25)
    tiers = [(0.08, 0.36, 7), (0.42, 0.42, 5)]
    for top, h, n in tiers:
        aw = W / n
        d.rectangle([0, H * (top + h) - H * 0.012, W, H * (top + h) + H * 0.012], fill=mix(wall, "#ffffff", 0.25))
        for i in range(n):
            x = i * aw + aw * 0.14
            pointed_arch(d, x - aw * 0.03, H * top - aw * 0.02, aw * 0.78, H * h + aw * 0.02, mix(wall, P["layers"][1], 0.35))
            pointed_arch(d, x, H * top, aw * 0.72, H * h, shade)
            pointed_arch(d, x + aw * 0.1, H * top + aw * 0.12, aw * 0.52, H * h - aw * 0.12, deep)
            if top < 0.3:
                d.rectangle([x, H * (top + h) - H * 0.06, x + aw * 0.72, H * (top + h) - H * 0.05], fill=mix(wall, "#ffffff", 0.1))
    d.rectangle([0, H * 0.84, W, H], fill=mix(P["layers"][1], P["bottom"], 0.3))
    cx, cy = W * 0.5, H * 0.91
    d.ellipse([cx - W * 0.22, cy - H * 0.05, cx + W * 0.22, cy + H * 0.05], fill=mix(P["layers"][1], "#ffffff", 0.3))
    d.ellipse([cx - W * 0.19, cy - H * 0.038, cx + W * 0.19, cy + H * 0.038], fill=P["water"])
    for k in range(5):
        a = k / 4
        px = cx - W * 0.12 + W * 0.24 * a
        d.ellipse([px - 4, cy - 4, px + 4, cy + 4], fill=P["accent"])
    return glow(img, W * 0.5, H * 0.35, W * 0.7, P["sun"], 0.3)


def scene_lanterns(img, W, H, P, rng):
    night = P is MOODS["night"] or P is MOODS["dusk"]
    bg_top = P["layers"][3] if night else P["layers"][2]
    img = gradient(W, H, bg_top, mix(bg_top, P["accent"] if night else P["sun"], 0.35))
    for _ in range(18):
        x, y = rng.uniform(0, W), rng.uniform(H * 0.1, H * 0.7)
        r = min(W, H) * rng.uniform(0.03, 0.08)
        img = glow(img, x, y, r * 4, "#f3c27c", 0.45)
    d = ImageDraw.Draw(img)
    for _ in range(18):
        x = rng.uniform(0, W)
        y = rng.uniform(H * 0.15, H * 0.75)
        r = min(W, H) * rng.uniform(0.02, 0.06)
        d.line([(x, 0), (x, y - r)], fill=mix(bg_top, "#000000", 0.3), width=1)
        d.ellipse([x - r, y - r * 1.25, x + r, y + r * 1.25], fill="#f6d7a0")
        d.ellipse([x - r * 0.6, y - r * 0.8, x + r * 0.6, y + r * 0.8], fill="#fff1d6")
        d.rectangle([x - r * 0.45, y - r * 1.45, x + r * 0.45, y - r * 1.2], fill=mix(bg_top, "#000000", 0.3))
    d.rectangle([0, H * 0.86, W, H], fill=mix(bg_top, "#000000", 0.35))
    return img


def scene_market(img, W, H, P, rng):
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, H], fill=mix(P["layers"][1], P["bottom"], 0.3))
    colours = ["#b3563d", "#c79a3f", "#56634c", "#7c4a6b", "#3f6274", "#d8b06a", "#8a3b2e"]
    vx, vy = W * 0.5, H * 0.45
    d.polygon([(W * 0.4, vy), (W * 0.6, vy), (W, H), (0, H)], fill=mix(P["layers"][2], P["bottom"], 0.2))
    for i in range(12):
        t = i / 12
        for s in (-1, 1):
            x_outer = vx + s * (W * 0.6) * (1 - t)
            x_inner = vx + s * (W * 0.1 + W * 0.25 * (1 - t))
            y_top = vy - H * 0.5 * (1 - t)
            y_bot = vy - H * 0.25 * (1 - t) + H * 0.02
            c = rng.choice(colours)
            d.polygon([(x_outer, y_top), (x_inner, y_bot), (x_inner, y_bot + H * 0.04 * (1 - t) + 4), (x_outer, y_top + H * 0.08 * (1 - t))], fill=c)
            for k in range(3):
                fx = x_outer + (x_inner - x_outer) * rng.uniform(0.1, 0.9)
                fl = H * rng.uniform(0.15, 0.35) * (1 - t)
                d.rectangle([fx - W * 0.008 * (1 - t) - 1, y_bot, fx + W * 0.008 * (1 - t) + 1, y_bot + fl], fill=rng.choice(colours))
    return glow(img, vx, vy, W * 0.3, P["sun"], 0.45)


def scene_caravan(img, W, H, P, rng):
    img = glow(img, W * 0.68, H * 0.45, W * 0.45, P["sun"], 0.7)
    d = ImageDraw.Draw(img)
    d.ellipse([W * 0.68 - W * 0.03, H * 0.43 - W * 0.03, W * 0.68 + W * 0.03, H * 0.43 + W * 0.03], fill=P["sun"])
    ridge(d, W, H, H * 0.58, H * 0.04, P["layers"][0], rng, 1.1)
    pts = ridge(d, W, H, H * 0.68, H * 0.035, P["layers"][1], rng, 0.8)
    for k in range(6):
        idx = int(len(pts) * (0.22 + k * 0.08))
        x, y = pts[idx]
        camel(d, x, y - H * 0.035, H * 0.026, P["layers"][3])
    ridge(d, W, H, H * 0.86, H * 0.05, P["layers"][2], rng, 1.6)
    return img


def scene_hills(img, W, H, P, rng):
    img = glow(img, W * 0.3, H * 0.3, W * 0.5, P["sun"], 0.5)
    d = ImageDraw.Draw(img)
    layers = 5
    wall_pts = None
    for i in range(layers):
        col = mix(P["layers"][min(3, i)], P["bottom"], 0.55 - i * 0.13)
        pts = ridge(d, W, H, H * (0.4 + i * 0.12), H * (0.06 + i * 0.01), col, rng, 1.3 + i * 0.5)
        if i == 2:
            wall_pts = pts
    if wall_pts:
        wall_col = mix(P["layers"][2], P["bottom"], 0.15)
        wp = [(x, y - H * 0.012) for x, y in wall_pts]
        d.line(wp, fill=wall_col, width=max(3, int(H * 0.012)))
        for i in range(0, len(wp), 18):
            x, y = wp[i]
            d.rectangle([x - W * 0.008, y - H * 0.035, x + W * 0.008, y + 2], fill=wall_col)
        x, y = wp[int(len(wp) * 0.7)]
        fort(d, x - W * 0.1, x + W * 0.1, y, H * 0.08, wall_col, rng)
    return img


def scene_food(img, W, H, P, rng):
    d = ImageDraw.Draw(img)
    wood = mix("#6b4a34", P["layers"][3], 0.3)
    d.rectangle([0, 0, W, H], fill=wood)
    for i in range(0, H, max(6, H // 40)):
        d.line([(0, i), (W, i + rng.uniform(-4, 4))], fill=mix(wood, "#000000", 0.12), width=1)
    cx, cy, R = W * 0.5, H * 0.52, min(W, H) * 0.4
    d.ellipse([cx - R * 1.03, cy - R * 1.03, cx + R * 1.03, cy + R * 1.03], fill="#9c7a45")
    d.ellipse([cx - R, cy - R, cx + R, cy + R], fill="#c9a764")
    d.ellipse([cx - R * 0.9, cy - R * 0.9, cx + R * 0.9, cy + R * 0.9], fill="#d8bb7c")
    fills = ["#c2702f", "#e0c45a", "#7b8c3a", "#a8422c", "#efe4cf", "#8a5a2b", "#d4934a"]
    for k in range(7):
        a = k * 2 * math.pi / 7 - math.pi / 2
        bx, by, br = cx + math.cos(a) * R * 0.62, cy + math.sin(a) * R * 0.62, R * 0.2
        d.ellipse([bx - br, by - br, bx + br, by + br], fill="#b8924f")
        d.ellipse([bx - br * 0.82, by - br * 0.82, bx + br * 0.82, by + br * 0.82], fill=fills[k])
    d.ellipse([cx - R * 0.28, cy - R * 0.28, cx + R * 0.28, cy + R * 0.28], fill="#e7cf9c")
    d.ellipse([cx - R * 0.2, cy - R * 0.25, cx + R * 0.3, cy + R * 0.2], fill="#d9b679")
    for k in range(10):
        x, y, r = rng.uniform(0, W), rng.uniform(0, H), min(W, H) * rng.uniform(0.006, 0.014)
        if math.hypot(x - cx, y - cy) > R * 1.1:
            d.ellipse([x - r, y - r, x + r, y + r], fill=rng.choice(["#a8422c", "#e0c45a", "#56634c"]))
    return glow(img, W * 0.25, H * 0.15, max(W, H) * 0.9, P["sun"], 0.3)


def scene_teahills(img, W, H, P, rng):
    img = glow(img, W * 0.6, H * 0.2, W * 0.6, P["sun"], 0.5)
    d = ImageDraw.Draw(img)
    greens = ["#a9b892", "#88a06e", "#6c8a55", "#4f6d3f"]
    for i in range(4):
        col = mix(greens[i], P["bottom"], 0.45 - i * 0.12)
        base = H * (0.38 + i * 0.17)
        pts = ridge(d, W, H, base, H * 0.08, col, rng, 1 + i * 0.3)
        for r in range(1, 14):
            off = r * H * (0.012 + i * 0.006)
            d.line([(x, y + off) for x, y in pts], fill=mix(col, "#2c3a24", 0.22), width=max(1, int(H * 0.003 * (i + 1))))
        for k in range(2 + i):
            j = rng.randrange(len(pts))
            x, y = pts[j]
            s = H * 0.04 * (i + 1)
            d.line([(x, y + s * 0.4), (x, y - s * 0.6)], fill="#3c4a35", width=max(2, int(s * 0.06)))
            tree_canopy(d, x, y - s, s * 0.9, s * 0.35, mix("#3c4a35", col, 0.2), rng, 8)
    return img


def scene_train(img, W, H, P, rng):
    hz = H * 0.5
    img = glow(img, W * 0.55, hz - H * 0.05, W * 0.5, P["sun"], 0.65)
    d = ImageDraw.Draw(img)
    ridge(d, W, H, hz, H * 0.04, P["layers"][0], rng, 1.3)
    d.rectangle([0, hz + H * 0.02, W, H], fill=P["layers"][1])
    vx = W * 0.6
    for i in range(30):
        t = (i / 30) ** 1.8
        y = hz + H * 0.03 + (H - hz) * t
        half = W * 0.015 + W * 0.42 * t
        d.line([(vx - half, y), (vx + half, y)], fill=P["layers"][3], width=max(1, int(t * H * 0.02)))
    for s in (-1, 1):
        d.line([(vx + s * W * 0.008, hz + H * 0.03), (vx + s * W * 0.3, H)], fill="#b7b0a6", width=max(2, int(H * 0.006)))
    tx = W * 0.2
    d.rectangle([tx, hz - H * 0.06, tx + W * 0.25, hz + H * 0.015], fill=P["layers"][3])
    for k in range(6):
        d.rectangle([tx + W * (0.01 + k * 0.04), hz - H * 0.045, tx + W * (0.03 + k * 0.04), hz - H * 0.025], fill=P["accent"])
    return img


def scene_table(img, W, H, P, rng):
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, H], fill=mix("#8a6a4e", P["layers"][2], 0.2))
    m = Image.new("RGBA", (int(W * 0.62), int(H * 0.72)), "#efe5cf")
    md = ImageDraw.Draw(m)
    mw, mh = m.size
    for i in range(6):
        md.line([(mw * i / 6, 0), (mw * i / 6, mh)], fill="#e0d2b6", width=2)
    pts = [(mw * 0.15, mh * 0.2), (mw * 0.35, mh * 0.35), (mw * 0.3, mh * 0.6), (mw * 0.55, mh * 0.7), (mw * 0.8, mh * 0.5)]
    for a, b in zip(pts, pts[1:]):
        for t in range(0, 20, 2):
            p0 = (a[0] + (b[0] - a[0]) * t / 20, a[1] + (b[1] - a[1]) * t / 20)
            p1 = (a[0] + (b[0] - a[0]) * (t + 1) / 20, a[1] + (b[1] - a[1]) * (t + 1) / 20)
            md.line([p0, p1], fill="#8a3b2e", width=max(2, int(mw * 0.005)))
    for p in pts:
        r = mw * 0.012
        md.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill="#344536")
    m = m.rotate(rng.uniform(-8, 8), expand=True, resample=Image.BICUBIC)
    img.paste(m, (int(W * 0.08), int(H * 0.12)), m)
    d = ImageDraw.Draw(img)
    nb = (W * 0.62, H * 0.5, W * 0.9, H * 0.92)
    d.rounded_rectangle(nb, radius=W * 0.01, fill="#344536")
    d.rounded_rectangle((nb[0] + W * 0.015, nb[1] + H * 0.02, nb[2] - W * 0.01, nb[3] - H * 0.02), radius=W * 0.008, fill="#f6efe0")
    for cx, cy in ((W * 0.82, H * 0.24), (W * 0.9, H * 0.4)):
        r = min(W, H) * 0.075
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill="#e8ddcb")
        d.ellipse([cx - r * 0.75, cy - r * 0.75, cx + r * 0.75, cy + r * 0.75], fill="#b9804e")
    return glow(img, W * 0.2, H * 0.1, max(W, H), P["sun"], 0.3)


def scene_tree(img, W, H, P, rng):
    hz = H * 0.72
    img = glow(img, W * 0.72, hz - H * 0.1, W * 0.5, P["sun"], 0.75)
    d = ImageDraw.Draw(img)
    d.ellipse([W * 0.72 - W * 0.04, hz - H * 0.1 - W * 0.04, W * 0.72 + W * 0.04, hz - H * 0.1 + W * 0.04], fill=P["sun"])
    ridge(d, W, H, hz, H * 0.015, P["layers"][1], rng, 1)
    ridge(d, W, H, hz + H * 0.08, H * 0.02, P["layers"][2], rng, 1.4)
    cx, base = W * 0.36, hz + H * 0.02
    col = P["layers"][3]
    d.polygon([(cx - W * 0.012, base), (cx + W * 0.012, base), (cx + W * 0.006, base - H * 0.22), (cx - W * 0.008, base - H * 0.22)], fill=col)
    for s in (-1, 1):
        d.line([(cx, base - H * 0.18), (cx + s * W * 0.08, base - H * 0.32)], fill=col, width=max(3, int(W * 0.007)))
        d.line([(cx, base - H * 0.14), (cx + s * W * 0.13, base - H * 0.26)], fill=col, width=max(2, int(W * 0.005)))
    for _ in range(46):
        ex = cx + rng.gauss(0, W * 0.08)
        ey = base - H * 0.33 + rng.gauss(0, H * 0.035)
        r = W * rng.uniform(0.02, 0.045)
        d.ellipse([ex - r, ey - r * 0.55, ex + r, ey + r * 0.55], fill=col)
    d.ellipse([cx - W * 0.18, base - H * 0.01, cx + W * 0.24, base + H * 0.03], fill=mix(P["layers"][2], "#000000", 0.25))
    return img


SCENES = {k[6:]: v for k, v in globals().items() if k.startswith("scene_")}


def add_grain_and_vignette(img, rng_seed):
    arr = np.asarray(img).astype(np.float32)
    H, W = arr.shape[:2]
    g = np.random.default_rng(rng_seed).normal(0, 5.0, (H, W, 1))
    yy, xx = np.mgrid[0:H, 0:W]
    v = 1 - 0.22 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 2
    arr = arr * v[..., None] + g
    return Image.fromarray(arr.clip(0, 255).astype("uint8"), "RGB")


def label(img, text):
    W, H = img.size
    size = max(11, int(min(W, H) * 0.018))
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", size)
    except OSError:
        font = ImageFont.load_default()
    pad = size * 0.6
    d = ImageDraw.Draw(img, "RGBA")
    tw = d.textlength(text, font=font)
    max_w = W * 0.7
    while tw > max_w and len(text) > 10:
        text = text[:-2]
        tw = d.textlength(text + "…", font=font)
    if not text.endswith(".") and tw > max_w * 0.98:
        text += "…"
    x, y = pad * 1.5, H - size - pad * 3
    d.rounded_rectangle([x - pad, y - pad * 0.7, x + tw + pad, y + size + pad * 0.7], radius=size * 0.5, fill=(20, 22, 20, 150))
    d.text((x, y), text, font=font, fill=(250, 248, 242, 235))
    return img


def render(key, spec, draw_label=True):
    W, H = spec["width"], spec["height"]
    scale = 2 if W * H <= 2_000_000 else 1.5
    SW, SH = int(W * scale), int(H * scale)
    P = MOODS[spec.get("mood", "golden")]
    rng = random.Random(spec.get("seed", hash(key)))
    img = gradient(SW, SH, P["top"], P["bottom"], 0.75)
    img = SCENES[spec["scene"]](img, SW, SH, P, rng)
    img = img.resize((W, H), Image.LANCZOS)
    img = add_grain_and_vignette(img, spec.get("seed", 0))
    if draw_label:
        subject = spec.get("label") or spec.get("brief", key).split(",")[0]
        img = label(img, f"PLACEHOLDER · {subject}")
    out = PUBLIC / spec["src"].lstrip("/")
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, "JPEG", quality=80, optimize=True, progressive=True)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--no-label", action="store_true")
    args = ap.parse_args()
    data = json.loads(MANIFEST.read_text())["images"]
    only = set(filter(None, args.only.split(",")))
    for key, spec in data.items():
        if only and key not in only:
            continue
        if spec.get("placeholder") is False:
            continue  # never overwrite real photography
        out = render(key, spec, not args.no_label)
        print(f"{key:28s} -> {out.relative_to(ROOT)} ({os.path.getsize(out) // 1024} KB)")


if __name__ == "__main__":
    main()
