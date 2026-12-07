/**
 * @file exercises.js
 * Curated, authoritative exercise database (72 movements) with locally bundled start/end reference images,
 * concise form cues, 8 inclusive joint/injury conflict tags, and specialized focus_tags.
 */

export const exercises = [
  {
    "id": "squat_back_barbell",
    "name": "Barbell Back Squat",
    "pattern": "Squat",
    "equipment": [
      "Barbell"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Quadriceps",
      "Glutes",
      "Erector Spinae"
    ],
    "injury_conflict": [
      "lower_back_load",
      "knee_acute_pain",
      "neck_strain",
      "hip_impingement"
    ],
    "images": [
      "/exercises/squat_back_barbell/0.jpg",
      "/exercises/squat_back_barbell/1.jpg"
    ],
    "form_cues": [
      "This exercise is best performed inside a squat rack for safety purposes. To begin, first set the bar on a rack just above shoulder level. Once the correct height is chosen and the bar is loaded, step under the bar and place the back of your shoulders (slightly below the neck) across it.",
      "Hold on to the bar using both arms at each side and lift it off the rack by first pushing with your legs and at the same time straightening your torso.",
      "Step away from the rack and position your legs using a shoulder-width medium stance with the toes slightly pointed out. Keep your head up at all times and maintain a straight back. This will be your starting position."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "squat_goblet_dumbbell",
    "name": "Dumbbell Goblet Squat",
    "pattern": "Squat",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Quadriceps",
      "Glutes",
      "Core"
    ],
    "injury_conflict": [
      "knee_acute_pain"
    ],
    "images": [
      "/exercises/squat_goblet_dumbbell/0.jpg",
      "/exercises/squat_goblet_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Stand holding a light kettlebell by the horns close to your chest. This will be your starting position.",
      "Squat down between your legs until your hamstrings are on your calves. Keep your chest and head up and your back straight.",
      "At the bottom position, pause and use your elbows to push your knees out. Return to the starting position, and repeat for 10-20 repetitions."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "squat_air_bodyweight",
    "name": "Bodyweight Air Squat",
    "pattern": "Squat",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Quadriceps",
      "Glutes"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/squat_air_bodyweight/0.jpg",
      "/exercises/squat_air_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Stand with your feet shoulder width apart. You can place your hands behind your head. This will be your starting position.",
      "Begin the movement by flexing your knees and hips, sitting back with your hips.",
      "Continue down to full depth if you are able,and quickly reverse the motion until you return to the starting position. As you squat, keep your head and chest up and push your knees out."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "squat_leg_press_machine",
    "name": "Leg Press Machine",
    "pattern": "Squat",
    "equipment": [
      "Machine"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Quadriceps",
      "Glutes"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/squat_leg_press_machine/0.jpg",
      "/exercises/squat_leg_press_machine/1.jpg"
    ],
    "form_cues": [
      "Using a leg press machine, sit down on the machine and place your legs on the platform directly in front of you at a medium (shoulder width) foot stance. (Note: For the purposes of this discussion we will use the medium stance described above which targets overall development; however you can choose any of the three stances described in the foot positioning section).",
      "Lower the safety bars holding the weighted platform in place and press the platform all the way up until your legs are fully extended in front of you. Tip: Make sure that you do not lock your knees. Your torso and the legs should make a perfect 90-degree angle. This will be your starting position.",
      "As you inhale, slowly lower the platform until your upper and lower legs make a 90-degree angle."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "squat_bulgarian_split_dumbbell",
    "name": "Bulgarian Split Squat",
    "pattern": "Squat",
    "equipment": [
      "Dumbbell",
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Quadriceps",
      "Glutes"
    ],
    "injury_conflict": [
      "knee_acute_pain",
      "ankle_instability",
      "hip_impingement"
    ],
    "images": [
      "/exercises/squat_bulgarian_split_dumbbell/0.jpg",
      "/exercises/squat_bulgarian_split_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Position yourself into a staggered stance with the rear foot elevated and front foot forward.",
      "Hold a dumbbell in each hand, letting them hang at the sides. This will be your starting position.",
      "Begin by descending, flexing your knee and hip to lower your body down. Maintain good posture througout the movement. Keep the front knee in line with the foot as you perform the exercise."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "squat_box_band",
    "name": "Resistance Band Box Squat",
    "pattern": "Squat",
    "equipment": [
      "Band"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Quadriceps",
      "Glutes"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/squat_box_band/0.jpg",
      "/exercises/squat_box_band/1.jpg"
    ],
    "form_cues": [
      "Begin in a power rack with a box at the appropriate height behind you. Set up the bands on the sleeves, secured to either band pegs, the rack, or dumbbells so that there is appropriate tension. If dumbbells are used, secure them so that they don't move. Also, ensure that the dumbbells you are using are heavy enough for the bands that you are using. Additional plates can be used to hold the dumbbells down. If more tension is needed, you can either widen the base on the floor or choke the bands. Typically, you would aim for a box height that brings you to a parallel squat, but you can train higher or lower if desired.",
      "Begin by stepping under the bar and placing it across the back of the shoulders. Squeeze your shoulder blades together and rotate your elbows forward, attempting to bend the bar across your shoulders. Remove the bar from the rack, creating a tight arch in your lower back, and step back into position. Place your feet wider for more emphasis on the back, glutes, adductors, and hamstrings, or closer together for more quad development. Keep your head facing forward.",
      "With your back, shoulders, and core tight, push your knees and butt out and you begin your descent. Sit back with your hips until you are seated on the box. Ideally, your shins should be perpendicular to the ground. Pause when you reach the box, and relax the hip flexors. Never bounce off of a box."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "squat_hack_machine",
    "name": "Hack Squat Machine",
    "pattern": "Squat",
    "equipment": [
      "Machine"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Quadriceps"
    ],
    "injury_conflict": [
      "knee_acute_pain",
      "hip_impingement"
    ],
    "images": [
      "/exercises/squat_hack_machine/0.jpg",
      "/exercises/squat_hack_machine/1.jpg"
    ],
    "form_cues": [
      "Place the back of your torso against the back pad of the machine and hook your shoulders under the shoulder pads provided.",
      "Position your legs in the platform using a shoulder width medium stance with the toes slightly pointed out. Tip: Keep your head up at all times and also maintain the back on the pad at all times.",
      "Place your arms on the side handles of the machine and disengage the safety bars (which on most designs is done by moving the side handles from a facing front position to a diagonal position)."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "lunge_walking_dumbbell",
    "name": "Walking Dumbbell Lunge",
    "pattern": "Lunge",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Quadriceps",
      "Glutes",
      "Hamstrings"
    ],
    "injury_conflict": [
      "knee_acute_pain",
      "ankle_instability",
      "hip_impingement"
    ],
    "images": [
      "/exercises/lunge_walking_dumbbell/0.jpg",
      "/exercises/lunge_walking_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Stand with your torso upright holding two dumbbells in your hands by your sides. This will be your starting position.",
      "Step forward with your right leg around 2 feet or so from the foot being left stationary behind and lower your upper body down, while keeping the torso upright and maintaining balance. Inhale as you go down. Note: As in the other exercises, do not allow your knee to go forward beyond your toes as you come down, as this will put undue stress on the knee joint. Make sure that you keep your front shin perpendicular to the ground.",
      "Using mainly the heel of your foot, push up and go back to the starting position as you exhale."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "lunge_reverse_bodyweight",
    "name": "Bodyweight Reverse Lunge",
    "pattern": "Lunge",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Quadriceps",
      "Glutes"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/lunge_reverse_bodyweight/0.jpg",
      "/exercises/lunge_reverse_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Stand with your feet shoulder width apart. This will be your starting position.",
      "Perform a rear lunge by stepping back with one foot and flexing the hips and front knee. As you do so, rotate your torso across the front leg.",
      "After a brief pause, return to the starting position and repeat on the other side, continuing in an alternating fashion."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "lunge_step_ups_dumbbell",
    "name": "Dumbbell Step-Ups",
    "pattern": "Lunge",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Glutes",
      "Quadriceps"
    ],
    "injury_conflict": [
      "ankle_instability"
    ],
    "images": [
      "/exercises/lunge_step_ups_dumbbell/0.jpg",
      "/exercises/lunge_step_ups_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Stand up straight while holding a dumbbell on each hand (palms facing the side of your legs).",
      "Place the right foot on the elevated platform. Step on the platform by extending the hip and the knee of your right leg. Use the heel mainly to lift the rest of your body up and place the foot of the left leg on the platform as well. Breathe out as you execute the force required to come up.",
      "Step down with the left leg by flexing the hip and knee of the right leg as you inhale. Return to the original standing position by placing the right foot of to next to the left foot on the initial position."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "lunge_lateral_bodyweight",
    "name": "Lateral Side Lunge",
    "pattern": "Lunge",
    "equipment": [
      "Bodyweight",
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Adductors",
      "Glutes",
      "Quadriceps"
    ],
    "injury_conflict": [
      "groin_strain",
      "hip_impingement"
    ],
    "images": [
      "/exercises/lunge_lateral_bodyweight/0.jpg",
      "/exercises/lunge_lateral_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Stand up straight while holding a barbell placed on the back of your shoulders (slightly below the neck). Your feet should be placed wide apart with the foot of the lead leg angled out to the side. This will be your starting position.",
      "Lower your body towards the side of your angled foot by bending the knee and hip of your lead leg and while keeping the opposite leg only slightly bent. Breathe in as you lower your body.",
      "Return to the starting position by extending the hip and knee of the lead leg. Breathe out as you perform this movement."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "hinge_dl_barbell",
    "name": "Barbell Conventional Deadlift",
    "pattern": "Hinge",
    "equipment": [
      "Barbell"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Hamstrings",
      "Glutes",
      "Erector Spinae"
    ],
    "injury_conflict": [
      "lower_back_load",
      "hip_impingement"
    ],
    "images": [
      "/exercises/hinge_dl_barbell/0.jpg",
      "/exercises/hinge_dl_barbell/1.jpg"
    ],
    "form_cues": [
      "Stand in front of a loaded barbell.",
      "While keeping the back as straight as possible, bend your knees, bend forward and grasp the bar using a medium (shoulder width) overhand grip. This will be the starting position of the exercise. Tip: If it is difficult to hold on to the bar with this grip, alternate your grip or use wrist straps.",
      "While holding the bar, start the lift by pushing with your legs while simultaneously getting your torso to the upright position as you breathe out. In the upright position, stick your chest out and contract the back by bringing the shoulder blades back. Think of how the soldiers in the military look when they are in standing in attention."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "hinge_rdl_barbell",
    "name": "Romanian Deadlift (Barbell)",
    "pattern": "Hinge",
    "equipment": [
      "Barbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Hamstrings",
      "Glutes"
    ],
    "injury_conflict": [
      "lower_back_load"
    ],
    "images": [
      "/exercises/hinge_rdl_barbell/0.jpg",
      "/exercises/hinge_rdl_barbell/1.jpg"
    ],
    "form_cues": [
      "Put a barbell in front of you on the ground and grab it using a pronated (palms facing down) grip that a little wider than shoulder width. Tip: Depending on the weight used, you may need wrist wraps to perform the exercise and also a raised platform in order to allow for better range of motion.",
      "Bend the knees slightly and keep the shins vertical, hips back and back straight. This will be your starting position.",
      "Keeping your back and arms completely straight at all times, use your hips to lift the bar as you exhale. Tip: The movement should not be fast but steady and under control."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "hinge_rdl_dumbbell",
    "name": "Dumbbell Romanian Deadlift",
    "pattern": "Hinge",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Hamstrings",
      "Glutes"
    ],
    "injury_conflict": [
      "lower_back_load"
    ],
    "images": [
      "/exercises/hinge_rdl_dumbbell/0.jpg",
      "/exercises/hinge_rdl_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Grasp a couple of dumbbells holding them by your side at arm's length.",
      "Stand with your torso straight and your legs spaced using a shoulder width or narrower stance. The knees should be slightly bent. This is your starting position.",
      "Keeping the knees stationary, lower the dumbbells to over the top of your feet by bending at the waist while keeping your back straight. Keep moving forward as if you were going to pick something from the floor until you feel a stretch on the hamstrings. Exhale as you perform this movement"
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "hinge_swing_dumbbell",
    "name": "Kettlebell / Dumbbell Swing",
    "pattern": "Hinge",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Glutes",
      "Hamstrings",
      "Core"
    ],
    "injury_conflict": [
      "lower_back_load",
      "elbow_pain"
    ],
    "images": [
      "/exercises/hinge_swing_dumbbell/0.jpg",
      "/exercises/hinge_swing_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Stand with feet slightly wider than shoulder-width, holding the weight with straight arms in front of your hips.",
      "Hinge at the hips (not a deep squat) with a flat back as the weight passes between your thighs.",
      "Snap your hips forward forcefully and squeeze your glutes to swing the weight to chest height, then let it fall back under control."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "hinge_back_extension_machine",
    "name": "45-Degree Back Extension",
    "pattern": "Hinge",
    "equipment": [
      "Machine",
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Erector Spinae",
      "Glutes",
      "Hamstrings"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/hinge_back_extension_machine/0.jpg",
      "/exercises/hinge_back_extension_machine/1.jpg"
    ],
    "form_cues": [
      "Lie face down on a hyperextension bench, tucking your ankles securely under the footpads.",
      "Adjust the upper pad if possible so your upper thighs lie flat across the wide pad, leaving enough room for you to bend at the waist without any restriction.",
      "With your body straight, cross your arms in front of you (my preference) or behind your head. This will be your starting position. Tip: You can also hold a weight plate for extra resistance in front of you under your crossed arms."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "hinge_pull_through_cable",
    "name": "Cable Pull-Through",
    "pattern": "Hinge",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Glutes",
      "Hamstrings"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/hinge_pull_through_cable/0.jpg",
      "/exercises/hinge_pull_through_cable/1.jpg"
    ],
    "form_cues": [
      "Begin standing a few feet in front of a low pulley with a rope or handle attached. Face away from the machine, straddling the cable, with your feet set wide apart.",
      "Begin the movement by reaching through your legs as far as possible, bending at the hips. Keep your knees slightly bent. Keeping your arms straight, extend through the hip to stand straight up. Avoid pulling upward through the shoulders; all of the motion should originate through the hips."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "hinge_good_morning_band",
    "name": "Resistance Band Good Morning",
    "pattern": "Hinge",
    "equipment": [
      "Band"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Hamstrings",
      "Glutes"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/hinge_good_morning_band/0.jpg",
      "/exercises/hinge_good_morning_band/1.jpg"
    ],
    "form_cues": [
      "Using a 41 inch band, stand on one end, spreading your feet a small amount. Bend at the hips to loop the end of the band behind your neck. This will be your starting position.",
      "Keeping your legs straight, extend through the hips to come to a near vertical position.",
      "Ensure that you do not round your back as you go down back to the starting position."
    ],
    "focus_tags": [
      "stronger_legs"
    ]
  },
  {
    "id": "push_h_bench_barbell",
    "name": "Barbell Flat Bench Press",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Barbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Pectoralis Major",
      "Triceps Brachii",
      "Anterior Deltoid"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "wrist_pain",
      "elbow_pain"
    ],
    "images": [
      "/exercises/push_h_bench_barbell/0.jpg",
      "/exercises/push_h_bench_barbell/1.jpg"
    ],
    "form_cues": [
      "Lie back on a flat bench. Using a medium width grip (a grip that creates a 90-degree angle in the middle of the movement between the forearms and the upper arms), lift the bar from the rack and hold it straight over you with your arms locked. This will be your starting position.",
      "From the starting position, breathe in and begin coming down slowly until the bar touches your middle chest.",
      "After a brief pause, push the bar back to the starting position as you breathe out. Focus on pushing the bar using your chest muscles. Lock your arms and squeeze your chest in the contracted position at the top of the motion, hold for a second and then start coming down slowly again. Tip: Ideally, lowering the weight should take about twice as long as raising it."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_h_bench_dumbbell",
    "name": "Dumbbell Flat Bench Press",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Pectoralis Major",
      "Triceps Brachii"
    ],
    "injury_conflict": [
      "shoulder_impingement"
    ],
    "images": [
      "/exercises/push_h_bench_dumbbell/0.jpg",
      "/exercises/push_h_bench_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Lie down on a flat bench with a dumbbell in each hand resting on top of your thighs. The palms of your hands will be facing each other.",
      "Then, using your thighs to help raise the dumbbells up, lift the dumbbells one at a time so that you can hold them in front of you at shoulder width.",
      "Once at shoulder width, rotate your wrists forward so that the palms of your hands are facing away from you. The dumbbells should be just to the sides of your chest, with your upper arm and forearm creating a 90 degree angle. Be sure to maintain full control of the dumbbells at all times. This will be your starting position."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_h_incline_dumbbell",
    "name": "Incline Dumbbell Press",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Upper Pectoralis",
      "Anterior Deltoid",
      "Triceps"
    ],
    "injury_conflict": [
      "shoulder_impingement"
    ],
    "images": [
      "/exercises/push_h_incline_dumbbell/0.jpg",
      "/exercises/push_h_incline_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Lie back on an incline bench with a dumbbell in each hand atop your thighs. The palms of your hands will be facing each other.",
      "Then, using your thighs to help push the dumbbells up, lift the dumbbells one at a time so that you can hold them at shoulder width.",
      "Once you have the dumbbells raised to shoulder width, rotate your wrists forward so that the palms of your hands are facing away from you. This will be your starting position."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_h_pushup_bodyweight",
    "name": "Standard Push-Up",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Pectoralis Major",
      "Triceps Brachii",
      "Core"
    ],
    "injury_conflict": [
      "wrist_pain",
      "elbow_pain"
    ],
    "images": [
      "/exercises/push_h_pushup_bodyweight/0.jpg",
      "/exercises/push_h_pushup_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Lie on the floor face down and place your hands about 36 inches apart while holding your torso up at arms length.",
      "Next, lower yourself downward until your chest almost touches the floor as you inhale.",
      "Now breathe out and press your upper body back up to the starting position while squeezing your chest."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_h_chest_press_machine",
    "name": "Machine Chest Press",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Machine"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Pectoralis Major",
      "Triceps"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/push_h_chest_press_machine/0.jpg",
      "/exercises/push_h_chest_press_machine/1.jpg"
    ],
    "form_cues": [
      "Load an appropriate weight onto the pins and adjust the seat for your height. The handles should be near the bottom or middle of the pectorals at the beginning of the motion.",
      "Your chest and head should be up and your shoulder blades retracted. This will be your starting position.",
      "Press the handles forward by extending through the elbow."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_h_cable_crossover",
    "name": "Standing Cable Flye",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Pectoralis Major"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/push_h_cable_crossover/0.jpg",
      "/exercises/push_h_cable_crossover/1.jpg"
    ],
    "form_cues": [
      "To get yourself into the starting position, place the pulleys on a high position (above your head), select the resistance to be used and hold the pulleys in each hand.",
      "Step forward in front of an imaginary straight line between both pulleys while pulling your arms together in front of you. Your torso should have a small forward bend from the waist. This will be your starting position.",
      "With a slight bend on your elbows in order to prevent stress at the biceps tendon, extend your arms to the side (straight out at both sides) in a wide arc until you feel a stretch on your chest. Breathe in as you perform this portion of the movement. Tip: Keep in mind that throughout the movement, the arms and torso should remain stationary; the movement should only occur at the shoulder joint."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_h_band_pushup",
    "name": "Band-Resisted Push-Up",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Band",
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Pectoralis Major",
      "Triceps"
    ],
    "injury_conflict": [
      "wrist_pain",
      "elbow_pain"
    ],
    "images": [
      "/exercises/push_h_band_pushup/0.jpg",
      "/exercises/push_h_band_pushup/1.jpg"
    ],
    "form_cues": [
      "Lie on the floor face down and body straight with your toes on the floor and the hands wider than shoulder width for a wide hand position and closer than shoulder width for a close hand position. Make sure you are holding your torso up at arms length.",
      "Lower yourself until your chest almost touches the floor as you inhale.",
      "Using your pectoral muscles, press your upper body back up to the starting position and squeeze your chest. Breathe out as you perform this step."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_v_ohp_barbell",
    "name": "Standing Overhead Barbell Press",
    "pattern": "Push_Vertical",
    "equipment": [
      "Barbell"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Anterior Deltoid",
      "Lateral Deltoid",
      "Triceps Brachii"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "lower_back_load",
      "neck_strain",
      "elbow_pain"
    ],
    "images": [
      "/exercises/push_v_ohp_barbell/0.jpg",
      "/exercises/push_v_ohp_barbell/1.jpg"
    ],
    "form_cues": [
      "Start by placing a barbell that is about chest high on a squat rack. Once you have selected the weights, grab the barbell using a pronated (palms facing forward) grip. Make sure to grip the bar wider than shoulder width apart from each other.",
      "Slightly bend the knees and place the barbell on your collar bone. Lift the barbell up keeping it lying on your chest. Take a step back and position your feet shoulder width apart from each other.",
      "Once you pick up the barbell with the correct grip length, lift the bar up over your head by locking your arms. Hold at about shoulder level and slightly in front of your head. This is your starting position."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_v_seated_dumbbell",
    "name": "Seated Dumbbell Shoulder Press",
    "pattern": "Push_Vertical",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Anterior Deltoid",
      "Lateral Deltoid",
      "Triceps"
    ],
    "injury_conflict": [
      "shoulder_impingement"
    ],
    "images": [
      "/exercises/push_v_seated_dumbbell/0.jpg",
      "/exercises/push_v_seated_dumbbell/1.jpg"
    ],
    "form_cues": [
      "While holding a dumbbell in each hand, sit on a military press bench or utility bench that has back support. Place the dumbbells upright on top of your thighs.",
      "Now raise the dumbbells to shoulder height one at a time using your thighs to help propel them up into position.",
      "Make sure to rotate your wrists so that the palms of your hands are facing forward. This is your starting position."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_v_arnold_dumbbell",
    "name": "Arnold Dumbbell Press",
    "pattern": "Push_Vertical",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Deltoids",
      "Triceps"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "elbow_pain"
    ],
    "images": [
      "/exercises/push_v_arnold_dumbbell/0.jpg",
      "/exercises/push_v_arnold_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Sit on an exercise bench with back support and hold two dumbbells in front of you at about upper chest level with your palms facing your body and your elbows bent. Tip: Your arms should be next to your torso. The starting position should look like the contracted portion of a dumbbell curl.",
      "Now to perform the movement, raise the dumbbells as you rotate the palms of your hands until they are facing forward.",
      "Continue lifting the dumbbells until your arms are extended above you in straight arm position. Breathe out as you perform this portion of the movement."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_v_pike_pushup",
    "name": "Pike Push-Up",
    "pattern": "Push_Vertical",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Anterior Deltoid",
      "Triceps",
      "Upper Trapezius"
    ],
    "injury_conflict": [
      "wrist_pain",
      "neck_strain",
      "elbow_pain"
    ],
    "images": [
      "/exercises/push_v_pike_pushup/0.jpg",
      "/exercises/push_v_pike_pushup/1.jpg"
    ],
    "form_cues": [
      "Lie on the floor face down and place your hands about 36 inches apart while holding your torso up at arms length. Move your feet up to a box or bench. This will be your starting position.",
      "Next, lower yourself downward until your chest almost touches the floor as you inhale.",
      "Now breathe out and press your upper body back up to the starting position while squeezing your chest."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_v_machine_press",
    "name": "Machine Overhead Press",
    "pattern": "Push_Vertical",
    "equipment": [
      "Machine"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Anterior Deltoid",
      "Triceps"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/push_v_machine_press/0.jpg",
      "/exercises/push_v_machine_press/1.jpg"
    ],
    "form_cues": [
      "Load an appropriate weight onto the pins and adjust the seat for your height. The handles should be near the top of the shoulders at the beginning of the motion. Your chest and head should be up and handles held with a pronated grip. This will be your starting position.",
      "Press the handles upward by extending through the elbow.",
      "After a brief pause at the top, return the weight to just above the start position, keeping tension on the muscles by not returning the weight to the stops until the set is complete."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_v_lateral_raise_dumbbell",
    "name": "Dumbbell Lateral Raise",
    "pattern": "Push_Vertical",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Lateral Deltoid"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/push_v_lateral_raise_dumbbell/0.jpg",
      "/exercises/push_v_lateral_raise_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Pick a couple of dumbbells and stand with a straight torso and the dumbbells by your side at arms length with the palms of the hand facing you. This will be your starting position.",
      "While maintaining the torso in a stationary position (no swinging), lift the dumbbells to your side with a slight bend on the elbow and the hands slightly tilted forward as if pouring water in a glass. Continue to go up until you arms are parallel to the floor. Exhale as you execute this movement and pause for a second at the top.",
      "Lower the dumbbells back down slowly to the starting position as you inhale."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "push_v_lateral_raise_cable",
    "name": "Cable Lateral Raise",
    "pattern": "Push_Vertical",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Lateral Deltoid"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/push_v_lateral_raise_cable/0.jpg",
      "/exercises/push_v_lateral_raise_cable/1.jpg"
    ],
    "form_cues": [
      "Stand in the middle of two low pulleys that are opposite to each other and place a flat bench right behind you (in perpendicular fashion to you; the narrow edge of the bench should be the one behind you). Select the weight to be used on each pulley.",
      "Now sit at the edge of the flat bench behind you with your feet placed in front of your knees.",
      "Bend forward while keeping your back flat and rest your torso on the thighs."
    ],
    "focus_tags": [
      "bigger_chest"
    ]
  },
  {
    "id": "pull_h_row_barbell",
    "name": "Barbell Bent-Over Row",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Barbell"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Latissimus Dorsi",
      "Rhomboids",
      "Middle Trapezius"
    ],
    "injury_conflict": [
      "lower_back_load",
      "elbow_pain"
    ],
    "images": [
      "/exercises/pull_h_row_barbell/0.jpg",
      "/exercises/pull_h_row_barbell/1.jpg"
    ],
    "form_cues": [
      "Holding a barbell with a pronated grip (palms facing down), bend your knees slightly and bring your torso forward, by bending at the waist, while keeping the back straight until it is almost parallel to the floor. Tip: Make sure that you keep the head up. The barbell should hang directly in front of you as your arms hang perpendicular to the floor and your torso. This is your starting position.",
      "Now, while keeping the torso stationary, breathe out and lift the barbell to you. Keep the elbows close to the body and only use the forearms to hold the weight. At the top contracted position, squeeze the back muscles and hold for a brief pause.",
      "Then inhale and slowly lower the barbell back to the starting position."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_h_row_single_dumbbell",
    "name": "Single-Arm Dumbbell Row",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Latissimus Dorsi",
      "Rhomboids",
      "Biceps Brachii"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_h_row_single_dumbbell/0.jpg",
      "/exercises/pull_h_row_single_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Choose a flat bench and place a dumbbell on each side of it.",
      "Place the right leg on top of the end of the bench, bend your torso forward from the waist until your upper body is parallel to the floor, and place your right hand on the other end of the bench for support.",
      "Use the left hand to pick up the dumbbell on the floor and hold the weight while keeping your lower back straight. The palm of the hand should be facing your torso. This will be your starting position."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_h_seated_cable_row",
    "name": "Seated Cable Row",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Rhomboids",
      "Latissimus Dorsi",
      "Middle Trapezius"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_h_seated_cable_row/0.jpg",
      "/exercises/pull_h_seated_cable_row/1.jpg"
    ],
    "form_cues": [
      "For this exercise you will need access to a low pulley row machine with a V-bar. Note: The V-bar will enable you to have a neutral grip where the palms of your hands face each other. To get into the starting position, first sit down on the machine and place your feet on the front platform or crossbar provided making sure that your knees are slightly bent and not locked.",
      "Lean over as you keep the natural alignment of your back and grab the V-bar handles.",
      "With your arms extended pull back until your torso is at a 90-degree angle from your legs. Your back should be slightly arched and your chest should be sticking out. You should be feeling a nice stretch on your lats as you hold the bar in front of you. This is the starting position of the exercise."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_h_chest_supported_row",
    "name": "Chest-Supported Machine Row",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Machine"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Upper Back",
      "Latissimus Dorsi"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_h_chest_supported_row/0.jpg",
      "/exercises/pull_h_chest_supported_row/1.jpg"
    ],
    "form_cues": [
      "Load an appropriate weight onto the pins and adjust the seat height so that the handles are at chest level. Grasp the handles with either a neutral or pronated grip. This will be your starting position.",
      "Pull the handles towards your torso, retracting your shoulder blades as you flex the elbow.",
      "Pause at the bottom of the motion, and then slowly return the handles to the starting position. For multiple repetitions, avoid completely returning the weight to the stops to keep tension on the muscles being worked."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_h_inverted_row_bodyweight",
    "name": "Inverted Bodyweight Row",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Rhomboids",
      "Latissimus Dorsi",
      "Biceps"
    ],
    "injury_conflict": [
      "elbow_pain"
    ],
    "images": [
      "/exercises/pull_h_inverted_row_bodyweight/0.jpg",
      "/exercises/pull_h_inverted_row_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Position a bar in a rack to about waist height. You can also use a smith machine.",
      "Take a wider than shoulder width grip on the bar and position yourself hanging underneath the bar. Your body should be straight with your heels on the ground with your arms fully extended. This will be your starting position.",
      "Begin by flexing the elbow, pulling your chest towards the bar. Retract your shoulder blades as you perform the movement."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_h_facepull_cable",
    "name": "Cable Face Pull",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Rear Deltoid",
      "Rotator Cuff",
      "Upper Trapezius"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_h_facepull_cable/0.jpg",
      "/exercises/pull_h_facepull_cable/1.jpg"
    ],
    "form_cues": [
      "Facing a high pulley with a rope or dual handles attached, pull the weight directly towards your face, separating your hands as you do so. Keep your upper arms parallel to the ground."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_h_band_pull_apart",
    "name": "Resistance Band Pull-Apart",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Band"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Rear Deltoid",
      "Rhomboids"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_h_band_pull_apart/0.jpg",
      "/exercises/pull_h_band_pull_apart/1.jpg"
    ],
    "form_cues": [
      "Begin with your arms extended straight out in front of you, holding the band with both hands.",
      "Initiate the movement by performing a reverse fly motion, moving your hands out laterally to your sides.",
      "Keep your elbows extended as you perform the movement, bringing the band to your chest. Ensure that you keep your shoulders back during the exercise."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_v_pullup_bodyweight",
    "name": "Strict Pull-Up",
    "pattern": "Pull_Vertical",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Latissimus Dorsi",
      "Biceps Brachii",
      "Teres Major"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "elbow_pain"
    ],
    "images": [
      "/exercises/pull_v_pullup_bodyweight/0.jpg",
      "/exercises/pull_v_pullup_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Grab the pull-up bar with the palms facing forward using the prescribed grip. Note on grips: For a wide grip, your hands need to be spaced out at a distance wider than your shoulder width. For a medium grip, your hands need to be spaced out at a distance equal to your shoulder width and for a close grip at a distance smaller than your shoulder width.",
      "As you have both arms extended in front of you holding the bar at the chosen grip width, bring your torso back around 30 degrees or so while creating a curvature on your lower back and sticking your chest out. This is your starting position.",
      "Pull your torso up until the bar touches your upper chest by drawing the shoulders and the upper arms down and back. Exhale as you perform this portion of the movement. Tip: Concentrate on squeezing the back muscles once you reach the full contracted position. The upper torso should remain stationary as it moves through space and only the arms should move. The forearms should do no other work other than hold the bar."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_v_chinup_bodyweight",
    "name": "Underhand Chin-Up",
    "pattern": "Pull_Vertical",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Latissimus Dorsi",
      "Biceps Brachii"
    ],
    "injury_conflict": [
      "elbow_pain"
    ],
    "images": [
      "/exercises/pull_v_chinup_bodyweight/0.jpg",
      "/exercises/pull_v_chinup_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Grab the pull-up bar with the palms facing your torso and a grip closer than the shoulder width.",
      "As you have both arms extended in front of you holding the bar at the chosen grip width, keep your torso as straight as possible while creating a curvature on your lower back and sticking your chest out. This is your starting position. Tip: Keeping the torso as straight as possible maximizes biceps stimulation while minimizing back involvement.",
      "As you breathe out, pull your torso up until your head is around the level of the pull-up bar. Concentrate on using the biceps muscles in order to perform the movement. Keep the elbows close to your body. Tip: The upper torso should remain stationary as it moves through space and only the arms should move. The forearms should do no other work other than hold the bar."
    ],
    "focus_tags": [
      "wider_back",
      "bigger_arms"
    ]
  },
  {
    "id": "pull_v_lat_pulldown_cable",
    "name": "Wide-Grip Lat Pulldown",
    "pattern": "Pull_Vertical",
    "equipment": [
      "Cable",
      "Machine"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Latissimus Dorsi",
      "Biceps Brachii"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_v_lat_pulldown_cable/0.jpg",
      "/exercises/pull_v_lat_pulldown_cable/1.jpg"
    ],
    "form_cues": [
      "Sit down on a pull-down machine with a wide bar attached to the top pulley. Make sure that you adjust the knee pad of the machine to fit your height. These pads will prevent your body from being raised by the resistance attached to the bar.",
      "Grab the bar with the palms facing forward using the prescribed grip. Note on grips: For a wide grip, your hands need to be spaced out at a distance wider than shoulder width. For a medium grip, your hands need to be spaced out at a distance equal to your shoulder width and for a close grip at a distance smaller than your shoulder width.",
      "As you have both arms extended in front of you holding the bar at the chosen grip width, bring your torso back around 30 degrees or so while creating a curvature on your lower back and sticking your chest out. This is your starting position."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_v_single_arm_pulldown",
    "name": "Single-Arm Half-Kneeling Lat Pulldown",
    "pattern": "Pull_Vertical",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Latissimus Dorsi"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_v_single_arm_pulldown/0.jpg",
      "/exercises/pull_v_single_arm_pulldown/1.jpg"
    ],
    "form_cues": [
      "Select an appropriate weight and adjust the knee pad to help keep you down. Grasp the handle with a pronated grip. This will be your starting position.",
      "Pull the handle down, squeezing your elbow to your side as you flex the elbow.",
      "Pause at the bottom of the motion, and then slowly return the handle to the starting position."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "pull_v_band_pulldown",
    "name": "Overhead Band Lat Pulldown",
    "pattern": "Pull_Vertical",
    "equipment": [
      "Band"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Latissimus Dorsi"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/pull_v_band_pulldown/0.jpg",
      "/exercises/pull_v_band_pulldown/1.jpg"
    ],
    "form_cues": [
      "Either standing or seated on a high bench, grasp two stirrup cables that are attached to the high pulleys. Grab with the opposing hand so your arms are crisscrossed about you and your palms are facing forward.",
      "Keeping your chest up and maintaining a slight arch in your lower back, pull the handles down as if you were doing a regular pulldown. The range of motion will be more of an arc. During the movement, rotate your hands so that in the bottom position your palms face each other rather than forward. Return slowly to the starting position and repeat."
    ],
    "focus_tags": [
      "wider_back"
    ]
  },
  {
    "id": "core_hanging_leg_raise",
    "name": "Hanging Leg Raise",
    "pattern": "Core",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Rectus Abdominis",
      "Hip Flexors"
    ],
    "injury_conflict": [
      "lower_back_load",
      "elbow_pain",
      "hip_impingement"
    ],
    "images": [
      "/exercises/core_hanging_leg_raise/0.jpg",
      "/exercises/core_hanging_leg_raise/1.jpg"
    ],
    "form_cues": [
      "Hang from a chin-up bar with both arms extended at arms length in top of you using either a wide grip or a medium grip. The legs should be straight down with the pelvis rolled slightly backwards. This will be your starting position.",
      "Raise your legs until the torso makes a 90-degree angle with the legs. Exhale as you perform this movement and hold the contraction for a second or so.",
      "Go back slowly to the starting position as you breathe in."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "core_plank_bodyweight",
    "name": "Forearm Plank",
    "pattern": "Core",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Transverse Abdominis",
      "Rectus Abdominis"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/core_plank_bodyweight/0.jpg",
      "/exercises/core_plank_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Get into a prone position on the floor, supporting your weight on your toes and your forearms. Your arms are bent and directly below the shoulder.",
      "Keep your body straight at all times, and hold this position as long as possible. To increase difficulty, an arm or leg can be raised."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "core_ab_wheel_rollout",
    "name": "Ab Wheel Rollout",
    "pattern": "Core",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Rectus Abdominis",
      "Latissimus Dorsi"
    ],
    "injury_conflict": [
      "lower_back_load",
      "elbow_pain"
    ],
    "images": [
      "/exercises/core_ab_wheel_rollout/0.jpg",
      "/exercises/core_ab_wheel_rollout/1.jpg"
    ],
    "form_cues": [
      "Hold the Ab Roller with both hands and kneel on the floor.",
      "Now place the ab roller on the floor in front of you so that you are on all your hands and knees (as in a kneeling push up position). This will be your starting position.",
      "Slowly roll the ab roller straight forward, stretching your body into a straight position. Tip: Go down as far as you can without touching the floor with your body. Breathe in during this portion of the movement."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "core_cable_woodchopper",
    "name": "Cable Woodchopper",
    "pattern": "Core",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Obliques",
      "Rotational Core"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/core_cable_woodchopper/0.jpg",
      "/exercises/core_cable_woodchopper/1.jpg"
    ],
    "form_cues": [
      "Connect a standard handle to a tower, and move the cable to the highest pulley position.",
      "With your side to the cable, grab the handle with one hand and step away from the tower. You should be approximately arm's length away from the pulley, with the tension of the weight on the cable. Your outstretched arm should be aligned with the cable.",
      "With your feet positioned shoulder width apart, reach upward with your other hand and grab the handle with both hands. Your arms should still be fully extended."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "core_pallof_press",
    "name": "Cable / Band Pallof Press",
    "pattern": "Core",
    "equipment": [
      "Cable",
      "Band"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Anti-Rotational Core",
      "Obliques"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/core_pallof_press/0.jpg",
      "/exercises/core_pallof_press/1.jpg"
    ],
    "form_cues": [
      "Connect a standard handle to a tower, and—if possible—position the cable to shoulder height. If not, a low pulley will suffice.",
      "With your side to the cable, grab the handle with both hands and step away from the tower. You should be approximately arm's length away from the pulley, with the tension of the weight on the cable.",
      "With your feet positioned hip-width apart and knees slightly bent, hold the cable to the middle of your chest. This will be your starting position."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "core_dead_bug_bodyweight",
    "name": "Dead Bug",
    "pattern": "Core",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Deep Core Stabilizers",
      "Rectus Abdominis"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/core_dead_bug_bodyweight/0.jpg",
      "/exercises/core_dead_bug_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Begin lying on your back with your hands extended above you toward the ceiling.",
      "Bring your feet, knees, and hips up to 90 degrees.",
      "Exhale hard to bring your ribcage down and flatten your back onto the floor, rotating your pelvis up and squeezing your glutes. Hold this position throughout the movement. This will be your starting position."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "core_russian_twist",
    "name": "Russian Twist",
    "pattern": "Core",
    "equipment": [
      "Bodyweight",
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Obliques"
    ],
    "injury_conflict": [
      "lower_back_load"
    ],
    "images": [
      "/exercises/core_russian_twist/0.jpg",
      "/exercises/core_russian_twist/1.jpg"
    ],
    "form_cues": [
      "Lie down on the floor placing your feet either under something that will not move or by having a partner hold them. Your legs should be bent at the knees.",
      "Elevate your upper body so that it creates an imaginary V-shape with your thighs. Your arms should be fully extended in front of you perpendicular to your torso and with the hands clasped. This is the starting position.",
      "Twist your torso to the right side until your arms are parallel with the floor while breathing out."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "carry_farmers_walk_dumbbell",
    "name": "Dumbbell Farmer's Walk",
    "pattern": "Carry",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Forearms / Grip",
      "Trapezius",
      "Core"
    ],
    "injury_conflict": [
      "neck_strain"
    ],
    "images": [
      "/exercises/carry_farmers_walk_dumbbell/0.jpg",
      "/exercises/carry_farmers_walk_dumbbell/1.jpg"
    ],
    "form_cues": [
      "There are various implements that can be used for the farmers walk. These can also be performed with heavy dumbbells or short bars if these implements aren't available. Begin by standing between the implements.",
      "After gripping the handles, lift them up by driving through your heels, keeping your back straight and your head up.",
      "Walk taking short, quick steps, and don't forget to breathe. Move for a given distance, typically 50-100 feet, as fast as possible."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "carry_suitcase_single_dumbbell",
    "name": "Suitcase Carry (Single-Side)",
    "pattern": "Carry",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Obliques",
      "Grip",
      "Quadratus Lumborum"
    ],
    "injury_conflict": [],
    "images": [
      "/exercises/carry_suitcase_single_dumbbell/0.jpg",
      "/exercises/carry_suitcase_single_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Position the frame at the starting point, and load with the appropriate weight. Standing in the center of the frame, begin by gripping the handles and driving through your heels to lift the frame. Ensure your chest and head are up and your back is straight.",
      "Immediately begin walking briskly with quick, controlled steps. Keep your chest up and head forward, and make sure you continue breathing. Bring the frame to the ground after you have reached the end point."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "carry_waiters_walk_dumbbell",
    "name": "Overhead Waiter's Walk",
    "pattern": "Carry",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Advanced",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Shoulder Stabilizers",
      "Core",
      "Trapezius"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "neck_strain",
      "elbow_pain"
    ],
    "images": [
      "/exercises/carry_waiters_walk_dumbbell/0.jpg",
      "/exercises/carry_waiters_walk_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Clean two kettlebells to your shoulders. Clean the kettlebells to your shoulders by extending through the legs and hips as you swing the kettlebells towards your shoulders. Rotate your wrists as you do so, so that the palms face forward.",
      "Press the kettlebells up and out. As the kettlebells pass your head, lean into the weights so that the kettlebells are racked behind your head. Make sure to contract your lats, butt, and stomach for added stability."
    ],
    "focus_tags": [
      "less_belly_fat"
    ]
  },
  {
    "id": "push_h_dips_parallel_bodyweight",
    "name": "Parallel Bar Dips",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Triceps",
      "Pectoralis Major",
      "Anterior Deltoids"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "elbow_pain",
      "wrist_pain"
    ],
    "focus_tags": [
      "bigger_arms",
      "bigger_chest"
    ],
    "images": [
      "/exercises/push_h_dips_parallel_bodyweight/0.jpg",
      "/exercises/push_h_dips_parallel_bodyweight/1.jpg"
    ],
    "form_cues": [
      "To get into the starting position, hold your body at arm's length with your arms nearly locked above the bars.",
      "Now, inhale and slowly lower yourself downward. Your torso should remain upright and your elbows should stay close to your body. This helps to better focus on tricep involvement. Lower yourself until there is a 90 degree angle formed between the upper arm and forearm.",
      "Then, exhale and push your torso back up using your triceps to bring your body back to the starting position."
    ]
  },
  {
    "id": "push_h_bench_dips_bodyweight",
    "name": "Bench / Chair Tricep Dips",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Triceps",
      "Anterior Deltoids"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "wrist_pain"
    ],
    "focus_tags": [
      "bigger_arms"
    ],
    "images": [
      "/exercises/push_h_bench_dips_bodyweight/0.jpg",
      "/exercises/push_h_bench_dips_bodyweight/1.jpg"
    ],
    "form_cues": [
      "For this exercise you will need to place a bench behind your back. With the bench perpendicular to your body, and while looking away from it, hold on to the bench on its edge with the hands fully extended, separated at shoulder width. The legs will be extended forward, bent at the waist and perpendicular to your torso. This will be your starting position.",
      "Slowly lower your body as you inhale by bending at the elbows until you lower yourself far enough to where there is an angle slightly smaller than 90 degrees between the upper arm and the forearm. Tip: Keep the elbows as close as possible throughout the movement. Forearms should always be pointing down.",
      "Using your triceps to bring your torso up again, lift yourself back to the starting position."
    ]
  },
  {
    "id": "push_h_diamond_pushup_bodyweight",
    "name": "Diamond (Close-Grip) Push-Up",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Triceps",
      "Pectoralis Major"
    ],
    "injury_conflict": [
      "wrist_pain",
      "elbow_pain"
    ],
    "focus_tags": [
      "bigger_arms",
      "bigger_chest"
    ],
    "images": [
      "/exercises/push_h_diamond_pushup_bodyweight/0.jpg",
      "/exercises/push_h_diamond_pushup_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Lie on the floor face down and place your hands closer than shoulder width for a close hand position. Make sure that you are holding your torso up at arms' length.",
      "Lower yourself until your chest almost touches the floor as you inhale.",
      "Using your triceps and some of your pectoral muscles, press your upper body back up to the starting position and squeeze your chest. Breathe out as you perform this step."
    ]
  },
  {
    "id": "push_h_incline_pushup_bodyweight",
    "name": "Incline Bodyweight Push-Up",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Pectoralis Major",
      "Triceps"
    ],
    "injury_conflict": [],
    "focus_tags": [
      "bigger_chest"
    ],
    "images": [
      "/exercises/push_h_incline_pushup_bodyweight/0.jpg",
      "/exercises/push_h_incline_pushup_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Stand facing bench or sturdy elevated platform. Place hands on edge of bench or platform, slightly wider than shoulder width.",
      "Position forefoot back from bench or platform with arms and body straight. Arms should be perpendicular to body. Keeping body straight, lower chest to edge of box or platform by bending arms.",
      "Push body up until arms are extended. Repeat."
    ]
  },
  {
    "id": "push_h_decline_pushup_bodyweight",
    "name": "Decline Push-Up",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Upper Chest",
      "Anterior Deltoids",
      "Triceps"
    ],
    "injury_conflict": [
      "shoulder_impingement",
      "wrist_pain"
    ],
    "focus_tags": [
      "bigger_chest",
      "bigger_arms"
    ],
    "images": [
      "/exercises/push_h_decline_pushup_bodyweight/0.jpg",
      "/exercises/push_h_decline_pushup_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Lie on the floor face down and place your hands about 36 inches apart while holding your torso up at arms length. Move your feet up to a box or bench. This will be your starting position.",
      "Next, lower yourself downward until your chest almost touches the floor as you inhale.",
      "Now breathe out and press your upper body back up to the starting position while squeezing your chest."
    ]
  },
  {
    "id": "hinge_glute_bridge_bodyweight",
    "name": "Bodyweight Glute Bridge",
    "pattern": "Hinge",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Glutes",
      "Hamstrings"
    ],
    "injury_conflict": [],
    "focus_tags": [
      "stronger_legs"
    ],
    "images": [
      "/exercises/hinge_glute_bridge_bodyweight/0.jpg",
      "/exercises/hinge_glute_bridge_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Lie flat on the floor on your back with the hands by your side and your knees bent. Your feet should be placed around shoulder width. This will be your starting position.",
      "Pushing mainly with your heels, lift your hips off the floor while keeping your back straight. Breathe out as you perform this part of the motion and hold at the top for a second.",
      "Slowly go back to the starting position as you breathe in."
    ]
  },
  {
    "id": "hinge_single_leg_glute_bridge",
    "name": "Single-Leg Glute Bridge",
    "pattern": "Hinge",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Glutes",
      "Hamstrings",
      "Core"
    ],
    "injury_conflict": [],
    "focus_tags": [
      "stronger_legs"
    ],
    "images": [
      "/exercises/hinge_single_leg_glute_bridge/0.jpg",
      "/exercises/hinge_single_leg_glute_bridge/1.jpg"
    ],
    "form_cues": [
      "Lay on the floor with your feet flat and knees bent.",
      "Raise one leg off of the ground, pulling the knee to your chest. This will be your starting position.",
      "Execute the movement by driving through the heel, extending your hip upward and raising your glutes off of the ground."
    ]
  },
  {
    "id": "squat_jump_bodyweight",
    "name": "Bodyweight Jump Squat",
    "pattern": "Squat",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "High",
    "muscles_primary": [
      "Quadriceps",
      "Glutes",
      "Calves"
    ],
    "injury_conflict": [
      "knee_acute_pain",
      "ankle_instability",
      "lower_back_load"
    ],
    "focus_tags": [
      "stronger_legs",
      "less_belly_fat"
    ],
    "images": [
      "/exercises/squat_jump_bodyweight/0.jpg",
      "/exercises/squat_jump_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Cross your arms over your chest.",
      "With your head up and your back straight, position your feet at shoulder width.",
      "Keeping your back straight and chest up, squat down as you inhale until your upper thighs are parallel, or lower, to the floor."
    ]
  },
  {
    "id": "core_mountain_climbers_bodyweight",
    "name": "Mountain Climbers",
    "pattern": "Core",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Core",
      "Hip Flexors",
      "Shoulders"
    ],
    "injury_conflict": [
      "wrist_pain"
    ],
    "focus_tags": [
      "less_belly_fat"
    ],
    "images": [
      "/exercises/core_mountain_climbers_bodyweight/0.jpg",
      "/exercises/core_mountain_climbers_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Begin in a pushup position, with your weight supported by your hands and toes. Flexing the knee and hip, bring one leg until the knee is approximately under the hip. This will be your starting position.",
      "Explosively reverse the positions of your legs, extending the bent leg until the leg is straight and supported by the toe, and bringing the other foot up with the hip and knee flexed. Repeat in an alternating fashion for 20-30 seconds."
    ]
  },
  {
    "id": "core_side_plank_bodyweight",
    "name": "Side Plank",
    "pattern": "Core",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Obliques",
      "Core"
    ],
    "injury_conflict": [
      "shoulder_impingement"
    ],
    "focus_tags": [
      "less_belly_fat"
    ],
    "images": [
      "/exercises/core_side_plank_bodyweight/0.jpg",
      "/exercises/core_side_plank_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Perform Side Plank with controlled tempo, full range of motion, and steady breathing."
    ]
  },
  {
    "id": "core_flutter_kicks_bodyweight",
    "name": "Flutter Kicks",
    "pattern": "Core",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Lower Abs",
      "Hip Flexors"
    ],
    "injury_conflict": [
      "lower_back_load",
      "hip_impingement"
    ],
    "focus_tags": [
      "less_belly_fat"
    ],
    "images": [
      "/exercises/core_flutter_kicks_bodyweight/0.jpg",
      "/exercises/core_flutter_kicks_bodyweight/1.jpg"
    ],
    "form_cues": [
      "On a flat bench lie facedown with the hips on the edge of the bench, the legs straight with toes high off the floor and with the arms on top of the bench holding on to the front edge.",
      "Squeeze your glutes and hamstrings and straighten the legs until they are level with the hips. This will be your starting position.",
      "Start the movement by lifting the left leg higher than the right leg."
    ]
  },
  {
    "id": "carry_inchworm_walk_bodyweight",
    "name": "Bodyweight Inchworm Walkout",
    "pattern": "Carry",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Core",
      "Shoulders",
      "Hamstrings"
    ],
    "injury_conflict": [
      "wrist_pain"
    ],
    "focus_tags": [
      "less_belly_fat"
    ],
    "images": [
      "/exercises/carry_inchworm_walk_bodyweight/0.jpg",
      "/exercises/carry_inchworm_walk_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Stand with your feet close together. Keeping your legs straight, stretch down and put your hands on the floor directly in front of you. This will be your starting position.",
      "Begin by walking your hands forward slowly, alternating your left and your right. As you do so, bend only at the hip, keeping your legs straight.",
      "Keep going until your body is parallel to the ground in a pushup position."
    ]
  },
  {
    "id": "carry_bear_crawl_bodyweight",
    "name": "Bodyweight Bear Crawl",
    "pattern": "Carry",
    "equipment": [
      "Bodyweight"
    ],
    "difficulty": "Intermediate",
    "fatigue_cost": "Medium",
    "muscles_primary": [
      "Core",
      "Shoulders",
      "Quadriceps"
    ],
    "injury_conflict": [
      "wrist_pain",
      "knee_acute_pain"
    ],
    "focus_tags": [
      "less_belly_fat"
    ],
    "images": [
      "/exercises/carry_bear_crawl_bodyweight/0.jpg",
      "/exercises/carry_bear_crawl_bodyweight/1.jpg"
    ],
    "form_cues": [
      "Wearing either a harness or a loose weight belt, attach the chain to the back so that you will be facing away from the sled. Bend down so that your hands are on the ground. Your back should be flat and knees bent. This is your starting position.",
      "Begin by driving with legs, alternating left and right. Use your hands to maintain balance and to help pull. Try to keep your back flat as you move over a given distance."
    ]
  },
  {
    "id": "arm_bicep_curl_dumbbell",
    "name": "Dumbbell Bicep Curl",
    "pattern": "Pull_Vertical",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Biceps",
      "Forearms"
    ],
    "injury_conflict": [
      "elbow_pain",
      "wrist_pain"
    ],
    "focus_tags": [
      "bigger_arms"
    ],
    "images": [
      "/exercises/arm_bicep_curl_dumbbell/0.jpg",
      "/exercises/arm_bicep_curl_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Stand up straight with a dumbbell in each hand at arm's length. Keep your elbows close to your torso and rotate the palms of your hands until they are facing forward. This will be your starting position.",
      "Now, keeping the upper arms stationary, exhale and curl the weights while contracting your biceps. Continue to raise the weights until your biceps are fully contracted and the dumbbells are at shoulder level. Hold the contracted position for a brief pause as you squeeze your biceps.",
      "Then, inhale and slowly begin to lower the dumbbells back to the starting position."
    ]
  },
  {
    "id": "arm_hammer_curl_dumbbell",
    "name": "Dumbbell Hammer Curl",
    "pattern": "Pull_Horizontal",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Biceps",
      "Brachialis",
      "Forearms"
    ],
    "injury_conflict": [],
    "focus_tags": [
      "bigger_arms"
    ],
    "images": [
      "/exercises/arm_hammer_curl_dumbbell/0.jpg",
      "/exercises/arm_hammer_curl_dumbbell/1.jpg"
    ],
    "form_cues": [
      "Stand up with your torso upright and a dumbbell on each hand being held at arms length. The elbows should be close to the torso.",
      "The palms of the hands should be facing your torso. This will be your starting position.",
      "Now, while holding your upper arm stationary, exhale and curl the weight forward while contracting the biceps. Continue to raise the weight until the biceps are fully contracted and the dumbbell is at shoulder level. Hold the contracted position for a brief moment as you squeeze the biceps. Tip: Focus on keeping the elbow stationary and only moving your forearm."
    ]
  },
  {
    "id": "arm_tricep_pushdown_cable",
    "name": "Cable Tricep Rope Pushdown",
    "pattern": "Push_Horizontal",
    "equipment": [
      "Cable"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Triceps"
    ],
    "injury_conflict": [],
    "focus_tags": [
      "bigger_arms"
    ],
    "images": [
      "/exercises/arm_tricep_pushdown_cable/0.jpg",
      "/exercises/arm_tricep_pushdown_cable/1.jpg"
    ],
    "form_cues": [
      "Attach a rope attachment to a high pulley and grab with a neutral grip (palms facing each other).",
      "Standing upright with the torso straight and a very small inclination forward, bring the upper arms close to your body and perpendicular to the floor. The forearms should be pointing up towards the pulley as they hold the rope with the palms facing each other. This is your starting position.",
      "Using the triceps, bring the rope down as you bring each side of the rope to the side of your thighs. At the end of the movement the arms are fully extended and perpendicular to the floor. The upper arms should always remain stationary next to your torso and only the forearms should move. Exhale as you perform this movement."
    ]
  },
  {
    "id": "arm_overhead_tricep_ext_dumbbell",
    "name": "Overhead Dumbbell Tricep Extension",
    "pattern": "Push_Vertical",
    "equipment": [
      "Dumbbell"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Triceps"
    ],
    "injury_conflict": [
      "elbow_pain",
      "shoulder_impingement"
    ],
    "focus_tags": [
      "bigger_arms"
    ],
    "images": [
      "/exercises/arm_overhead_tricep_ext_dumbbell/0.jpg",
      "/exercises/arm_overhead_tricep_ext_dumbbell/1.jpg"
    ],
    "form_cues": [
      "To begin, stand up with a dumbbell held by both hands. Your feet should be about shoulder width apart from each other. Slowly use both hands to grab the dumbbell and lift it over your head until both arms are fully extended.",
      "The resistance should be resting in the palms of your hands with your thumbs around it. The palm of the hands should be facing up towards the ceiling. This will be your starting position.",
      "Keeping your upper arms close to your head with elbows in and perpendicular to the floor, lower the resistance in a semicircular motion behind your head until your forearms touch your biceps. Tip: The upper arms should remain stationary and only the forearms should move. Breathe in as you perform this step."
    ]
  },
  {
    "id": "arm_band_tricep_ext",
    "name": "Band Overhead Tricep Extension",
    "pattern": "Push_Vertical",
    "equipment": [
      "Band"
    ],
    "difficulty": "Beginner",
    "fatigue_cost": "Low",
    "muscles_primary": [
      "Triceps"
    ],
    "injury_conflict": [],
    "focus_tags": [
      "bigger_arms"
    ],
    "images": [
      "/exercises/arm_band_tricep_ext/0.jpg",
      "/exercises/arm_band_tricep_ext/1.jpg"
    ],
    "form_cues": [
      "For this exercise anchor a band to the ground. We used an incline bench and anchored the band to the base, standing over the bench. Alternatively, this could be performed standing on the band.",
      "To begin, pull the band behind your head, holding it with a pronated grip and your elbows up. This will be your starting position.",
      "To perform the movement, extend through the elbow to to straighten your arms, ensuring that you keep your upper arm in place."
    ]
  }
];
