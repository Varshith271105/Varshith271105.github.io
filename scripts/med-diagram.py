# Draws public/projects/med-architecture.svg: Figure 1 of the MED preprint, redrawn.
import os
W, H = 1600, 1180
INK, MUTED, LINE = '#14141a', '#5d5d68', '#c9c9d3'
FILL = {'g': ('#b9efc2', '#2e8f4e'), 'p': ('#ffc2cf', '#d0435f'), 'y': ('#ffe9a3', '#b08a00')}
out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Arial, Helvetica, sans-serif">',
       f'<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{INK}"/></marker></defs>',
       f'<rect width="{W}" height="{H}" fill="#fff"/>']

def text(x, y, s, size=24, weight=400, fill=INK, anchor='middle'):
    out.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{s}</text>')

def box(x, y, w, h, fill='none', stroke=LINE, dash=False, r=22):
    d = ' stroke-dasharray="10 8"' if dash else ''
    out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2.5"{d}/>')

def arrow(d):
    out.append(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="3" stroke-linejoin="round" marker-end="url(#a)"/>')

def molecule(cx, cy, nodes, bonds, faded=False, r=15):
    """nodes: (x, y, colour) around (cx, cy); bonds: (a, b, order)."""
    out.append(f'<g opacity="{0.4 if faded else 1}">')
    pts = [(cx + x, cy + y, c) for x, y, c in nodes]
    for a, b, order in bonds:
        (x1, y1, _), (x2, y2, _) = pts[a], pts[b]
        n = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5
        ox, oy = -(y2 - y1) / n * 4.5, (x2 - x1) / n * 4.5
        for k in ([0] if order == 1 else [-1, 1]):
            out.append(f'<line x1="{x1 + k*ox:.1f}" y1="{y1 + k*oy:.1f}" x2="{x2 + k*ox:.1f}" y2="{y2 + k*oy:.1f}" stroke="{INK}" stroke-width="3"/>')
    for x, y, c in pts:
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{FILL[c][0]}" stroke="{FILL[c][1]}" stroke-width="2.5"/>')
    out.append('</g>')

ACYCLIC = [(-82, -30, 'g'), (-18, -42, 'g'), (22, 4, 'g'), (-20, 48, 'g'), (-92, 30, 'g'), (92, 14, 'g'), (90, -36, 'g')]
ACYCLIC_BONDS = [(0, 1, 1), (1, 2, 2), (2, 3, 1), (3, 4, 1), (4, 0, 1), (2, 5, 1), (5, 6, 1)]
LINKER = [(-105, 28, 'p'), (-58, -22, 'g'), (0, 14, 'y'), (62, -28, 'g'), (112, 8, 'p'), (0, 70, 'g')]
LINKER_BONDS = [(0, 1, 2), (1, 2, 1), (2, 3, 1), (3, 4, 1), (2, 5, 2)]

def heading(x, y, step, label):
    out.append(f'<circle cx="{x}" cy="{y}" r="21" fill="{INK}"/>')
    text(x, y + 8, step, 23, 700, '#fff')
    text(x + 36, y + 10, label, 30, 700, INK, 'start')

# input
box(610, 30, 380, 180, '#f7f7fa')
molecule(800, 100, ACYCLIC, ACYCLIC_BONDS)
text(800, 192, 'Acyclic structure', 26, 700)
arrow('M610 120 H250 V248')
arrow('M990 120 H1110 V248')

# legend
box(1180, 30, 390, 150, r=14)
out.append(f'<circle cx="1216" cy="68" r="13" fill="{FILL["p"][0]}" stroke="{FILL["p"][1]}" stroke-width="2.5"/>')
text(1242, 76, 'Anchor atom', 22, anchor='start')
text(1204, 116, 'u: initial molecule (context)', 22, anchor='start')
text(1204, 156, 'z<tspan dy="6" font-size="16">T</tspan><tspan dy="-6">: generated molecule at step T</tspan>', 22, anchor='start')

# 1. transformer
box(30, 262, 440, 500)
heading(68, 306, '1', 'Transformer')
for x, name in ((80, 'Encoder'), (280, 'Decoder')):
    for k in (2, 1, 0):
        box(x + k*10, 400 - k*10, 140, 230, '#cfeefb' if k == 0 else '#e9f7fd', '#6db9d9', r=12)
    out.append(f'<text transform="translate({x + 78} 515) rotate(-90)" font-size="28" text-anchor="middle" fill="{INK}">{name}</text>')
arrow('M220 455 H276')
for x, c in ((90, '#a9c4ee'), (180, '#bdf0c4'), (290, '#f3d3bc'), (380, '#bdf0c4')):
    out.append(f'<rect x="{x}" y="670" width="70" height="20" rx="4" fill="{c}"/>')
    arrow(f'M{x + 35} 664 V640')
text(250, 735, 'Predicts where to attach', 22, fill=MUTED)

# 2. equivariant diffusion
box(500, 262, 1070, 500)
heading(538, 306, '2', 'Equivariant diffusion')
XS = (690, 1035, 1385)
for x in XS[:2] + XS[2:]:
    molecule(x, 392, ACYCLIC, ACYCLIC_BONDS, faded=True, r=13)
    text(x + 125, 388, 'u', 26, 700, MUTED)
sub = lambda s: f'<tspan dy="6" font-size="17">{s}</tspan><tspan dy="-6">'
end = '</tspan>'
text(XS[0], 485, f'z{sub("T")} ~ N(f(u), I){end}', 24)
text(XS[1], 485, f'z{sub("t−1")} ~ p(z{end}{sub("t−1")} | z{end}{sub("t")}, u){end}', 24)
text(XS[2], 485, f'z{sub("0")} ~ p(z{end}{sub("0")} | z{end}{sub("1")}, u){end}', 24)
for dx, dy, c in ((-24, -10, 'g'), (8, -22, 'g'), (26, 8, 'g'), (-6, 16, 'g'), (12, -4, 'p'), (-12, -6, 'p'), (4, 12, 'p'), (-30, 10, 'y')):
    molecule(XS[0] + dx, 580 + dy, [(0, 0, c)], [], r=16)
box(890, 512, 290, 150, stroke=MUTED, dash=True, r=40)
for dx, dy, c in ((-80, -30, 'p'), (-72, 30, 'g'), (-10, 0, 'g'), (58, -36, 'p'), (10, 42, 'y'), (84, 22, 'g')):
    molecule(XS[1] + dx, 587 + dy, [(0, 0, c)], [])
molecule(XS[2], 565, LINKER, LINKER_BONDS)
arrow('M760 587 H874')
arrow('M1192 587 H1246')
text(XS[0], 718, 'Random noise', 24, 700)
text(XS[1], 704, 'Generative denoising', 24, 700)
text(XS[1], 734, 'process', 24, 700)
text(XS[2], 718, 'Linker', 24, 700)

# 3. attach
arrow('M250 762 V834')
arrow('M1385 762 V800 H720 V834')
box(30, 846, 1540, 310, '#f7f7fa')
heading(68, 890, '3', 'Attach')
molecule(280, 995, [(20, -80, 'p'), (88, -50, 'g'), (10, -10, 'g'), (-62, -18, 'g'), (-100, 32, 'g'), (-30, 66, 'p'), (54, 34, 'g')],
         [(0, 1, 1), (1, 2, 1), (2, 3, 2), (3, 4, 1), (4, 5, 1), (5, 6, 1), (6, 2, 1)])
text(280, 1104, 'Acyclic structure with', 24, 700)
text(280, 1134, 'cyclization points', 24, 700)
text(500, 1003, '+', 54, 700)
molecule(720, 990, [(-40, -76, 'p'), (-100, -40, 'g'), (-10, -6, 'y'), (84, -18, 'g'), (-64, 46, 'g'), (20, 58, 'p')],
         [(0, 1, 1), (1, 2, 1), (2, 3, 2), (2, 4, 1), (4, 5, 2)])
text(720, 1118, 'Linker', 24, 700)
arrow('M880 990 H990')
molecule(1280, 985, [(-110, -82, 'g'), (-30, -86, 'p'), (44, -86, 'p'), (112, -58, 'g'), (178, -12, 'y'), (258, -8, 'g'), (86, 28, 'g'), (2, 58, 'p'),
                     (-100, 60, 'p'), (-196, 60, 'g'), (-216, 12, 'g'), (-160, -30, 'g'), (-96, -2, 'g')],
         [(0, 1, 1), (1, 2, 1), (2, 3, 2), (3, 4, 1), (4, 5, 2), (4, 6, 1), (6, 7, 1), (7, 8, 1), (8, 9, 1), (9, 10, 1), (10, 11, 2), (11, 12, 1), (12, 8, 1), (11, 0, 1)])
text(1270, 1122, 'Macrocycle', 26, 700)

out.append('</svg>')
path = os.path.join(os.path.dirname(__file__), '..', 'public', 'projects', 'med-architecture.svg')
open(path, 'w', encoding='utf8').write('\n'.join(out))
