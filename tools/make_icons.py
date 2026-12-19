# -*- coding: utf-8 -*-
"""生成「今天吃啥」PWA 图标（512 / 192 / 180 apple-touch-icon）。"""
import math
import os
from PIL import Image, ImageDraw

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(BASE, "icons")
os.makedirs(OUT, exist_ok=True)

S = 1024  # 以 1024 画布绘制，再缩小保证平滑


def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def draw_icon():
    img = Image.new("RGB", (S, S), "#E8552F")
    px = img.load()
    top, bottom = (246, 131, 78), (214, 69, 28)
    for y in range(S):
        c = lerp(top, bottom, y / (S - 1))
        for x in range(S):
            px[x, y] = c

    d = ImageDraw.Draw(img, "RGBA")
    # 右上柔光圆
    d.ellipse([S * 0.62, -S * 0.18, S * 1.18, S * 0.38], fill=(255, 255, 255, 26))
    # 左下柔光圆
    d.ellipse([-S * 0.22, S * 0.70, S * 0.30, S * 1.22], fill=(255, 255, 255, 20))

    cream = (255, 247, 236, 255)
    cream_dark = (247, 226, 200, 255)
    noodle = (255, 208, 122, 255)
    chop = (122, 74, 43, 255)

    # 筷子（先画，压在碗后面露出上半截）
    d.line([(S * 0.700, S * 0.200), (S * 0.575, S * 0.610)], fill=chop, width=int(S * 0.026))
    d.line([(S * 0.760, S * 0.225), (S * 0.640, S * 0.615)], fill=chop, width=int(S * 0.026))

    # 碗身（下半椭圆）
    d.pieslice([S * 0.185, S * 0.300, S * 0.815, S * 0.860], 0, 180, fill=cream)
    # 碗内的汤/面高光（上沿处一层暖色）
    d.pieslice([S * 0.215, S * 0.330, S * 0.785, S * 0.820], 0, 180, fill=cream_dark)
    d.rectangle([S * 0.190, S * 0.560, S * 0.810, S * 0.640], fill=cream)
    d.pieslice([S * 0.185, S * 0.300, S * 0.815, S * 0.860], 0, 180, fill=cream)
    # 碗底座
    d.rounded_rectangle([S * 0.400, S * 0.820, S * 0.600, S * 0.905], radius=int(S * 0.025), fill=cream)
    # 碗沿
    d.rounded_rectangle([S * 0.165, S * 0.540, S * 0.835, S * 0.620], radius=int(S * 0.040), fill=cream)
    # 碗身装饰红条
    d.rounded_rectangle([S * 0.300, S * 0.700, S * 0.700, S * 0.745], radius=int(S * 0.022), fill=(232, 85, 47, 220))

    # 面条（从碗里挑起来的波浪线）
    for i, (phase, yoff, w) in enumerate([(0.0, -0.020, 0.030), (1.6, 0.000, 0.028), (3.1, 0.015, 0.026)]):
        pts = []
        for k in range(0, 61):
            t = k / 60.0
            x = S * (0.320 + 0.270 * t)
            y = S * (0.470 + yoff + 0.045 * math.sin(t * math.pi * 3.2 + phase))
            pts.append((x, y))
        d.line(pts, fill=noodle, width=int(S * w), joint="curve")
        r = S * w / 2
        for p in (pts[0], pts[-1]):
            d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=noodle)

    # 热气
    for i, (x0, y0, y1) in enumerate([(0.310, 0.430, 0.250), (0.420, 0.410, 0.215)]):
        pts = []
        steps = 24
        for k in range(steps + 1):
            t = k / steps
            x = S * (x0 + 0.022 * math.sin(t * math.pi * 2.2 + i * 1.2))
            y = S * (y0 + (y1 - y0) * t)
            pts.append((x, y))
        d.line(pts, fill=(255, 255, 255, 170), width=int(S * 0.022), joint="curve")
        r = S * 0.011
        for p in (pts[0], pts[-1]):
            d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=(255, 255, 255, 170))

    # 小芝麻点点
    for (fx, fy, fr) in [(0.300, 0.520, 0.013), (0.345, 0.535, 0.011), (0.390, 0.525, 0.012)]:
        d.ellipse([S * (fx - fr), S * (fy - fr), S * (fx + fr), S * (fy + fr)], fill=(255, 255, 255, 90))

    return img


def main():
    icon = draw_icon()
    for name, size in [("icon-512.png", 512), ("icon-192.png", 192), ("apple-touch-icon.png", 180)]:
        out = icon.resize((size, size), Image.LANCZOS)
        out.save(os.path.join(OUT, name), "PNG", optimize=True)
        print("saved", name, out.size)


if __name__ == "__main__":
    main()
