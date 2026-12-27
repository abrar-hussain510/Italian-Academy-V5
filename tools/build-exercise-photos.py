#!/usr/bin/env python3
"""Copies exercise photos from free-exercise-db (public domain, Unlicense: github.com/yuhonas/free-exercise-db),
shrinks them, and writes exercise-photos.js. Usage: build-exercise-photos.py <path to free-exercise-db clone>"""
import sys, os, json
from PIL import Image
SRC = sys.argv[1]; OUT = os.path.join(os.path.dirname(__file__), '..', 'exercise-photos')
MAP = {
'la panca piana':'Barbell_Bench_Press_-_Medium_Grip','la panca inclinata':'Barbell_Incline_Bench_Press_-_Medium_Grip','la panca declinata':'Decline_Barbell_Bench_Press',
'le distensioni con manubri':'Dumbbell_Bench_Press','le croci con manubri':'Dumbbell_Flyes','le croci ai cavi':'Flat_Bench_Cable_Flyes','i piegamenti':'Pushups',
'i dip alle parallele':'Dips_-_Chest_Version','il pullover':'Bent-Arm_Dumbbell_Pullover','le trazioni':'Pullups','la lat machine':'Wide-Grip_Lat_Pulldown',
'il rematore con bilanciere':'Bent_Over_Barbell_Row','il rematore con manubrio':'One-Arm_Dumbbell_Row','il pulley basso':'Seated_Cable_Rows','lo stacco da terra':'Barbell_Deadlift',
'le iperestensioni':'Hyperextensions_Back_Extensions','il face pull':'Face_Pull','il lento avanti':'Standing_Military_Press','le alzate laterali':'Side_Lateral_Raise',
'le alzate frontali':'Front_Dumbbell_Raise','le alzate posteriori':'Reverse_Flyes','le tirate al mento':'Upright_Barbell_Row','le scrollate':'Dumbbell_Shrug',
'il curl con bilanciere':'Barbell_Curl','il curl con manubri':'Dumbbell_Bicep_Curl','il curl a martello':'Hammer_Curls','il curl alla panca Scott':'Preacher_Curl',
'il push down ai cavi':'Triceps_Pushdown','il french press':'Lying_Triceps_Press','la panca stretta':'Close-Grip_Barbell_Bench_Press','il kickback':'Tricep_Dumbbell_Kickback',
'il curl per i polsi':'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench','lo squat':'Barbell_Full_Squat','lo squat frontale':'Front_Barbell_Squat','gli affondi':'Dumbbell_Lunges',
'gli affondi bulgari':'Split_Squat_with_Dumbbells','la pressa':'Leg_Press','la leg extension':'Leg_Extensions','il leg curl':'Lying_Leg_Curls','la leg curl':'Seated_Leg_Curl',
'lo stacco rumeno':'Romanian_Deadlift','l’hip thrust':'Barbell_Hip_Thrust','il ponte per i glutei':'Butt_Lift_Bridge','i calf in piedi':'Standing_Calf_Raises','i calf seduti':'Seated_Calf_Raise',
'i crunch':'Crunches','i sit-up':'Sit-Up','il plank':'Plank','il plank laterale':'Side_Bridge','il sollevamento delle gambe':'Flat_Bench_Lying_Leg_Raise','il russian twist':'Russian_Twist',
'il mountain climber':'Mountain_Climbers','la corsa':'Running_Treadmill','la camminata in salita':'Walking_Treadmill','il salto con la corda':'Rope_Jumping',
'lo slancio':'Clean_and_Jerk','lo strappo':'Split_Snatch',
'il tapis roulant':'Running_Treadmill','la cyclette':'Bicycling_Stationary','la spin bike':'Bicycling_Stationary','l’ellittica':'Elliptical_Trainer','il vogatore':'Rowing_Stationary',
'la scala':'Stairmaster','la chest press':'Machine_Bench_Press','la shoulder press':'Machine_Shoulder_Military_Press','la pectoral machine':'Butterfly','la calf machine':'Calf_Press',
'l’hack squat':'Hack_Squat','il multipower':'Smith_Machine_Bench_Press','l’adductor machine':'Thigh_Adductor','l’abductor machine':'Thigh_Abductor','la panca per addominali':'Decline_Crunch','la presa larga':'Wide-Grip_Lat_Pulldown','la presa stretta':'Close-Grip_Front_Lat_Pulldown','la presa neutra':'Dumbbell_Bench_Press_with_Neutral_Grip','il TRX':'Suspended_Push-Up',
}
os.makedirs(OUT, exist_ok=True); used = {}
for it, id_ in MAP.items():
    for n in (0, 1):
        src = os.path.join(SRC, 'exercises', id_, f'{n}.jpg')
        if not os.path.exists(src): raise SystemExit(f'missing {src}')
        dst = os.path.join(OUT, f'{id_}-{n}.jpg')
        if not os.path.exists(dst):
            im = Image.open(src).convert('RGB'); im.thumbnail((320, 320)); im.save(dst, quality=70, optimize=True)
    used[it] = id_
with open(os.path.join(os.path.dirname(__file__), '..', 'exercise-photos.js'), 'w') as f:
    f.write("'use strict';\n\n/* Exercise photos. Written by tools/build-exercise-photos.py, do not edit by hand.\n   Source: free-exercise-db (public domain, Unlicense), github.com/yuhonas/free-exercise-db. Two photos per exercise: start and end. */\n")
    f.write('const EXERCISE_PHOTOS = ' + json.dumps(used, ensure_ascii=False, indent=0) + ';\n')
print(len(used), 'words,', len(set(used.values())), 'exercises')
