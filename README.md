# HighFit

**HighFit** is a personal workout and nutrition web app that builds a realistic training plan around your body, sleep, stress, schedule, equipment, and joints—and helps you track real progress in the gym or at home.

---

## What HighFit Does

### 1. Personalized Assessment (Try First, Save After)
* **Simple 4-step setup:** Pick your goal (**Build Muscle** or **Lose Fat**), enter your age, weight (`kg` or `lbs`), and height (`cm` or `ft/in`).
* **Real-life schedule & sleep:** Choose how many hours you sleep (**Under 5 hrs**, **5–7 hrs**, or **7+ hrs**), your stress level, how many days a week you can train, and how long each session can be.
* **Gym, Home, or Mixed:** Train at a gym, at home, or split your week between both (for example: 2 gym days + 1 home day). Each day only uses the equipment available where you are training.
* **Joint protection:** Protect up to 8 areas—Lower Back, Shoulders, Knees, Wrists, Neck, Elbows, Hips, and Ankles—so high-strain movements are automatically filtered out.
* **Clear Plan Summary:** Review your full plan, daily calorie & protein targets, and the plain-English reasoning behind your split *before* creating your account to save it.

### 2. Custom Routines & Easy Swaps
* **Day-by-day workout plan:** Clear sets, reps, effort level, rest times, and a short explanation for why each exercise is in your plan.
* **Swap any exercise:** Don't like a movement? Swap it for another joint-safe exercise that fits that day's equipment (gym or home).
* **Exercise pictures & form tips:** View Start/Finish reference photos and 3 simple form cues right inside your routine, the Exercise Library, Swap menu, and Live Workout screen.

### 3. Live Workout Timer & Weight Logging
* **Guided session mode:** Step through each exercise with a rest timer matched to that exercise's prescribed rest time.
* **Log your actual lifts:** Record the weight and reps for every set. Your previous weights are remembered automatically.
* **Know when to level up:** When you hit the top of your rep range across all sets, HighFit nudges you to add `+2.5 kg` (or `+5 lbs`) next time.

### 4. Real Progress & Simple Goals
* **No guesswork:** Every number on your dashboard comes from workouts you actually finish.
* **Weekly Mon–Sun chart:** Lights up the exact days you trained this week alongside your total workouts and total weight lifted.
* **Simple goals:** Track weekly workouts done, check off whether you hit your daily food target (**Yes** / **Close**), and see which exercises are ready for heavier weight.
* **Helpful notifications:** Daily workout reminders, coach tips, completed workout summaries, and weight level-up alerts.

### 5. Your Account & Settings
* **Light & Dark Mode:** Switch themes anytime.
* **Units & Sound:** Pick `kg` or `lbs`, `cm` or `ft/in`, and turn timer chimes on or off—everything stays saved to your account.
* **Responsive design:** Works cleanly on phones, tablets, and desktop browsers.

---

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   npm install --prefix client
   ```

2. **Start the app** (in two terminals):
   ```bash
   # Terminal 1 (Backend)
   npm run dev

   # Terminal 2 (Frontend)
   npm run dev --prefix client
   ```
   *(On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is restricted.)*

3. Open **http://localhost:5173** in your browser.
