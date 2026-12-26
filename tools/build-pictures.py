"""Writes pictures.js. Needs the free sets in a folder (npm i --ignore-scripts @iconify-json/fluent-emoji-flat @iconify-json/mdi
@iconify-json/game-icons @iconify-json/healthicons react-native-body-highlighter) and body.json (front/back paths of the last one).
Usage: python3 -I tools/build-pictures.py FOLDER"""
import json, sys, os
root = sys.argv[1]
SETS = {}
for short, name in dict(f='fluent-emoji-flat', m='mdi', g='game-icons', h='healthicons').items():
    SETS[short] = json.load(open(f'{root}/node_modules/@iconify-json/{name}/icons.json'))
C = dict(N='#2b3f7a', G='#8794a8', L='#c3ccd9', R='#c22437', W='#b9793f', Y='#ffc73a', E='#1f9d63', K='#39435a', B='#3f8fd9')
def d(text):
    """Own drawings on a 48 x 48 grid: shapes separated by ';'. r=x,y,w,h,round  c=x,y,r  p=path  s=path as a line, with width."""
    out = ''
    for item in text.split(';'):
        kind, color, rest = item.strip().split(' ', 2); col = C[color]
        if kind == 'r': x, y, w, h, *q = rest.split(','); out += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{q[0] if q else 1}" fill="{col}"/>'
        elif kind == 'c': x, y, q = rest.split(','); out += f'<circle cx="{x}" cy="{y}" r="{q}" fill="{col}"/>'
        elif kind == 'o': x, y, q, w = rest.split(','); out += f'<circle cx="{x}" cy="{y}" r="{q}" fill="none" stroke="{col}" stroke-width="{w}"/>'
        elif kind == 'p': out += f'<path fill="{col}" d="{rest}"/>'
        elif kind == 's': w, path = rest.split(' ', 1); out += f'<path fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" d="{path}"/>'
    return out
RING = 'o G 24,7,4,2.5'
OWN = {
 'boiler': 'r L 10,4,28,36,4;c R 24,18,6;p Y M24 13q6 6 0 10-6-4 0-10z;r G 15,31,18,3;s G 3 M17 40v5M31 40v5', 'radiator2': 'r L 4,12,40,26,4;s G 3 M12 14v22M20 14v22M28 14v22M36 14v22;s G 3 M9 38v5M39 38v5;s R 2 M14 8q3-3 0-6M24 8q3-3 0-6M34 8q3-3 0-6',
 'floor': 'p W M2 30 14 14h32L46 30v12H2z;s K 1.500 M2 30h44M14 14 6 42M24 14v28M35 14l7 28M9 22h33', 'wall': 'r R 3,6,42,36,2;s L 2 M3 15h42M3 24h42M3 33h42M17 6v9M31 6v9M10 15v9M24 15v9M38 15v9M17 24v9M31 24v9M10 33v9M24 33v9M38 33v9', 'ceiling': 'p L M2 6h44l-9 12H11z;s G 2.500 M24 12v12;p Y M16 32q0-9 8-9t8 9z;c Y 24,34,3',
 'wardrobe2': 'r W 7,3,34,40,2;s K 2 M24 4v38;c K 21,24,1.500;c K 27,24,1.500;r K 10,43,5,3;r K 33,43,5,3', 'drawers': 'r W 6,6,36,36,3;s K 2 M6 18h36M6 30h36;r K 20,11,8,3;r K 20,23,8,3;r K 20,35,8,3', 'shelf2': 's W 4 M6 6v38M42 6v38M6 16h36M6 29h36M6 42h36;r R 11,6,4,8;r B 16,5,4,9;r E 21,7,4,7;r Y 28,20,4,7;r R 33,19,4,8',
 'rug': 'r R 5,12,38,24,2;r Y 10,17,28,14,1;r B 15,21,18,6,1;s K 1.500 M5 14H1M5 20H1M5 26H1M5 32H1M43 14h4M43 20h4M43 26h4M43 32h4', 'pillow2': 'p B M6 14q18-6 36 0 4 10 0 20-18 6-36 0-4-10 0-20z;s L 2 M12 18q12-3 24 0', 'blanket2': 'p R M6 10h36v28q-18 6-36 0z;s Y 3 M7 18h34M7 26h34M7 34h34', 'sheet3': 'p L M4 14h40v22q-20 6-40 0z;p B M4 14h40v7H4z',
 'pot2': 'r G 9,18,30,22,4;s K 4 M4 24h5M39 24h5M8 16h32;c K 24,12,2.500', 'pan2': 'c K 18,26,15;c G 18,26,11;s K 5 M33 26h13', 'lid': 'p G M5 30Q8 14 24 14t19 16z;c K 24,11,3.500;r K 3,30,42,4,2', 'moka': 'p G M14 4h18l3 16-5 4 6 20H12l6-20-5-4z;s K 4 M35 9q8 1 7 14;c K 23,4,2.500', 'dishwasher': 'r L 6,4,36,40,3;r G 10,9,28,4;r B 10,17,28,22,3;c L 18,28,5;c L 30,28,5',
 'sink': 'p L M4 24h40l-5 16H9z;s G 4 M24 24V10q0-5 6-5t6 6;c B 36,16,2', 'fork2': 's G 3 M24 44V20M16 5v10q0 6 8 6t8-6V5M24 5v12', 'glass2': 'p B M12 18h24l-3 26H15z;s G 2.500 M10 5h28l-5 39H15z', 'napkin': 'p L M6 38 24 8l18 30z;p B M24 8l18 30H24z', 'towel2': 'r B 10,6,28,36,2;r L 10,30,28,4;s G 3 M4 6h40',
 'tp': 'r L 14,10,26,22,3;c G 14,21,11;c W 14,21,4;p L M30 32h10v12l-3-3-3 3-2-3-2 2z', 'toothpaste': 'p L M8 10h6l24 20-8 10L8 18z;r R 4,9,7,10,2;p B M18 18l14 12-4 6-14-12z', 'washing': 'r L 6,3,36,42,4;c G 24,27,13;c B 24,27,9;r G 10,7,12,4;c R 35,9,2.500', 'detergent': 'p B M12 14h22v30H12z;s B 5 M34 20q8 2 6 14h-6;r Y 16,4,12,10,2;c L 23,28,6', 'clothes': 's G 2.500 M2 8q22 8 44 0;p R M8 11l6 1 6-1v14H8z;p B M27 12l5 1 7-2v20h-4v-9h-3v9h-5z', 'cloth': 'p Y M8 10q16 6 32 0-6 16 0 28-16-4-32 0 6-14 0-28z;s W 1.500 M14 18q10 3 20 0M14 28q10 2 20 0',
 'flour': 'p W M10 10h28l3 34H7z;p L M12 4h24l2 8H10z;c L 24,28,8', 'chickpeas': 'c W 15,18,8;c W 33,17,8;c W 24,32,9;c Y 13,16,2;c Y 31,15,2;c Y 22,30,2', 'lentils': 'c E 14,16,6;c E 30,14,6;c E 22,26,6;c E 36,28,6;c E 13,34,6;c E 28,38,6', 'oil': 'p Y M18 16h12q5 5 5 10v18H13V26q0-5 5-10z;r K 20,4,8,12,2;c E 24,31,5', 'vinegar': 'p R M18 16h12q5 5 5 10v18H13V26q0-5 5-10z;r K 20,4,8,12,2;r L 16,28,16,9', 'pepper2': 'r L 14,16,20,28,3;p K M14 16q0-11 10-11t10 11z;c L 20,11,1.200;c L 24,9,1.200;c L 28,11,1.200;c K 20,28,1.500;c K 27,33,1.500;c K 22,38,1.500', 'sugar': 'p L M6 20 18 14 30 20 18 26z;p G M6 20v14l12 6V26z;p L M30 20v14l-12 6V26z;p L M26 12l9-5 9 5-9 5z;p G M26 12v10l9 5V17z;p L M44 12v10l-9 5V17z', 'tin': 'r G 10,8,28,34,4;r R 10,15,28,20;c Y 24,25,6', 'ham': 'p R M10 26Q8 8 26 8t16 16-14 18-18-16z;c L 28,22,5;c R 28,22,2', 'yogurt': 'p L M10 14h28l-4 30H14z;r B 8,9,32,6,2;c R 24,29,6', 'mozz': 'c L 24,26,17;s G 1.500 M14 20q8-6 18-3;p E M20 8q8-7 12 2-7 5-12-2z',
 'aisle': 's G 3 M4 44V8h12v36M32 44V8h12v36M4 20h12M4 32h12M32 20h12M32 32h12;r R 6,12,4,8;r B 11,13,4,7;r Y 34,24,4,8;r E 39,25,4,7;r R 6,24,4,8', 'counter': 'r L 4,24,40,20,2;r B 4,14,40,10,3;c R 13,19,3;c Y 24,19,3;c R 35,19,3', 'till': 'r G 8,20,32,18,3;r K 4,38,40,6,2;r B 14,6,20,12,2;s L 2 M14 26h20M14 32h20', 'discount': 'p R M24 2l6 5 8-1 2 8 6 6-4 7 1 8-8 3-5 6-7-4-8 3-4-7-7-4 2-8-3-7 7-5 2-8 8 1z;s L 3 M16 32 32 16;c L 18,18,3;c L 30,30,3', 'jar': 'r L 10,14,28,30,5;r Y 12,22,24,20,4;r R 10,5,28,8,2', 'packet': 'p R M10 6h28l-2 5 2 32-2 1H12l-2-1 2-32z;r Y 16,18,16,14,2', 'slice': 'p Y M6 34 42 16v18z;p R M6 34 42 16v-5L6 30z;r W 6,34,36,6',
 'throat': 'c W 24,14,11;r W 18,22,12,12;p B M6 44q2-12 18-12t18 12z;c R 24,30,4;s R 2 M14 28l-4-3M34 28l4-3', 'syrup': 'p R M13 18h22v26H13z;r L 16,26,16,12;r K 18,4,12,10,2;r R 19,13,10,6', 'creamtube': 'p L M12 6h24l-4 30H16z;r B 17,36,14,8,2;r R 17,16,14,6', 'drops': 'p B M24 4q14 16 14 26a14 14 0 0 1-28 0Q10 20 24 4z;s L 3 M17 30q1 6 7 7', 'bandage2': 'c L 20,24,16;c G 20,24,6;s L 8 M20 39h24;s R 3 M20 20v8M16 24h8', 'xray': 'r K 6,4,36,40,3;s L 3 M24 9v28M15 14h18M14 21h20M15 28h18', 'burn': 'p R M24 3q14 14 13 26a13 13 0 0 1-26 0q0-8 6-13 1 7 5 8 5-8 2-21z;p Y M24 26q7 6 5 12a5.500 5.500 0 0 1-11 0q1-6 6-12z', 'fracture': 'p L M8 6q5-4 8 2l9 11-5 3-9-10q-7 0-3-6zM40 42q-5 4-8-2l-9-11 5-3 9 10q7 0 3 6z;s R 3 M16 28l6-3M26 24l6-3', 'swollen': 'p W M14 4h14v22q14 2 16 12 0 6-6 6H16q-6 0-5-8z;c R 22,30,6',
 'barbell': 'r G 1,22.5,46,3;r K 7,10,5,28,2;r R 13,15,3.5,18;r K 36,10,5,28,2;r R 31.500,15,3.5,18',
 'ezbar': 's G 3 M2 24h13l4-4 5 8 5-8 4 4h13;r K 5,13,4,22,2;r K 39,13,4,22,2',
 'plate': 'c K 24,24,21;o L 24,24,14,1.5;c L 24,24,4;r K 23,2,2,8',
 'clips': 'o G 20,29,12,4;s G 3.5 M28 19 38 9M31 24 43 17;c R 39,8,4;c R 43,17,4',
 'rope': RING + ';s W 5 M23 13 13 38M25 13 35 38;c K 12,40,4.5;c K 36,40,4.5',
 'straightbar': RING + ';s G 2.5 M24 11v14;s G 5 M5 28h38;s K 6 M7 28h9M32 28h9',
 'vbar': RING + ';s G 2.5 M24 11v6;s G 5 M8 38 24 19 40 38;s K 6 M8 38l6-7M40 38l-6-7',
 'latbar': RING + ';s G 2.5 M24 11v12;s G 4.5 M3 35 10 25H38L45 35;s K 5.5 M3 35l5-7M45 35l-5-7',
 'handle': RING + ';s K 3 M24 11 12 33M24 11 36 33;s R 7 M13 35h22',
 'triangle': RING + ';s G 3.5 M24 11 11 24v14M24 11 37 24v14;s K 7 M11 28v11M37 28v11',
 'anklestrap': 'r K 6,20,36,18,8;r L 11,27,26,4,2;o G 24,13,5,3',
 'belt': 'r W 2,17,44,14,5;r G 19,13,13,22,3;r W 23,18,5,12;r K 34,23,2,2;r K 38,23,2,2;r K 42,23,2,2',
 'wrap': 'o R 19,24,13,7;c L 19,24,4;s R 7 M20 37h22',
 'straps': 's K 5 M12 8c-8 14 0 26 10 26s16-10 8-18-16 2-12 10l20 14',
 'chalk': 'p L M8 18 24 10 40 18 24 26z;p G M8 18v16l16 8V26z;p L M40 18v16l-16 8V26z',
 'mat': 'p B M10 14h30l6 22H16z;c N 11,25,9;c B 11,25,5;c N 11,25,2',
 'bands': 'o E 18,24,13,4.5;o R 31,24,11,4',
 'roller': 'r E 12,14,30,20,3;c N 12,24,10;c L 12,24,6;s N 2 M22 14v20M30 14v20',
 'fitball': 'c B 24,24,20;s L 2 M8 15q16 9 32 0M5 25q19 10 38 0M9 36q15 6 30 0',
 'medball': 'c R 24,24,19;s K 3 M24 5v38M5 24h38;c L 24,24,5',
 'stepbox': 'p B M8 18h32l4 8H4z;p N M4 26h40v6H4z;p K M7 32h7v5H7zM34 32h7v5h-7z',
 'rings': 's K 2.5 M13 2v20M35 2v20;o W 13,31,9,4;o W 35,31,9,4',
 'abwheel': 's G 4 M4 24h40;c K 24,24,16;o L 24,24,10,2;c R 24,24,4;s R 6 M4 24h6M38 24h6',
 'bench': 'r K 4,18,40,7,3;s G 3.5 M11 26v14M37 26v14M7 40h8M33 40h8',
 'incline': 's K 7 M10 10 26 28M28 30h13;s G 3.5 M26 32v9M38 32v9M14 41h28',
 'scott': 's K 7 M22 14 36 28;s K 6 M6 30h11;s G 3.5 M28 24v17M11 32v9M6 41h30',
 'rack': 's G 3.5 M12 4v40M36 4v40M7 44h34M12 6h24;s K 2.5 M2 18h44;r K 4,9,4,18;r K 40,9,4,18',
 'cage': 's G 3 M8 8v34M24 4v38M40 8v34M8 8 24 4l16 4M8 42h32M8 28h32;s R 3 M3 20h42',
 'pullup': 's G 4 M9 44V6h30v38;s R 4 M14 6h20;s G 3 M4 44h10M34 44h10',
 'dips': 's G 3.5 M8 44V18h22M18 44V26h24M40 26v18;s R 5 M12 18h18M22 26h18',
 'dumbrack': 's G 3 M6 44V12M42 44V12M6 22h36M6 38h36;r K 10,14,4,7;r G 13,16.500,6,2;r K 18,14,4,7;r K 27,14,4,7;r G 30,16.500,6,2;r K 35,14,4,7;r R 10,30,4,7;r G 13,32.500,6,2;r R 18,30,4,7;r R 27,30,4,7;r G 30,32.500,6,2;r R 35,30,4,7',
 'cables': 's G 3 M8 44V5h16v39M4 44h26;r K 11,24,10,17;s R 2 M12 28h8M12 32h8M12 36h8;s N 1.5 M24 8 38 24;s R 4 M34 26h9',
 'latmachine': 's G 3 M10 44V5h22M6 44h36;r K 7,24,7,18;s N 1.5 M31 5v8;s R 3 M20 17l3-4h16l3 4;s K 6 M27 34h11;s G 3 M32 36v8',
 'row': 's G 3 M6 44V14M3 44h42;r K 4,22,7,20;s N 1.5 M8 30h15;s R 4 M24 26v8;s K 6 M28 36h13;s G 3 M35 38v6',
 'chestpress': 's G 3 M10 44V8M6 44h34;s K 6 M17 12v18M17 34h14;s G 3 M24 36v8;s R 4 M36 16v9;s G 3 M10 9c16-4 26 0 26 8',
 'legpress': 's G 3 M4 42h40M12 42 38 12;r R 31,5,12,5,2;s K 7 M8 22l5 12 9 2;r K 36,16,4,14',
 'legext': 's K 7 M12 10v18h16;s G 3 M20 30v13M10 43h22;s G 3 M29 30l8 7;s R 6 M34 40l7-4',
 'treadmill': 's G 4 M34 38 40 12;s K 4 M33 11h10;r K 3,36,38,6,3;s R 2.5 M8 36h22',
 'exbike': 'c K 14,33,10;c L 14,33,4;s G 3.5 M14 33 28 33 24 16M28 33 36 12M20 43h22M28 33v10;s K 5 M19 15h10;s R 4 M33 11h9',
 'elliptical': 'c K 12,34,9;c L 12,34,3;s G 3 M12 30 40 38M12 38 40 30M4 44h40;s R 3.5 M26 6 32 30M36 6 26 32',
 'rower': 's G 3.5 M4 38h40;c K 10,28,9;c L 10,28,3;s N 1.5 M18 26h12;s R 4 M31 22v8;s K 5 M31 34h10',
 'stairs': 'p G M4 42V34h10V26h10V18h10V10h10v32z;s R 3 M8 22 30 4',
 'stack': 'r G 12,4,24,40,2;s L 2 M12 11h24M12 18h24M12 25h24M12 32h24M12 39h24;s R 4 M32 21.500h12',
 'pin': 's G 5 M6 24h26;c R 38,24,7',
 'pulley': 'o G 24,20,13,5;c K 24,20,4;s N 2 M11 20v24M37 20v18',
 'carabiner': 's G 5 M18 10c-8 0-8 8-6 16s8 14 14 12 12-10 10-18-8-10-18-10z;s R 4 M36 22l-3 12',
 'seat': 'r K 8,14,32,10,5;s G 4 M24 24v18M14 42h20',
 'backrest': 'r K 16,4,13,30,5;s G 4 M12 38h26M34 38 28 22',
 'overhand': 's G 6 M2 24h44;p W M15 14h18q3 0 3 4v10q0 4-4 4H17q-4 0-4-4V17q0-3 2-3z;s L 1.5 M19 15v9M24 15v9M29 15v9',
 'underhand': 's G 6 M2 24h44;p W M15 34h18q3 0 3-4V20q0-4-4-4H17q-4 0-4 4v11q0 3 2 3z;s L 1.5 M19 33v-9M24 33v-9M29 33v-9',
 'twine': 'c W 24,24,17;s L 1.5 M10 18q14 6 27-4M8 25q16 7 32-3M11 33q14 4 28-5M17 9q-6 14 2 30M29 8q6 14-3 32;s W 3 M36 36q8 2 9 8',
 'hoe': 's W 4 M40 5 14 38;p G M4 32l16 3-3 9q-9-1-13-12z',
 'truss': 's E 3 M24 3v34M24 12h-8M24 20h9M24 28h-8;c R 13,15,7;c R 35,24,7;c R 13,32,7;c R 25,40,7;s E 2 M10 9l3 1 3-2M32 18l3 1 3-2',
 'crate': 'c R 12,17,6;c R 24,15,7;c R 36,17,6;r W 3,20,42,7;r W 3,30,42,7;r W 3,20,5,22;r W 40,20,5,22;r W 21,20,5,20',
 'sucker': 's E 5 M24 46V4;s E 4 M24 30 8 20;s R 4 M23 28 12 8;p E M2 21q4-7 10-1-5 6-10 1z;p R M7 5q7-4 7 5-7 2-7-5z',
 'stem': 's E 6 M24 46V3;s E 3 M24 32 10 24M24 20l14-8;p E M4 22q6-7 10 2-6 5-10-2zM34 13q3-9 11-5-2 8-11 5z',
 'root': 's E 4 M24 20V4;p E M24 10q8-8 13-3-4 8-13 3z;s W 3 M24 20v22M24 24 12 36M24 24l12 12M24 32l-6 11M24 32l7 11;r K 4,19,40,2',
 'topplant': 's E 4 M24 46V16;p E M24 18Q8 18 10 5 24 4 24 18zM24 18q16 0 14-13Q24 4 24 18z;p R M24 2l4 5h-8z',
 'stake': 's W 4 M31 46V3;s E 4 M22 46q-4-20 2-38;s R 2.500 M20 24h13M21 14h12;p E M20 32Q8 32 7 23q11-1 13 9z',
 'plantclip': 's E 6 M20 46V2;o B 20,24,9,3.5;r B 28,20,12,8,3',
 'wire': 's G 2.500 M2 8h44;s W 1.500 M14 8v36M34 8v36;s E 3.500 M12 44q6-14 0-26M32 44q6-14 0-26;p E M13 30q8-6 10 1-6 4-10-1zM33 30q8-6 10 1-6 4-10-1z',
 'rowfield': 'p W M2 44 18 14h3L14 44zM19 44 23 14h3l4 30zM34 44 28 14h3l15 30z;p E M4 12h40v3H4z;c E 13,28,3;c E 24,24,3;c E 35,28,3;c E 9,37,4;c E 24,36,4;c E 40,37,4',
 'soil': 'p W M2 26q11-8 22-3t22-1v22H2z;c K 12,34,2;c K 22,31,2;c K 33,37,2;c K 38,30,1.500;c K 18,40,1.500',
 'furrow': 'p W M2 20h12q3 14 10 14t10-14h12v26H2z;p B M16 26h16q-3 8-8 8t-8-8z',
 'shed': 'p R M3 20 24 6l21 14v3H3z;r L 7,22,34,22;r K 16,28,16,16',
 'coldroom': 'r L 8,4,32,40,3;r G 34,20,3,9;s B 2.500 M22 12v20M13 17l18 10M31 17 13 27',
 'hose': 'o E 22,26,15,5;o E 22,26,7,4;s E 5 M22 11h20;r G 40,8,6,6',
 'drip': 's K 5 M2 14h44;p B M14 20q6 8 0 11-6-3 0-11zM34 20q6 8 0 11-6-3 0-11z;s E 2.500 M14 45v-9M34 45v-9;c E 14,37,3;c E 34,37,3',
 'sheet': 's G 3 M6 42V26q18-30 36 0v16;p L M8 40V27Q24 2 40 27v13z;c E 16,37,4;c E 24,35,4;c E 32,37,4',
 'greenleaf': 'p E M6 42Q2 10 42 6q2 38-36 36z;s L 2 M8 40 32 16M18 30V18M24 24h10',
 'yellowleaf': 'p Y M6 42Q2 10 42 6q2 38-36 36z;s W 2 M8 40 32 16M18 30V18M24 24h10',
 'spotleaf': 'p E M6 42Q2 10 42 6q2 38-36 36z;c K 18,26,4;c K 30,18,3.500;c K 27,31,3;c K 14,35,2.500',
 'tomflower': 's E 3 M24 46V26;p Y M24 20 18 4q6-3 12 0zM24 20 40 12q4 5 2 12zM24 20 38 34q-5 5-11 4zM24 20 13 36q-6-2-8-8zM24 20 6 15q0-7 5-11z;c W 24,20,4.500',
 'green': 'c E 24,27,17;p N M24 12l-8-5 2 8-6 2 12-1 12 1-6-2 2-8z', 'halfred': 'c Y 24,27,17;p R M24 10a17 17 0 0 1 0 34z;p E M24 12l-8-5 2 8-6 2 12-1 12 1-6-2 2-8z',
 'rotten': 'c R 24,27,17;c K 30,32,8;c K 16,24,3;p E M24 12l-8-5 2 8-6 2 12-1 12 1-6-2 2-8z', 'split': 'c R 24,27,17;s L 3 M22 16l5 7-5 6 4 9;p E M24 12l-8-5 2 8-6 2 12-1 12 1-6-2 2-8z',
 'datterino': 'r R 8,14,14,28,7;r R 26,14,14,28,7;s E 2.500 M15 14V8M33 14V8M11 10l4 2 4-2M29 10l4 2 4-2', 'sanmarzano': 'p R M24 10q14 0 11 16-2 16-11 20-9-4-11-20-3-16 11-16z;s E 3 M24 10V3M16 9l8 3 8-3',
 'cherrytom': 's E 2.500 M24 3 14 22M24 3l10 17M24 3v26;c R 13,28,8;c R 35,26,8;c R 24,37,8', 'beef': 'p R M24 12q7-6 14 0 9 8 2 21-8 12-16 9-8 3-16-9-7-13 2-21 7-6 14 0z;s K 1.500 M16 16q-5 10 1 22M32 16q5 10-1 22;p E M24 13l-8-5 2 7-5 2 11 0 11 0-5-2 2-7z',
 'allen': 's G 6 M12 8v24q0 6 6 6h22', 'phillips': 's G 5 M24 4v18;r R 17,22,14,23,6;p N M21 1h6v3h3v3h-3v3h-6V7h-3V4h3z', 'flatdriver': 's G 5 M24 6v16;p G M18 2h12l-3 8h-6z;r Y 17,22,14,23,6',
 'washer': 'o G 24,24,14,9', 'wallplug': 'p R M16 6h16l-3 38h-3l-2-22-2 22h-3z;r R 14,4,20,5,2', 'cabletie': 's K 4 M12 24a14 14 0 1 1 6 12;r K 10,32,11,9,2;s K 4 M14 40v6',
 'sandpaper': 'p W M8 10h28l4 30H12z;p Y M36 10q8 0 6 8l-5 0z;c K 17,18,1;c K 24,22,1;c K 30,17,1;c K 19,29,1;c K 28,31,1;c K 34,26,1;c K 22,36,1', 'square': 'p G M8 6v36h36v-8H16V6z;s L 1.500 M8 14h4M8 22h4M22 42v-4M30 42v-4M38 42v-4',
 'powerdrill': 'p E M8 10h22v14H8z;p K M30 12h6v10h-6z;s G 3 M36 17h10;p E M12 24h10l-3 14h-8z;r K 7,38,15,6,2;r Y 20,26,3,5',
 'wallhook': 'r G 14,4,20,9,3;s G 5 M24 13v16q0 10-8 10t-7-8;c K 19,8.500,1.500;c K 29,8.500,1.500',
 'grinder': 'c G 12,30,10;c K 12,30,3;p R M14 20l24-12 7 8-22 17z;r K 26,8,6,12,2', 'bit': 'p G M19 2h10v10l-3 34h-4L19 12z;s K 2 M19 12l9 5M20 20l8 5M21 28l6 5', 'spring': 's G 3.500 M14 6h20L14 13h20L14 20h20L14 27h20L14 34h20L14 41h20',
 'tape': 'o Y 21,24,14,8;c L 21,24,8;p Y M21 34h24v5H21z', 'glue': 'p Y M22 2h4l2 10h-8z;r L 15,12,18,32,4;r R 15,22,18,12', 'crowbar': 's R 5 M38 6q-8-4-10 4L12 40l-6 2', 'sledge': 's W 4.500 M10 44 30 18;p K M20 8 38 22l7-9L27 0z', 'dustpan': 'p B M6 22h36l4 20H2z;s N 5 M24 22V5;r N 6,20,36,4',
 'mop': 's W 3.500 M24 2v26;p L M14 28h20l5 17-5-3-3 4-4-4-3 4-3-4-4 4-3-4-5 3z;r B 14,26,20,5,2', 'scraper': 'p G M8 4h32l-8 18H16z;r W 19,22,10,24,4', 'extension': 'o R 20,24,14,5;s R 4 M20 38h16q8 0 8-8;r K 38,16,8,14,2', 'jack': 's R 4 M40 6 34 32;s K 5 M4 36h30;c K 34,40,4;c K 10,41,3;s R 5 M35 5h9',
 'earmuffs': 's K 4 M9 26q0-20 15-20t15 20;r R 4,22,11,19,5;r R 33,22,11,19,5', 'welder': 'r B 4,20,24,22,3;c L 16,30,5;s K 3 M28 26q12 0 12-14;p Y M40 2l2 6 5-1-3 5 3 5-6-2-3 4-1-6-5-2 5-2z', 'spider2': 'c R 24,28,7;c R 24,18,4.500;s R 2 M18 24 8 16M18 28H5M19 32 9 42M30 24l10-8M30 28h13M29 32l10 10',
 'whitefly': 'p L M24 22Q8 6 5 20t19 12zM24 22Q40 6 43 20T24 32z;r Y 21,16,6,22,3;c K 24,15,3', 'aphid': 'p E M24 16q13 2 11 15t-11 13-11-13 11-15z;c E 24,12,5;s K 1.500 M13 24 5 20M12 32H4M14 39l-7 5M35 24l8-4M36 32h8M34 39l7 5M22 8l-5-6M26 8l5-6', 'mould': 'c R 24,27,17;c L 17,22,5;c L 27,20,4;c L 23,30,6;c L 33,29,4;c G 17,22,2;c G 23,30,2.500', 'dryrow': 's W 3 M24 46V18M24 30 13 22M24 26l10-9;p W M8 22q4-6 7 1-3 5-7-1zM32 17q3-7 8-1-2 6-8 1z;p Y M2 42h44v4H2z',
 'sunhat': 'p Y M13 26q0-16 11-16t11 16z;p Y M2 30q0-6 22-6t22 6-22 6-22-6z;s R 3.500 M13 25q11 3 22 0', 'suncream': 'p Y M12 12h24l-3 26H15z;r L 15,38,18,7,2;c R 24,24,5;s R 2 M24 15v2M24 31v2M15 24h2M31 24h2', 'firstaid': 'r R 4,14,40,28,4;r K 16,7,16,7,2;r L 21,19,6,18;r L 15,25,18,6', 'overall': 'p B M15 14h18l3 30h-9l-3-18-3 18h-9z;s B 4 M17 14V4M31 14V4;r N 19,17,10,7,1', 'chemical': 'p E M16 14h16l5 8v22H11V22z;r K 19,5,10,8,2;p Y M24 23l8 14H16z;r K 23,28,2,5;r K 23,34.500,2,2',
}
# Italian name -> picture. f: Fluent Emoji, m: Material Design Icons, g: game-icons.net, h: Health Icons, o: own drawing
MAP = '''
la testa=f:bust-in-silhouette;l’occhio=f:eye;l’orecchio=f:ear;il naso=f:nose;la bocca=f:mouth;il labbro=f:mouth;il dente=f:tooth;la lingua=f:tongue;il viso=f:slightly-smiling-face;il braccio=f:flexed-biceps;la gamba=f:leg;il piede=f:foot;la mano=f:raised-hand;il dito=f:index-pointing-up;il pollice=f:thumbs-up;l’unghia=f:nail-polish;il cuore=f:anatomical-heart;il polmone=f:lungs;il cervello=f:brain;l’osso=f:bone;lo stomaco=h:stomach;il fegato=h:liver;il rene=h:kidneys;il sangue=f:drop-of-blood;il muscolo=f:flexed-biceps;la colonna vertebrale=h:spine;la costola=g:ribcage;l’articolazione=h:joints;il ginocchio=g:knee-cap
il bilanciere=o:barbell;il bilanciere EZ=o:ezbar;il manubrio=m:dumbbell;il disco=o:plate;i fermi=o:clips;il kettlebell=m:kettlebell;la palla medica=o:medball;le barre di sicurezza=o:cage;la corda=o:rope;la barra dritta=o:straightbar;la barra a V=o:vbar;la barra larga=o:latbar;la maniglia=o:handle;il triangolo=o:triangle;la cavigliera=o:anklestrap;la presa prona=o:overhand;la presa supina=o:underhand;la cintura=o:belt;i guanti=f:gloves;le fasce per i polsi=o:wrap;le ginocchiere=g:knee-pad;le cinghie=o:straps;il magnesio=o:chalk;le scarpe da ginnastica=f:running-shoe;l’asciugamano=g:towel;la borraccia=g:water-bottle;il borsone=g:duffel-bag;il lucchetto=f:locked;le cuffie=f:headphone;il tappetino=o:mat;gli elastici=o:bands;il rullo=o:roller;la fitball=o:fitball;lo step=o:stepbox;la corda per saltare=m:jump-rope;gli anelli=o:rings;la ruota per addominali=o:abwheel;la sala pesi=m:weight-lifter;l’armadietto=m:locker;la doccia=f:shower;lo specchio=f:mirror;la bilancia=m:scale-bathroom;lo spray=m:spray-bottle;la tessera=f:identification-card
il tapis roulant=o:treadmill;la cyclette=o:exbike;la spin bike=o:exbike;l’ellittica=o:elliptical;il vogatore=o:rower;la scala=o:stairs;la lat machine=o:latmachine;il pulley=o:row;la chest press=o:chestpress;la pressa=o:legpress;la leg extension=o:legext;i cavi=o:cables;il multipower=o:rack;la panca=o:bench;la panca regolabile=o:incline;la panca Scott=o:scott;il rack=o:rack;la gabbia=o:cage;la sbarra per le trazioni=o:pullup;le parallele=o:dips;la rastrelliera=o:dumbrack;il sellino=o:seat;lo schienale=o:backrest;il pacco pesi=o:stack;il perno=o:pin;la carrucola=o:pulley;il moschettone=o:carabiner
la pianta=f:potted-plant;il seme=m:seed;la piantina=f:seedling;la radice=o:root;il fusto=o:stem;la foglia=o:greenleaf;la femminella=o:sucker;il fiore=o:tomflower;il grappolo=o:truss;il frutto=f:tomato;la cima=o:topplant;il ciliegino=o:cherrytom;il datterino=o:datterino;il San Marzano=o:sanmarzano;il cuore di bue=o:beef;il pomodoro a grappolo=o:truss;il pomodoro da insalata=o:halfred;maturo=f:tomato;acerbo=o:green;marcio=o:rotten;spaccato=o:split;lo scarto=f:wastebasket;la prima scelta=f:star
la serra=m:greenhouse;il campo=o:rowfield;la fila=o:rowfield;il terreno=o:soil;il solco=o:furrow;il vivaio=f:seedling;il capannone=o:shed;la cella frigorifera=o:coldroom;l’ombra=f:deciduous-tree;la cassetta=o:crate;il secchio=f:bucket;la carriola=m:wheel-barrow;le forbici=g:gardening-shears;il coltello=f:kitchen-knife;la zappa=o:hoe;la vanga=m:shovel;il rastrello=m:rake;la pala=m:shovel;lo spago=o:twine;il filo=o:wire;le clip=o:plantclip;il tutore=o:stake;il bancale=m:shipping-pallet;l’etichetta=f:label;il tubo=o:hose;il rubinetto=m:faucet;l’impianto a goccia=o:drip;la pompa=m:water-pump;il trattore=f:tractor;il rimorchio=m:truck-trailer;il telo=o:sheet;il muletto=m:forklift
seminare=m:seed;trapiantare=f:seedling;annaffiare=m:watering-can;legare=o:stake;sfemminellare=o:sucker;sfogliare=o:yellowleaf;cimare=o:topplant;zappare=o:hoe;raccogliere=o:crate;pesare=m:scale;caricare=f:delivery-truck
l’insetto=f:lady-beetle;gli afidi=o:aphid;la mosca bianca=o:whitefly;il ragnetto rosso=o:spider2;la lumaca=f:snail;la peronospora=o:spotleaf;la macchia=o:spotleaf;la muffa=o:mould;malato=o:yellowleaf;secco=o:dryrow;la grandine=f:cloud-with-snow;il gelo=f:snowflake;gli stivali=g:rubber-boot;il cappello=o:sunhat;la mascherina=h:ppe-face-mask;gli occhiali protettivi=f:goggles;la tuta=o:overall;la crema solare=o:suncream;il pronto soccorso=o:firstaid;il prodotto chimico=o:chemical;il trattamento=m:spray;Vietato entrare=f:no-entry;Aiuto!=f:sos-button;Fermo!=f:stop-sign;Chiama un’ambulanza!=f:ambulance;Mi gira la testa.=f:face-with-spiral-eyes;Fa troppo caldo, devo bere.=f:hot-face
il contratto=f:page-with-curl;l’orario=f:alarm-clock;la pausa=f:hot-beverage;la paga=f:euro-banknote;la busta paga=f:receipt;il bonifico=f:bank;il giorno di riposo=f:couch-and-lamp;la visita medica=f:stethoscope;la giornata=f:calendar;il corso di sicurezza=f:rescue-workers-helmet
la cassetta degli attrezzi=f:toolbox;il martello=f:hammer;il cacciavite=f:screwdriver;il cacciavite a stella=o:phillips;il cacciavite a taglio=o:flatdriver;la chiave inglese=f:wrench;la brugola=o:allen;la pinza=m:pliers;il tronchesino=g:bolt-cutter;il taglierino=m:box-cutter;la sega=f:carpentry-saw;il seghetto=m:hand-saw;lo scalpello=g:chisel;la carta vetrata=o:sandpaper;il morsetto=f:clamp;l’ascia=f:axe;la mazza=o:sledge;il piccone=f:pick;il piede di porco=o:crowbar;la cazzuola=g:trowel;il transpallet=o:jack
il trapano=o:powerdrill;l’avvitatore=o:powerdrill;la punta=o:bit;il flessibile=o:grinder;la sega circolare=m:circular-saw;la motosega=g:chainsaw;la saldatrice=o:welder;la batteria=f:battery;la presa=m:power-socket-it;la spina=f:electric-plug;l’interruttore=m:light-switch;la lampadina=f:light-bulb;la torcia=f:flashlight;il fusibile=m:fuse;la prolunga=o:extension;lo sturalavandino=f:plunger
il chiodo=m:nail;la vite=m:screw-round-top;il bullone=f:nut-and-bolt;il dado=m:nut;la rondella=o:washer;il tassello=o:wallplug;il gancio=o:wallhook;la molla=o:spring;la catena=f:chains;il nastro adesivo=o:tape;la colla=o:glue;la fascetta=o:cabletie;la chiave=f:key;il metro=m:tape-measure;la livella=m:spirit-level;la squadra=o:square;il righello=f:straight-ruler;la matita=f:pencil
il pennello=f:paintbrush;la vernice=g:paint-bucket;la spatola=o:scraper;la scopa=f:broom;la paletta=o:dustpan;la spugna=f:sponge;il mocio=o:mop;l’aspirapolvere=m:vacuum;il cestino=f:wastebasket;il casco=f:rescue-workers-helmet;i guanti da lavoro=f:gloves;le cuffie antirumore=o:earmuffs;le scarpe antinfortunistiche=g:steeltoe-boots;il gilet ad alta visibilità=f:safety-vest;l’estintore=f:fire-extinguisher;il cartello=f:warning
tools/la corda=g:rope-coil;tools/il rullo=g:paint-roller;tools/la scala=f:ladder;farm/la scala=f:ladder;tools/il tubo=m:pipe;tools/la bilancia=m:scale;farm/la bilancia=m:scale;farm/la borraccia=g:water-bottle
home/la casa=f:house;l’appartamento=f:office-building;la cucina=f:cooking;il soggiorno=f:couch-and-lamp;la camera da letto=f:bed;il bagno=f:toilet;il balcone=m:balcony;il giardino=f:house-with-garden;le scale=g:stairs;l’ascensore=f:elevator;la porta=f:door;la finestra=f:window;il muro=o:wall;il pavimento=o:floor;il soffitto=o:ceiling;il tetto=m:home-roof;il campanello=f:bell;il termosifone=o:radiator2;la caldaia=o:boiler;la luce=f:light-bulb;il tavolo=m:table-furniture;la sedia=f:chair;il divano=f:couch-and-lamp;il letto=f:bed;l’armadio=o:wardrobe2;il cassetto=o:drawers;lo scaffale=o:shelf2;la lampada=m:lamp;la tenda=m:curtains;il tappeto=o:rug;la televisione=f:television
il frigorifero=m:fridge;il congelatore=f:ice;il forno=m:stove;il fornello=g:gas-stove;il microonde=m:microwave;la lavastoviglie=o:dishwasher;il bollitore=m:kettle;la moka=o:moka;il lavandino=o:sink;il piatto=f:fork-and-knife-with-plate;il bicchiere=o:glass2;la tazza=f:hot-beverage;la forchetta=o:fork2;il cucchiaio=f:spoon;la ciotola=f:bowl-with-spoon;la bottiglia=m:bottle-soda-classic;il tovagliolo=o:napkin;la pentola=o:pot2;la padella=o:pan2;il coperchio=o:lid
la vasca=f:bathtub;il water=f:toilet;la carta igienica=o:tp;il sapone=f:soap;lo spazzolino=f:toothbrush;il dentifricio=o:toothpaste;il cuscino=o:pillow2;la coperta=o:blanket2;il lenzuolo=o:sheet3;la lavatrice=o:washing;il detersivo=o:detergent;i panni=o:clothes;il ferro da stiro=m:iron;lo straccio=o:cloth;la spazzatura=f:wastebasket;la raccolta differenziata=f:recycling-symbol;home/l’asciugamano=o:towel2;gym/il cuscino=o:seat;
cucinare=f:cooking;apparecchiare=f:fork-and-knife-with-plate;lavare i piatti=o:sink;fare il bucato=o:washing;home/stendere=o:clothes;stirare=m:iron;passare l’aspirapolvere=m:vacuum;svegliarsi=f:alarm-clock;addormentarsi=f:sleeping-face
la mela=f:red-apple;la banana=f:banana;l’arancia=f:tangerine;il limone=f:lemon;la pera=f:pear;la pesca=f:peach;l’uva=f:grapes;la fragola=f:strawberry;la ciliegia=f:cherries;l’anguria=f:watermelon;il melone=f:melon;l’ananas=f:pineapple;il pomodoro=f:tomato;la patata=f:potato;la cipolla=f:onion;l’aglio=f:garlic;la carota=f:carrot;il peperone=f:bell-pepper;il peperoncino=f:hot-pepper;la melanzana=f:eggplant;il cetriolo=f:cucumber;l’insalata=f:leafy-green;i broccoli=f:broccoli;i piselli=f:pea-pod;i funghi=f:mushroom
la carne=f:cut-of-meat;il pollo=f:poultry-leg;il manzo=f:cow-face;il maiale=f:pig-face;l’agnello=f:ewe;il pesce=f:fish;il tonno=g:canned-fish;i gamberetti=f:shrimp;l’uovo=f:egg;il latte=f:glass-of-milk;il formaggio=f:cheese-wedge;lo yogurt=o:yogurt;il burro=f:butter;la mozzarella=o:mozz;il pane=f:bread;il biscotto=f:cookie;la pasta=f:spaghetti;il riso=f:cooked-rice;la farina=o:flour;i ceci=o:chickpeas;le lenticchie=o:lentils;i fagioli=f:beans;l’olio=o:oil;l’aceto=o:vinegar;il sale=f:salt;il pepe=o:pepper2;lo zucchero=o:sugar;il miele=f:honey-pot;l’acqua=f:droplet;il caffè=f:hot-beverage;il tè=f:teacup-without-handle;il succo=f:beverage-box;la birra=f:beer-mug;il vino=f:wine-glass
market/il carrello=f:shopping-cart;farm/il carrello=g:hand-truck;market/il cestino=m:basket;la corsia=o:aisle;il banco=o:counter;market/la bilancia=m:scale;la cassa=o:till;la cassa automatica=o:till;il sacchetto=f:shopping-bags;lo scontrino=f:receipt;il resto=f:coin;il prezzo=f:label;l’offerta=o:discount;lo sconto=o:discount;la scadenza=f:calendar;gli ingredienti=f:clipboard;surgelato=f:snowflake;un etto=o:ham;un pacco=o:packet;una scatola=o:tin;una fetta=o:slice;un vasetto=o:jar;una bottiglia=m:bottle-soda-classic
il dolore=f:face-with-head-bandage;mal di testa=f:face-with-head-bandage;mal di gola=o:throat;mal di pancia=h:stomach;mal di denti=f:tooth;mal di schiena=h:back-pain;la febbre=f:face-with-thermometer;la tosse=h:coughing;il raffreddore=f:sneezing-face;l’influenza=f:face-with-thermometer;la nausea=f:nauseated-face;vomitare=f:face-vomiting;l’allergia=m:allergy;gonfio=o:swollen;stanco=f:tired-face;la ferita=f:adhesive-bandage;la scottatura=o:burn;la frattura=o:fracture
il medico di base=f:health-worker;il dentista=f:tooth;l’infermiere=f:man-health-worker;il farmacista=f:health-worker;la farmacia=g:medicines;l’ospedale=f:hospital;doctor/il pronto soccorso=f:hospital;l’ambulanza=f:ambulance;la sala d’attesa=f:chair;la medicina=f:pill;la pastiglia=f:pill;lo sciroppo=o:syrup;la crema=o:creamtube;le gocce=o:drops;l’antibiotico=f:pill;l’antidolorifico=f:pill;il cerotto=f:adhesive-bandage;la benda=o:bandage2;il termometro=f:thermometer;la puntura=f:syringe;il vaccino=f:syringe;l’appuntamento=f:calendar;la tessera sanitaria=f:identification-card;la ricetta=f:memo;il ticket=f:euro-banknote;il certificato medico=f:page-facing-up;gli esami del sangue=f:drop-of-blood;la radiografia=o:xray;la visita=f:stethoscope
place/Home=f:house;place/Gym=f:person-lifting-weights;place/Bus=f:bus;place/Train=f:high-speed-train;place/Doctor=f:stethoscope;place/Manager=f:office-worker;place/Employer=f:handshake;place/Warehouse=f:package;place/Farm work=f:tomato;place/Landlord=f:key;place/Friends=f:people-hugging;place/Shop=f:shopping-bags;place/Supermarket=f:shopping-cart;place/Bar and restaurant=f:hot-beverage;place/Colleagues=f:busts-in-silhouette;place/Street=f:world-map;place/Offices=f:classical-building
'''
names, art, missing = {}, {}, []
for pair in MAP.replace('\n', ';').split(';'):
    if not pair.strip(): continue
    word, key = pair.strip().split('='); kind, name = key.split(':')
    if kind == 'o':
        if name not in OWN: missing.append(key); continue
        art[key] = [48, 48, d(OWN[name])]
    else:
        lib = SETS[kind]; icon = lib['icons'].get(name)
        if icon is None:
            alias = lib.get('aliases', {}).get(name); icon = alias and lib['icons'].get(alias['parent'])
        if icon is None: missing.append(key); continue
        art[key] = [icon.get('width', lib.get('width', 16)), icon.get('height', lib.get('height', 16)), icon['body']]
    names[word] = key
if missing: print('MISSING', missing); sys.exit(1)
unused = [k for k in OWN if 'o:' + k not in art]
body = json.load(open(f'{root}/body.json'))
out = """'use strict';

/* Pictures. Written by tools/build-pictures.py, do not edit by hand.
   Sources: Fluent Emoji by Microsoft (MIT), Material Design Icons (Apache 2.0), Health Icons (MIT), game-icons.net by Lorc, Delapouite and
   contributors (CC BY 3.0), body drawing from react-native-body-highlighter (MIT). Keys starting with o: were drawn for this app. */
const PIC_ART = """ + json.dumps(art, ensure_ascii=False, separators=(',', ':')) + ';\nconst PIC_NAMES = ' + json.dumps(names, ensure_ascii=False, separators=(',', ':')) + ';\nconst PIC_BODY = ' + json.dumps(body, separators=(',', ':')) + ';\n'
open(os.path.join(os.path.dirname(__file__), '..', 'pictures.js'), 'w').write(out)
print(len(art), 'pictures for', len(names), 'words,', len(out) // 1024, 'KB; unused', unused)
