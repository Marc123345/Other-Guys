"""Draws public/img/tri-state-map.svg: The Other Guys Construction's area around Carthage, IL.

Usage: python3 scripts/make-map.py <counties.geojson>
  counties: plotly/datasets geojson-counties-fips.json
Same look as the Carolinas map. Dashed rings at 75 miles (the radius on
theotherguysconstructionil.com) and 100 miles (takes in every town on their
Areas page, including the Quad Cities and Peoria).
"""
import json, math, sys

COUNTIES = sys.argv[1]
OUT = 'public/img/tri-state-map.svg'

HOME = (-91.137, 40.414)  # Carthage
LON0, LON1, LAT0, LAT1 = -93.05, -89.2, 38.98, 41.88
K = math.cos(math.radians(40.4))
W = 1560
SCALE = W / ((LON1 - LON0) * K)
H = round((LAT1 - LAT0) * SCALE)

def xy(lon, lat):
    return ((lon - LON0) * K * SCALE, (LAT1 - lat) * SCALE)

def miles(lon, lat):
    return math.hypot((lat - HOME[1]) * 69.0, (lon - HOME[0]) * 69.0 * K)

def rings(geom):
    polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
    return [ring for poly in polys for ring in poly]

def path(geom):
    return ''.join('M' + 'L'.join('{:.1f},{:.1f}'.format(*xy(*p[:2])) for p in r) + 'Z' for r in rings(geom))

def in_view(geom):
    return any(LON0 - .5 < lon < LON1 + .5 and LAT0 - .5 < lat < LAT1 + .5 for r in rings(geom) for lon, lat, *_ in r)

TIER = {
    '17001': 't1',                                  # Adams IL (Quincy)
    '19163': 't1', '17161': 't1',                   # Scott IA, Rock Island IL (Quad Cities)
    '17143': 't1', '17179': 't1',                   # Peoria, Tazewell IL (Peoria, Pekin)
    '19057': 't2', '19139': 't2',                   # Des Moines, Muscatine IA
    '17095': 't2', '17109': 't2', '17187': 't2',    # Knox, McDonough, Warren IL
    '19111': 't2',                                  # Lee IA (Keokuk, Fort Madison)
    '29127': 't2',                                  # Marion MO (Hannibal, Palmyra)
    '17137': 't3',                                  # Morgan IL (Jacksonville)
}
HOME_FIPS = '17067'
FILL = {'t1': '#D9A90C', 't2': '#8A6A12', 't3': '#54451A'}
STROKE = {'t1': '#F2C230', 't2': '#D9A90C', 't3': '#B8901A'}

counties = json.load(open(COUNTIES))['features']
out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Arial, Helvetica, sans-serif">',
       f'<defs><clipPath id="v"><rect width="{W}" height="{H}" rx="18"/></clipPath></defs><g clip-path="url(#v)">',
       f'<rect width="{W}" height="{H}" fill="#121215"/>']
base, hi = [], []
for f in counties:
    if f['id'][:2] not in ('17', '19', '29') or not in_view(f['geometry']):
        continue
    d = path(f['geometry'])
    if f['id'] in TIER:
        t = TIER[f['id']]
        hi.append(f'<path d="{d}" fill="{FILL[t]}" stroke="{STROKE[t]}" stroke-width="2.5"/>')
    elif f['id'] == HOME_FIPS:
        hi.append(f'<path d="{d}" fill="#3a3a40" stroke="#fff" stroke-width="3" stroke-dasharray="10 7"/>')
    else:
        base.append(f'<path d="{d}" fill="#232327" stroke="#34343a" stroke-width="1.2"/>')
out += base + hi

seg = {}
for f in counties:
    st = f['id'][:2]
    if st not in ('17', '19', '29'):
        continue
    for r in rings(f['geometry']):
        for a, b in zip(r, r[1:]):
            key = tuple(sorted([(round(a[0], 4), round(a[1], 4)), (round(b[0], 4), round(b[1], 4))]))
            seg.setdefault(key, set()).add(st)
d = ''.join('M{:.1f},{:.1f}L{:.1f},{:.1f}'.format(*xy(*a), *xy(*b)) for (a, b), v in seg.items() if len(v) > 1)
out.append(f'<path d="{d}" fill="none" stroke="#d4d4da" stroke-width="3" stroke-linecap="round"/>')

hx, hy = xy(*HOME)
for mi, dash in ((75, '14 10'), (100, '6 10')):
    out.append(f'<circle cx="{hx:.0f}" cy="{hy:.0f}" r="{mi / 69.0 * SCALE:.0f}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-dasharray="{dash}"/>')

def label(x, y, text, size=40, anchor='start', fill='#fff'):
    return (f'<text x="{x:.0f}" y="{y:.0f}" font-size="{size}" font-weight="700" text-anchor="{anchor}" '
            f'fill="{fill}" stroke="#000" stroke-width="7" paint-order="stroke" stroke-linejoin="round">{text}</text>')

for mi in (75, 100):
    r = mi / 69.0 * SCALE
    a = math.radians(-128)
    out.append(label(hx + r * math.cos(a), hy - r * math.sin(a) + 12, f'{mi} mi', size=34, anchor='middle', fill='#e6e6ea'))

for name, lon, lat in [('IOWA', -92.45, 41.72), ('ILLINOIS', -89.75, 39.1), ('MISSOURI', -92.45, 39.1)]:
    x, y = xy(lon, lat)
    out.append(f'<text x="{x:.0f}" y="{y:.0f}" fill="#6b6b73" font-size="36" font-weight="700" letter-spacing="9" text-anchor="middle">{name}</text>')

MARKETS = [  # (n, label, lon, lat, anchor, dy)
    (1, 'Quincy', -91.41, 39.936, 'end', 14),
    (2, 'Quad Cities', -90.55, 41.50, 'start', 14),
    (3, 'Peoria · Pekin', -89.59, 40.69, 'end', -44),
    (4, 'Burlington · Muscatine', -91.18, 40.88, 'end', 14),
    (5, 'Galesburg · Macomb', -90.37, 40.95, 'start', 14),
    (6, 'Keokuk · Fort Madison', -91.36, 40.50, 'end', 14),
    (7, 'Hannibal', -91.40, 39.72, 'end', 14),
    (8, 'Jacksonville', -90.23, 39.73, 'start', 14),
]
for n, name, lon, lat, anchor, dy in MARKETS:
    x, y = xy(lon, lat)
    t1 = n <= 3
    out.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="30" fill="{"#F2C230" if t1 else "#000"}" stroke="{"#000" if t1 else "#D9A90C"}" stroke-width="4"/>')
    out.append(f'<text x="{x:.0f}" y="{y + 12:.0f}" font-size="34" font-weight="800" text-anchor="middle" fill="{"#000" if t1 else "#D9A90C"}">{n}</text>')
    dx = 42 if anchor == 'start' else -42
    if dy < 0:
        dx = 10
    out.append(label(x + dx, y + dy, name, anchor=anchor))

star = []
for i in range(10):
    r = 26 if i % 2 == 0 else 10
    a = math.pi / 2 + i * math.pi / 5
    star.append(f'{hx + r * math.cos(a):.1f},{hy - r * math.sin(a):.1f}')
out.append(f'<polygon points="{" ".join(star)}" fill="#fff" stroke="#000" stroke-width="3"/>')
out.append(label(hx + 32, hy + 14, 'Carthage', size=38))
out.append('</g></svg>')
open(OUT, 'w').write('\n'.join(out))
print(OUT, W, H)
for name, lon, lat in [('Quincy', -91.41, 39.936), ('Davenport', -90.578, 41.524), ('Moline', -90.515, 41.507), ('Peoria', -89.589, 40.694),
                       ('Pekin', -89.641, 40.568), ('Burlington', -91.113, 40.808), ('Muscatine', -91.043, 41.424), ('Galesburg', -90.371, 40.948),
                       ('Macomb', -90.672, 40.459), ('Keokuk', -91.385, 40.397), ('Fort Madison', -91.315, 40.630),
                       ('Hannibal', -91.358, 39.708), ('Jacksonville', -90.229, 39.734), ('Mount Sterling', -90.763, 39.987),
                       ('Kewanee', -89.925, 41.245), ('Mount Pleasant', -91.558, 40.964)]:
    print(f'  {name}: {miles(lon, lat):.0f} mi')
