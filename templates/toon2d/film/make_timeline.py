import json
# SFX #71 timbangan-khamr. TANPA musik. Event visual dari shots/k.txt (= EV di timing.ts), kata dari cues.json.
# Jalankan dari projects/timbangan-khamr/: /usr/bin/python3 -I film/make_timeline.py
c = json.load(open('film-remotion/public/cues.json'))
S = [s['start'] for s in c['scenes']]          # S[0]=0 … S[16]=CTA, S[17]=END
END = S[17]
K = {l.split(':')[0]: float(l.split(':')[1]) for l in open('shots/k.txt') if ':' in l}
W = c['words']
ws = lambda i: W[i]['s']
sfx = []
UNTIL = {'hum', 'buzz', 'boil', 'riser', 'room', 'bees', 'wind', 'heartbeat', 'rumble', 'pour'}
def a(t, kind, gain, **k):
    if kind in UNTIL and 'dur' in k and 'until' not in k: k['until'] = round(t + k.pop('dur'), 2)
    sfx.append(dict(t=round(max(t, 0.0), 2), kind=kind, gain=round(gain, 4), **k))
def title(t, p=1.0, g=0.02): a(t - 0.06, 'whoosh', g * 0.55, dur=0.35); a(t, 'pop', g, pitch=p)
def ladder(t, n=4, g=0.012, p0=1.4, dp=0.15, dt=0.08):
    for i in range(n): a(t + i * dt, 'clink', g * (1 - 0.08 * i), pitch=p0 + i * dp)
def card(t, p=1.0):
    a(t - 0.08, 'whoosh', 0.02, dur=0.5); a(t, 'powerup', 0.012, dur=0.8); ladder(t + 0.15, 3, 0.01, 1.3 * p, 0.12, 0.12)
def hi(t, p=1.5): a(t, 'clink', 0.012, pitch=p)
def pill(t, p=1.1): a(t, 'pop', 0.02, pitch=p); a(t + 0.05, 'slide', 0.01, dur=0.3)
def scene(t, g=0.024): a(t - 0.2, 'whoosh', g, dur=0.8)
def chip(t, p=1.2): a(t, 'pop', 0.018, pitch=p); a(t + 0.03, 'clink', 0.008, pitch=p + 0.4)
def coin(t, p=1.6): a(t + 0.42, 'clink', 0.02, pitch=p); a(t + 0.45, 'clink', 0.012, pitch=p * 1.3); a(t + 0.6, 'clink', 0.006, pitch=p * 1.1)
def stone(t, big=False): a(t + 0.4, 'thunk', 0.03 if big else 0.022, pitch=0.6 if big else 0.8); a(t + 0.42, 'impact', 0.016 if big else 0.01); a(t + 0.5, 'clink', 0.008, pitch=0.7)
def creak(t, g=0.01): a(t, 'scrape', g, dur=0.5); a(t + 0.05, 'slide', g * 0.6, dur=0.4)
def stamp(t): a(t, 'thunk', 0.03, pitch=0.9); a(t + 0.01, 'impact', 0.02); a(t + 0.03, 'klik', 0.016, pitch=0.6)
def mushaf(t0, t1, flip_until):
    a(t0 + 0.1, 'powerup', 0.012, dur=1.2); a(t0 + 0.2, 'hum', 0.004, until=t1)
    x = t0 + 0.3
    while x < flip_until: a(x, 'slide', 0.008, dur=0.12); x += 0.24
def steps(t0, t1, dt=0.42, g=0.006):
    x = t0
    while x < t1: a(x, 'thunk', g, pitch=1.4); x += dt

# ---- 1 HOOK ----
a(0.0, 'impact', 0.022); a(0.0, 'drop', 0.012, dur=1.2); a(0.02, 'powerup', 0.01, dur=0.8); a(0.05, 'room', 0.004, until=S[1])
a(K['jugGlow'], 'powerup', 0.012, dur=0.8); hi(K['jugGlow'] + 0.2, 1.3)
for i in range(3): coin(K['coins1'] + i * 0.15, 1.5 + 0.15 * i)
creak(K['coins1'] + 0.5, 0.008); stone(K['stone1'], True); creak(K['stone1'] + 0.6, 0.014)
stamp(K['stamp1'])
# ---- 2 orang bertanya ----
scene(S[1]); title(S[1] + 0.05, 0.95); a(S[1], 'wind', 0.006, until=S[2], strength=0.5, seed=3, gusts=1.0)
for k in ['q1', 'q2', 'q3', 'q4']: a(K[k], 'pop', 0.02, pitch=1.1 + 0.08 * ['q1', 'q2', 'q3', 'q4'].index(k))
a(K['beam2'], 'powerup', 0.016, dur=1.4); a(K['beam2'] + 0.2, 'riser', 0.006, until=K['mushaf2'] + 0.9)
a(K['mushaf2'] + 0.8, 'thunk', 0.012, pitch=1.2); ladder(K['mushaf2'] + 0.8, 4, 0.01, 1.6, 0.12)
chip(K['chip2'], 1.2)
# ---- 3 QS 2:219 ----
scene(S[2], 0.026); title(S[2] + 0.05, 1.0); mushaf(S[2], K['card3'], K['pill3'])
pill(K['pill3']); a(K['rays3'], 'powerup', 0.016, dur=1.0); ladder(K['rays3'] + 0.3, 5, 0.01, 1.5, 0.12, 0.12)
card(K['card3']); a(K['card3'], 'room', 0.004, until=S[3])
a(K['jug3'], 'pop', 0.022, pitch=0.9); a(K['jug3'] + 0.3, 'thunk', 0.012, pitch=1.1); hi(K['jug3'] + 0.1, 1.2)
a(K['arrows3'], 'pop', 0.022, pitch=1.1); a(K['arrows3'] + 0.1, 'rattle', 0.01, dur=0.8, rate=14); hi(K['arrows3'] + 0.1, 1.4)
stone(K['stone3'], True); creak(K['stone3'] + 0.45, 0.014); hi(K['stone3'] + 0.1, 1.0)
for k, p in [('coin3a', 1.5), ('coin3b', 1.7), ('coin3c', 1.9)]: coin(K[k], p)
a(K['coin3a'] + 0.3, 'pop', 0.014, pitch=1.4); hi(K['coin3c'] + 0.1, 1.7); creak(K['coin3c'] + 0.6, 0.006)
stone(K['stone3b']); creak(K['stone3b'] + 0.45, 0.016)
a(K['tilt3'], 'impact', 0.018); a(K['label3'], 'pop', 0.024, pitch=0.85); a(K['label3'] + 0.02, 'thunk', 0.014); hi(K['tilt3'] + 0.1, 1.0)
creak(K['lift3'], 0.012)
# ---- 4 perhatikan (zoom) ----
a(S[3] - 0.1, 'whoosh', 0.022, dur=1.2); a(S[3] + 0.1, 'riser', 0.006, until=S[3] + 1.3); title(S[3] + 0.05, 1.0)
a(K['lens4'], 'slide', 0.016, dur=0.7); a(K['lens4'] + 0.5, 'klik', 0.012, pitch=1.2)
a(K['ghost4'], 'pop', 0.022, pitch=0.9); a(K['ghost4'] + 0.05, 'hiss', 0.006, dur=0.4)
a(K['strike4'], 'scrape', 0.02, dur=0.35); a(K['strike4'] + 0.3, 'thunk', 0.012, pitch=0.9)
for i in range(5): a(K['glint4'] + i * 0.12, 'clink', 0.012, pitch=1.8 + 0.15 * i)
chip(K['chip4'], 1.3); title(ws(53) - 0.1, 1.05)
# ---- 5 timbangan ----
a(K['zoomOut5'] - 0.1, 'whoosh', 0.02, dur=1.0); title(S[4] + 0.05, 0.95)
coin(K['place5'], 1.6); stone(K['place5'] + 0.1); creak(K['place5'] + 0.6, 0.01)
a(K['glow5'], 'powerup', 0.014, dur=0.8); ladder(K['glow5'] + 0.2, 3, 0.01, 1.4, 0.12)
a(K['dial5'], 'pop', 0.018, pitch=1.2); a(K['dial5'] + 0.2, 'thread', 0.008, dur=1.4, rate=24)
a(K['left5'], 'klik', 0.016, pitch=1.0); a(K['left5'] + 0.02, 'whoosh', 0.008, dur=0.3)
a(K['right5'], 'klik', 0.016, pitch=0.8); a(K['right5'] + 0.02, 'whoosh', 0.008, dur=0.3)
a(K['lock5'], 'impact', 0.024); a(K['lock5'] + 0.02, 'thunk', 0.02, pitch=0.7); a(K['lock5'] + 0.05, 'pop', 0.02, pitch=0.8)
title(ws(70) - 0.1, 1.05)
# ---- 6 whip ke kota ----
a(K['whip6'] - 0.25, 'whoosh', 0.04, dur=0.6); a(K['whip6'] - 0.2, 'hiss', 0.01, dur=0.4); title(S[5] + 0.15, 1.0)
a(K['city6'], 'room', 0.006, until=S[6]); a(K['city6'], 'wind', 0.005, until=S[6], strength=0.4, seed=5, gusts=0.6)
for i in range(3): a(K['city6'] + 0.3 + i * 0.9, 'arc', 0.004, dur=0.6)
a(K['drop6'], 'whoosh', 0.02, dur=0.5); a(K['drop6'] + 0.45, 'impact', 0.03); a(K['drop6'] + 0.47, 'thunk', 0.024, pitch=0.6); creak(K['drop6'] + 0.55, 0.012)
chip(K['chip6'], 1.1); a(K['q6'], 'pop', 0.016, pitch=1.3)
# ---- 7 studi 2018 ----
scene(S[6], 0.026); title(S[6] + 0.05, 1.0); a(S[6], 'hum', 0.004, until=S[7])
a(K['year7'], 'impact', 0.022); a(K['year7'] + 0.02, 'pop', 0.024, pitch=0.9); ladder(K['year7'] + 0.2, 4, 0.01, 1.4, 0.12)
a(K['paper7'] - 0.05, 'whoosh', 0.02, dur=0.5); a(K['paper7'] + 0.35, 'slide', 0.014, dur=0.3); a(K['paper7'] + 0.45, 'klik', 0.012, pitch=1.1)
a(K['globe7'], 'pop', 0.024, pitch=0.85); a(K['globe7'] + 0.1, 'powerup', 0.012, dur=0.7)
for i in range(12): a(K['globe7'] + 0.2 + i * 0.09, 'plip', 0.006, pitch=1.0 + 0.08 * (i % 5))
a(K['flask7'], 'pop', 0.022, pitch=1.0); a(K['flask7'] + 0.2, 'boil', 0.005, until=K['graph7']); a(K['flask7'] + 0.15, 'clink', 0.014, pitch=1.9)
for i in range(4): a(K['flask7'] + 0.3 + i * 0.25, 'blub', 0.008, size=0.6, pitch=1.3 + 0.1 * i)
title(K['graph7'] - 0.05, 1.05); a(K['graph7'], 'pop', 0.022, pitch=1.0); a(K['graph7'] + 0.05, 'slide', 0.012, dur=0.4)
a(K['curve7'], 'riser', 0.008, until=K['curve7'] + 1.2); a(K['curve7'], 'scrape', 0.008, dur=1.1)
pill(K['graph7'] + 0.2, 1.1); a(K['safe7'], 'pop', 0.022, pitch=1.3); hi(K['safe7'] + 0.1, 1.8)
a(K['zero7'], 'impact', 0.024); a(K['zero7'] + 0.02, 'pop', 0.026, pitch=0.8); ladder(K['zero7'] + 0.2, 4, 0.012, 1.6, 0.14); pill(K['who23'], 1.2)
# ---- 8 WHO ----
scene(S[7], 0.026); title(S[7] + 0.05, 0.95); a(S[7], 'room', 0.004, until=S[8])
a(K['report8'], 'slide', 0.016, dur=0.4); a(K['report8'] + 0.3, 'klik', 0.014, pitch=1.0)
a(K['count8'], 'riser', 0.01, until=K['countEnd8']); x = K['count8']
while x < K['count8'] + 1.0: a(x, 'klik', 0.008, pitch=1.4 + (x - K['count8']) * 0.6); x += 0.06
a(K['count8'] + 1.0, 'impact', 0.026); a(K['count8'] + 1.02, 'thunk', 0.02, pitch=0.7)
a(K['glass8'], 'pop', 0.02, pitch=1.0); a(K['glass8'] + 0.25, 'slide', 0.014, dur=0.5); a(K['glass8'] + 0.75, 'thunk', 0.014, pitch=1.1); a(K['glass8'] + 0.8, 'hiss', 0.006, dur=1.2)
title(K['grid8'] - 0.05, 1.0)
for i in range(20): a(K['grid8'] + i * 0.035 + 0.05, 'pop', 0.007, pitch=1.3 + 0.03 * i)
a(K['gray8'], 'powerdown', 0.018, dur=0.9); a(K['gray8'] + 0.25, 'thunk', 0.016, pitch=0.6); chip(K['gray8'] + 0.25, 0.9); pill(K['pill8'], 1.1)
# ---- 9 bertahap ----
scene(S[8], 0.024); title(S[8] + 0.05, 0.95); a(S[8], 'wind', 0.005, until=S[9], strength=0.3, seed=8, gusts=0.5)
a(K['moon9'], 'powerup', 0.012, dur=1.0); ladder(K['moon9'] + 0.3, 3, 0.008, 1.7, 0.12); chip(K['moon9'] + 0.35, 1.1)
a(K['strike9'], 'scrape', 0.02, dur=0.35); a(K['strike9'] + 0.3, 'thunk', 0.012)
a(K['stair9'] - 0.1, 'whoosh', 0.02, dur=0.6); title(K['stair9'] - 0.05, 1.0)
for i in range(3): a(K['stair9'] + i * 0.12 + 0.2, 'thunk', 0.018, pitch=1.2 - 0.15 * i)
a(K['step1'], 'powerup', 0.014, dur=0.6); hi(K['step1'] + 0.1, 1.5)
a(K['step2'], 'powerup', 0.014, dur=0.6); hi(K['step2'] + 0.1, 1.7); title(K['step2'] - 0.05, 1.05); chip(K['chip9'], 1.2)
a(K['lock9'], 'klik', 0.016, pitch=0.8); a(K['lock9'] + 0.05, 'pop', 0.012, pitch=0.9)
# ---- 10 QS 4:43 ----
scene(S[9], 0.026); title(S[9] + 0.05, 1.0); mushaf(S[9], K['card10'], K['pill10'])
pill(K['pill10']); card(K['card10']); a(K['card10'], 'wind', 0.005, until=S[10], strength=0.4, seed=9, gusts=0.8)
steps(K['walk10'], K['stop10'], 0.34, 0.008); a(K['stop10'], 'thunk', 0.012, pitch=1.1); chip(K['stop10'] + 0.05, 1.1)
hi(ws(143), 1.6); hi(ws(148), 1.0)
a(K['clock10'], 'pop', 0.02, pitch=1.0)
x = K['clock10'] + 0.3
while x < K['spin10']: a(x, 'klik', 0.008, pitch=1.6); x += 0.5
a(K['spin10'], 'thread', 0.01, dur=1.2, rate=30); a(K['spin10'] + 1.1, 'clink', 0.016, pitch=1.8); chip(K['spin10'] + 1.05, 1.3); hi(ws(151), 1.8)
steps(K['enter10'], K['enter10'] + 1.0, 0.34, 0.008)
# ---- 11 kata terakhir ----
scene(S[10], 0.024); title(S[10] + 0.05, 0.95)
a(K['step3'], 'powerup', 0.018, dur=0.9); ladder(K['step3'] + 0.3, 4, 0.012, 1.5, 0.14); chip(K['step3'] + 0.15, 1.2)
a(K['jug11'] - 0.1, 'whoosh', 0.018, dur=0.5); title(K['jug11'] - 0.05, 1.0); a(K['jug11'] + 0.1, 'pop', 0.02, pitch=0.9)
a(K['wall11'], 'rumble', 0.012, until=K['wall11'] + 0.7, seed=4)
for i in range(6): a(K['wall11'] + i * 0.1, 'thunk', 0.012, pitch=0.8 + 0.05 * i)
a(K['wall11'] + 0.6, 'impact', 0.02)
a(K['tasbih11'], 'powerup', 0.014, dur=0.8)
for i in range(6): a(K['tasbih11'] + 0.1 + i * 0.07, 'klik', 0.008, pitch=1.6 + 0.05 * i)
chip(K['tasbih11'] + 0.15, 1.2); a(K['rug11'], 'powerup', 0.014, dur=0.8); chip(K['rug11'] + 0.15, 1.4)
# ---- 12 QS 5:91 ----
scene(S[11], 0.026); title(S[11] + 0.05, 1.0); mushaf(S[11], K['card12'], K['pill12'])
pill(K['pill12']); card(K['card12']); a(K['card12'], 'room', 0.004, until=S[12])
hi(ws(178), 1.6); hi(ws(182), 1.8); a(K['lock12'] - 0.5, 'riser', 0.008, until=K['lock12'])
a(K['lock12'], 'klik', 0.03, pitch=0.7); a(K['lock12'] + 0.02, 'thunk', 0.024, pitch=0.8); a(K['lock12'] + 0.04, 'clink', 0.014, pitch=1.2)
stamp(K['chip12'])
# ---- 13 sahabat ----
scene(S[12], 0.026); title(S[12] + 0.05, 1.0); a(S[12], 'wind', 0.006, until=K['map13'] + 0.5, strength=0.5, seed=12, gusts=1.0); pill(K['b1'], 1.1)
for k, p in [('b1', 1.0), ('b2', 1.1), ('b3', 1.2), ('b4', 1.3)]: a(K[k], 'pop', 0.022, pitch=p); a(K[k] + 0.03, 'slide', 0.006, dur=0.2)
title(K['jars13'] - 0.05, 0.95)
for i in range(4): a(K['jars13'] + i * 0.08, 'thunk', 0.012, pitch=1.0 + 0.08 * i)
for k in ['tip1', 'tip2', 'tip3', 'tip4']:
    a(K[k], 'scrape', 0.01, dur=0.3); a(K[k] + 0.3, 'crunch', 0.03, size=1.2); a(K[k] + 0.31, 'thunk', 0.016, pitch=0.7); a(K[k] + 0.35, 'blub', 0.016, size=1.4, pitch=0.7, bass=0.4)
a(K['tip1'] + 0.4, 'pour', 0.008, dur=2.2, start=0.1, end=0.3, height=0.25)
a(K['flow13'], 'hiss', 0.01, dur=1.2); a(K['flow13'] + 0.1, 'blub', 0.012, size=1.2, pitch=0.9)
a(K['map13'] - 0.1, 'whoosh', 0.022, dur=0.8)
for i in range(5): a(K['map13'] + i * 0.22, 'blub', 0.01, size=1.0, pitch=0.8 + 0.06 * i); a(K['map13'] + i * 0.22 + 0.05, 'hiss', 0.004, dur=0.6)
chip(K['map13'] + 0.3, 1.0)
# ---- 14 payoff ----
scene(S[13] + 0.1, 0.026); title(S[13] + 0.15, 1.0); a(S[13] + 0.1, 'room', 0.004, until=S[16])
a(K['glowL14'], 'powerup', 0.014, dur=0.7)
for i in range(4): a(K['glowL14'] + 0.2 + i * 0.12, 'clink', 0.012, pitch=1.7 + 0.15 * i)
stamp(K['stamp14'])
a(K['close14'], 'whoosh', 0.026, dur=0.4); a(K['close14'] + 0.28, 'thunk', 0.016, pitch=0.9); title(K['close14'] - 0.05, 1.0)
a(K['open14'], 'whoosh', 0.03, dur=0.8); a(K['open14'] + 0.05, 'hiss', 0.008, dur=0.6); a(K['open14'] + 0.3, 'powerup', 0.014, dur=0.7)
title(ws(217) - 0.1, 1.05); a(K['spotL14'], 'klik', 0.02, pitch=0.9); a(K['spotL14'] + 0.02, 'hum', 0.004, until=S[15] + 0.4)
a(K['spotR14'], 'klik', 0.02, pitch=0.8)
a(K['drop14'], 'impact', 0.03); a(K['drop14'] + 0.02, 'thunk', 0.024, pitch=0.6); creak(K['drop14'] + 0.1, 0.014); a(K['drop14'] + 0.1, 'pop', 0.02, pitch=0.8)
# ---- 15 1.400 tahun ----
title(S[14] + 0.05, 0.95); a(K['tl15'], 'slide', 0.016, dur=0.8); a(K['tl15'] + 0.05, 'pop', 0.016, pitch=0.9); a(K['tlNow15'], 'pop', 0.02, pitch=1.2); hi(K['tlNow15'] + 0.05, 1.7)
for k in ['data1', 'data2', 'data3']: a(K[k], 'whoosh', 0.012, dur=0.4); a(K[k] + 0.45, 'thunk', 0.018, pitch=0.8); a(K[k] + 0.47, 'clink', 0.01, pitch=1.2)
a(K['tilt15'], 'impact', 0.026); creak(K['tilt15'] + 0.05, 0.016); a(K['tilt15'] + 0.1, 'rumble', 0.008, until=K['tilt15'] + 0.8, seed=6)
# ---- 16 agar kamu berpikir ----
a(K['card16'] - 0.1, 'whoosh', 0.02, dur=0.6); a(K['card16'], 'powerup', 0.016, dur=1.2); ladder(K['card16'] + 0.3, 5, 0.012, 1.4, 0.12, 0.14)
# ---- 17 CTA ----
scene(S[16], 0.024); title(S[16] + 0.05, 1.05)
a(K['phone'], 'slide', 0.018, dur=0.4); a(K['phone'] + 0.3, 'pop', 0.02, pitch=1.0)
a(K['send'], 'klik', 0.02, pitch=1.3); a(K['send'] + 0.05, 'pop', 0.024, pitch=1.3)
a(K['fly'], 'whoosh', 0.02, dur=1.0); a(K['fly'] + 0.1, 'arc', 0.008, dur=0.8); ladder(K['fly'] + 0.3, 3, 0.01, 1.7, 0.12)
a(END - 0.15, 'whoosh', 0.04, dur=1.0); a(END, 'powerup', 0.03, dur=0.8)
for i in range(3): a(END + 0.15 + i * 0.1, 'clink', 0.018, pitch=1.5 + i * 0.2)
a(END + 0.88, 'pop', 0.022, pitch=1.0); a(END + 0.92, 'whoosh', 0.012, dur=0.3)
a(END + 1.48, 'pop', 0.02, pitch=1.2); a(END + 1.55, 'clink', 0.012, pitch=1.7)
a(END + 2.0, 'klik', 0.016, pitch=1.3)

# ---- caption: klik halus tiap ±1,1 dtk ----
last = -9
for w in W:
    if w['s'] - last < 1.1 or w['s'] > END: continue
    a(w['s'] - 0.02, 'klik', 0.0035, pitch=1.4); last = w['s']

json.dump(dict(duration=c['duration'], narration=dict(file='voice/narasi.wav', at=0), beats=[dict(at=0)], bed=dict(drops=[]),
               sfx=sorted(sfx, key=lambda x: x['t'])), open('film/timeline.json', 'w'), indent=1)
print('sfx', len(sfx))
