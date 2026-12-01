import json
c=json.load(open('film-remotion/public/cues.json')); W=c['words']; ws=lambda i:W[i]['s']
SC=[s['start'] for s in c['scenes']]; END=SC[-1]
S1,S2,S3,S4,S5,S6,S7,S8,S9,S10,S11,S12=SC[1:13]
sfx=[]; UNTIL={'hum','buzz','boil','riser','room','bees','wind','heartbeat','rumble','pour'}
def a(t,kind,gain,**k):
    if kind in UNTIL and 'dur' in k and 'until' not in k: k['until']=round(t+k.pop('dur'),2)
    sfx.append(dict(t=round(max(t,0),2),kind=kind,gain=round(gain,4),**k))
def pop(t,p=1.0,g=.016): a(t,'pop',g,pitch=p); a(t+.03,'clink',g*.45,pitch=p+.45)
def ladder(t,n=5,p=1.4): [a(t+i*.08,'clink',.011,pitch=p+i*.14) for i in range(n)]
def line(t,p=1.1): a(t,'pop',.012,pitch=p); a(t+.02,'klik',.006,pitch=1.5)
def scene(t): a(t-.12,'whoosh',.022,dur=.7); a(t+.1,'slide',.008,dur=.4); a(t+.15,'pop',.012,pitch=1.0)
def hit(t): a(t,'impact',.018); a(t+.02,'thunk',.016,pitch=.8); a(t+.03,'powerup',.014,dur=.6); ladder(t+.05)
def stone(t,p=.7,g=.018): a(t,'thunk',g,pitch=p); a(t+.02,'impact',g*.7); a(t+.05,'crunch',g*.5)
def num(t,p): a(t-.05,'whoosh',.014,dur=.35); stone(t+.1,.75); pop(t+.14,p,.018); ladder(t+.25,3,p+.3)
def card(t): a(t-.08,'whoosh',.014,dur=.4); a(t,'powerup',.011,dur=.6); ladder(t+.1,4,1.5)
def walk(t0,t1,g=.007,st=.42):
    t=t0;i=0
    while t<t1: a(t,'thunk',g,pitch=.8+.12*(i%2)); a(t+.05,'crunch',g*.6); t+=st;i+=1
def words(a0,b0):
    for i in range(a0,b0,2): a(ws(i),'klik',.0045,pitch=1.2+.06*(i%5))
a(.05,'room',.0025,until=END)
def leaves(t0,t1,n=12,g=.006):
    for i in range(n):
        x=t0+(t1-t0)*i/max(1,n-1); a(x,'klik',g,pitch=.7+.45*((i*7)%5)/5); a(x+.04,'hiss',g*.35,dur=.18)
def done(i): # daun di deret atas -> centang
    t=ws(i); a(t,'plip',.014,pitch=.9); pop(t+.18,1.35,.02); ladder(t+.24,4,1.5)
def drops(t0,t1,g=.004,st=.2):
    t=t0
    while t<t1: a(t,'plip',g,pitch=.8+.5*((t*7)%1)); a(t+.07,'klik',g*.5,pitch=1.8); t+=st
# hook + hitung
a(0,'impact',.02); a(0,'drop',.01,dur=.8); a(.05,'wind',.011,until=S2); leaves(.1,S2,46,.006); a(ws(1)-.1,'whoosh',.016,dur=1.0); a(ws(4),'riser',.005,until=ws(6)); hit(ws(6))
scene(S1); hit(ws(8)); [pop(ws(8)+.17*i,.8+.09*i,.014) for i in range(9)]; line(ws(10)); [a(ws(i),'clink',.01,pitch=1+.15*k) for k,i in enumerate((11,12,14,16))]; a(ws(14),'whoosh',.012,dur=.5); ladder(ws(16),4)
# 1
scene(S2); num(S2+.1,1.0); a(S2,'wind',.005,until=S3); a(ws(18),'slide',.01,dur=.4); line(ws(19)); a(ws(20),'zap',.012); a(ws(21),'snap',.02); a(ws(21)+.02,'thunk',.014,pitch=1.4); a(ws(22),'whoosh',.012,dur=.4); leaves(ws(23),ws(27)+.3,16); a(ws(23),'whoosh',.014,dur=1.2); pop(ws(24)-.1,1.2); done(24); words(20,28); line(ws(26)); ladder(ws(27),4)
# 2
scene(S3); num(S3+.1,.9); drops(S3,ws(41),.0035); a(S3,'rumble',.005,until=ws(40)); [pop(ws(i)-.1,.7+.08*k,.012) for k,i in enumerate((29,31,33,35))]; line(ws(32)); a(ws(36),'powerdown',.007,dur=.8); [a(ws(37)+.45*k,'plip',.012,pitch=.7) for k in range(4)]; a(ws(40),'whoosh',.018,dur=1.2); a(ws(40),'powerup',.012,dur=1); leaves(ws(40),ws(43)+.4,16); done(41); words(32,44); ladder(ws(43),5,1.4)
# 3
scene(S4); num(S4+.1,.85); a(S4,'heartbeat',.012,until=ws(49)); a(ws(45),'sizzle',.008,dur=1.4); a(ws(45),'riser',.004,until=ws(46)); line(ws(46)); leaves(ws(46),ws(49),12); done(47)
T=ws(49)-.12; scene(T); a(T,'boil',.008,until=S5); [a(T+.1+.52*k,'hiss',.007,dur=.35) for k in range(5)]; [a(T+.15+.21*k,'klik',.006,pitch=.6+.1*(k%4)) for k in range(12)]; line(ws(50)); a(ws(52),'sizzle',.012,dur=1.4); [a(ws(52)+.1*k,'crunch',.008) for k in range(14)]; hit(ws(55)); a(ws(55),'clink',.018,pitch=.8); words(49,56)
# 4
scene(S5); num(S5+.1,1.1); a(ws(57)-.1,'pour',.012,until=S6); drops(ws(57),S6,.004); [pop(ws(i)-.1,1+.15*k,.02) for k,i in enumerate((59,60,62))]; [leaves(ws(i),ws(i)+.5,6) for i in (59,60,62)]; a(ws(63),'whoosh',.014,dur=.9); [a(ws(63)+.12*k,'blub',.008,size=.6,pitch=1+.1*k) for k in range(8)]; pop(ws(63),1.3); done(63); words(58,66); ladder(ws(65),4)
# 5
scene(S6); num(S6+.1,.95); a(S6,'wind',.005,until=S7); a(ws(67),'slide',.01,dur=.5); line(ws(70)); pop(ws(71)-.1,1.2,.02); drops(ws(71),ws(74),.007,.16); a(ws(74)-.1,'whoosh',.014,dur=.5); walk(ws(74),ws(82),.009,.38); pop(ws(76)-.1,1.3); hit(ws(78)); leaves(ws(79),ws(81)+.5,16); done(80); line(ws(82)); [stone(ws(83)+.15*k,1.0+.12*k,.011) for k in range(5)]; a(ws(84),'powerup',.016,dur=.9); ladder(ws(84)+.1,7,1.2); words(70,86)
# 6
scene(S7); num(S7+.1,.9); a(S7,'hum',.004,until=S8); line(ws(87)); hit(ws(88)); [pop(ws(88)+.08*k,.8+.06*k,.01) for k in range(6)]; line(ws(92)); a(ws(93),'whoosh',.01,dur=.5); a(ws(94),'riser',.005,until=ws(96)); hit(ws(96)); pop(ws(97)-.1,1.5); a(ws(98),'whoosh',.018,dur=.6); a(ws(99)-.05,'impact',.02); a(ws(99),'powerup',.018,dur=1); ladder(ws(99),8,1.2); leaves(ws(99),ws(102)+.4,16); done(102); words(87,103)
# 7
scene(S8); num(S8+.1,1.05); walk(S8+.1,ws(105),.008,.34); a(ws(104)+.1,'snap',.018); pop(ws(105),1.2,.02); [a(ws(105)+.24*k,'thunk',.008,pitch=1.2) for k in range(8)]; [a(S8+.3+.3*k,'klik',.003,pitch=1.5) for k in range(16)]; line(ws(107)); line(ws(109)); leaves(ws(109),ws(111)+.5,20); done(111); a(ws(111),'powerup',.012,dur=.8); a(ws(112),'whoosh',.014,dur=.9); walk(ws(112),S9,.006,.34); words(105,114)
# 8
scene(S9); num(S9+.1,.9); [a(S9+.3+.33*k,'clink',.009,pitch=.9+.2*(k%3)) for k in range(6)]; [a(S9+.4+.4*k,'crunch',.006) for k in range(5)]; card(ws(117)); a(ws(117),'powerup',.01,dur=1.2); [a(ws(i)-.04,'clink',.0055,pitch=1.2+.07*k) for k,i in enumerate(range(118,130))]; ladder(ws(129)+.35,6,1.3); card(ws(130)); line(ws(131)); hit(ws(136)); words(131,139)
Z=ws(139)-.15; scene(Z); drops(Z,ws(142),.007,.11); a(Z,'wind',.006,until=ws(147)); line(ws(140)); [a(ws(140)+.16*k,'pop',.009,pitch=.8+.07*k) for k in range(12)]; line(ws(142)); a(ws(142),'powerup',.012,dur=1.4); ladder(ws(144),6,1.3); words(140,147)
M=ws(147)-.15; scene(M); line(ws(148)); leaves(ws(148),ws(151)+.5,18); a(ws(148),'whoosh',.014,dur=1.1); done(151); hit(ws(151))
# 9
scene(S10); num(S10+.1,.8); a(S10+.15,'blub',.018,size=1.0,pitch=.6); a(S10+.2,'impact',.014); a(S10+.3,'rumble',.006,until=ws(153)); line(ws(153)); a(ws(153),'powerup',.012,dur=.9); walk(ws(153),ws(155),.006,.3); pop(ws(154),1.3); a(ws(155)+.1,'clink',.012,pitch=1.1); a(ws(157),'powerdown',.007,dur=.5); line(ws(158)); a(ws(159)-.05,'whoosh',.024,dur=1.2); [a(ws(159)+.1*k,'clink',.009,pitch=1+.1*k) for k in range(11)]; leaves(ws(160),ws(162)+.3,12); done(160); hit(ws(162)); words(153,163)
# penutup
scene(S11); a(S11,'wind',.011,until=ws(171)); leaves(S11+.1,ws(167)+.2,30,.007); line(ws(165)); [stone(ws(166)+.2*k,.7-.05*k,.012) for k in range(4)]; a(ws(168)-.1,'drop',.012,dur=.8); a(ws(168),'rumble',.014,until=ws(171)); hit(ws(170)); a(ws(168),'heartbeat',.01,until=ws(171)); words(163,171)
line(ws(171)); a(ws(171),'slide',.012,dur=.6); a(ws(171),'powerup',.014,dur=1.2); a(ws(172)+.2,'thunk',.012,pitch=.8); ladder(ws(173),5,1.2); line(ws(174))
for k in range(4): a(ws(174)+.16*k,'snap',.014); a(ws(174)+.16*k,'glasscrack',.01); stone(ws(174)+.16*k+.5,.6+.06*k,.013)
[a(ws(175)+.07*k,'pop',.009,pitch=.8+.05*k) for k in range(18)]; ladder(ws(176),8,1.3); a(ws(176),'arp',.006) if False else None
scene(S12); hit(ws(177)); pop(ws(177)+.05,1.4,.02); a(ws(181),'whoosh',.014,dur=1.0); ladder(ws(182),4); line(ws(185)); pop(ws(187),1.5); [a(S12+.3+.3*k,'plip',.003,pitch=1.4+.1*(k%4)) for k in range(12)]; words(177,189)
a(END-.1,'whoosh',.02,dur=.7); pop(END+.1,1.0,.018); ladder(END+.3,5)
for d,p in((.9,1.1),(1.5,1.2),(2.0,1.35)): pop(END+d,p,.018); line(END+d+.1,p)
for d in(2.25,2.6,3.5,3.85): a(END+d,'clink',.012,pitch=2.0)
sfx.sort(key=lambda x:x['t'])
json.dump(dict(duration=round(c['duration'],3),narration=dict(file='voice/narasi.wav',at=0),beats=[dict(at=x) for x in SC],bed=dict(drops=[]),sfx=sfx),open('film/timeline.json','w'))
print(len(sfx),round(len(sfx)/c['duration'],2))
