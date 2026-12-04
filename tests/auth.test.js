import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

let server;
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      baseUrl = `http://127.0.0.1:${server.address().port}`;
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('Auth lifecycle: signup, settings persistence, versioned profile, plan source, workout logs, login, logout', async () => {
  const email = `phase1-${Date.now()}@example.com`;
  const password = 'strongpassword123';

  // 1. Unauthenticated /me returns 401
  const unauthRes = await fetch(`${baseUrl}/api/v1/auth/me`);
  assert.strictEqual(unauthRes.status, 401);

  // 2. Signup
  const signupRes = await fetch(`${baseUrl}/api/v1/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Jordan', email, password, settings: { theme: 'dark', weightUnit: 'lbs' } })
  });
  assert.strictEqual(signupRes.status, 201);
  const setCookie = signupRes.headers.get('set-cookie');
  assert.ok(setCookie && setCookie.includes('highfit_session='));
  const cookieHeader = setCookie.split(';')[0];

  const signupBody = await signupRes.json();
  assert.strictEqual(signupBody.user.name, 'Jordan');
  assert.strictEqual(signupBody.settings.theme, 'dark');
  assert.strictEqual(signupBody.settings.weightUnit, 'lbs');

  // 3. Duplicate signup returns 409
  const dupRes = await fetch(`${baseUrl}/api/v1/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Jordan', email, password })
  });
  assert.strictEqual(dupRes.status, 409);

  // 4. PATCH /settings persists changes
  const patchRes = await fetch(`${baseUrl}/api/v1/settings`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ heightUnit: 'ft' })
  });
  assert.strictEqual(patchRes.status, 200);
  const patchBody = await patchRes.json();
  assert.strictEqual(patchBody.settings.theme, 'dark');
  assert.strictEqual(patchBody.settings.heightUnit, 'ft');

  // 5. Generate plan while authenticated saves versioned profile & generation_source
  const rawInput = {
    age: 29,
    gender: 'Male',
    weightKg: 80,
    heightCm: 180,
    goal: 'MuscleGain',
    sleepQuality: 'High',
    stressLevel: 'Low',
    timeAvailable: 60,
    daysAvailable: 4,
    equipment_access: ['Barbell', 'Dumbbell'],
    injuries: []
  };
  const planRes = await fetch(`${baseUrl}/api/v1/generate-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ raw_input: rawInput })
  });
  assert.strictEqual(planRes.status, 200);
  const planBody = await planRes.json();
  assert.strictEqual(planBody.user_id, signupBody.user.id);
  assert.ok(['ai', 'solver'].includes(planBody.generation_source));

  // 6. Log a workout session (weights stored in kg)
  const logRes = await fetch(`${baseUrl}/api/v1/workouts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({
      plan_id: planBody.plan_id,
      day_label: 'Day 1 - Upper Power',
      duration_seconds: 2400,
      total_volume_kg: 1850,
      sets_completed: 12,
      sets: [{ exercise: 'Bench Press', weightKg: 80, reps: 8 }]
    })
  });
  assert.strictEqual(logRes.status, 201);

  // 7. /auth/me hydrates settings, versioned assessment, activePlan, and workoutLogs
  const meRes = await fetch(`${baseUrl}/api/v1/auth/me`, {
    headers: { Cookie: cookieHeader }
  });
  assert.strictEqual(meRes.status, 200);
  const meBody = await meRes.json();
  assert.strictEqual(meBody.settings.theme, 'dark');
  assert.strictEqual(meBody.profile.assessment_version, 1);
  assert.strictEqual(meBody.profile.assessment.weightKg, 80);
  assert.ok(Array.isArray(meBody.activePlan.days));
  assert.ok(['ai', 'solver'].includes(meBody.activePlan.generation_source));
  assert.strictEqual(meBody.workoutLogs.length, 1);
  assert.strictEqual(meBody.workoutLogs[0].total_volume_kg, 1850);

  // 8. Logout clears session
  const logoutRes = await fetch(`${baseUrl}/api/v1/auth/logout`, { method: 'POST' });
  assert.strictEqual(logoutRes.status, 200);

  // 9. Login works with correct password and rejects wrong password
  const badLogin = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'wrongpassword' })
  });
  assert.strictEqual(badLogin.status, 401);

  const goodLogin = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  assert.strictEqual(goodLogin.status, 200);
  const loginBody = await goodLogin.json();
  assert.strictEqual(loginBody.user.email, email);
  assert.strictEqual(loginBody.workoutLogs.length, 1);
});

test('Strict cross-user data isolation: User B cannot read or overwrite User A plans, profile, or logs', async () => {
  const ts = Date.now();
  const signupA = await fetch(`${baseUrl}/api/v1/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'User A', email: `usera-${ts}@example.com`, password: 'passwordA1' })
  });
  const cookieA = signupA.headers.get('set-cookie').split(';')[0];
  const userA = (await signupA.json()).user;

  const signupB = await fetch(`${baseUrl}/api/v1/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'User B', email: `userb-${ts}@example.com`, password: 'passwordB1' })
  });
  const cookieB = signupB.headers.get('set-cookie').split(';')[0];
  const userB = (await signupB.json()).user;

  const validRawInput = {
    age: 30,
    gender: 'Female',
    weightKg: 65,
    heightCm: 168,
    goal: 'FatLoss',
    sleepQuality: 'High',
    stressLevel: 'Low',
    timeAvailable: 50,
    daysAvailable: 3,
    equipment_access: ['Dumbbell', 'Bodyweight'],
    injuries: []
  };

  // User A generates a plan and logs a workout
  const planA = await fetch(`${baseUrl}/api/v1/generate-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieA },
    body: JSON.stringify({ raw_input: validRawInput })
  });
  assert.strictEqual(planA.status, 200);

  await fetch(`${baseUrl}/api/v1/workouts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieA },
    body: JSON.stringify({ day_label: 'Secret A Session', total_volume_kg: 999, sets_completed: 6 })
  });

  // Unauthenticated POST /generate-plan is blocked (401)
  const unauthGen = await fetch(`${baseUrl}/api/v1/generate-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userA.id, raw_input: validRawInput })
  });
  assert.strictEqual(unauthGen.status, 401);

  // User B tries to read User A's plans via query param -> still receives ONLY User B's plans (0)
  const plansBRes = await fetch(`${baseUrl}/api/v1/plans?user_id=${userA.id}`, {
    headers: { Cookie: cookieB }
  });
  assert.strictEqual(plansBRes.status, 200);
  const plansBBody = await plansBRes.json();
  assert.strictEqual(plansBBody.plans.length, 0);

  // User B tries to spoof user_id = userA.id on /generate-plan -> saved strictly under userB.id
  const spoofGen = await fetch(`${baseUrl}/api/v1/generate-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieB },
    body: JSON.stringify({ user_id: userA.id, raw_input: validRawInput })
  });
  assert.strictEqual(spoofGen.status, 200);
  const spoofBody = await spoofGen.json();
  assert.strictEqual(spoofBody.user_id, userB.id);

  // User B's /auth/me contains zero logs from User A
  const meB = await (await fetch(`${baseUrl}/api/v1/auth/me`, { headers: { Cookie: cookieB } })).json();
  assert.strictEqual(meB.user.id, userB.id);
  assert.strictEqual(meB.workoutLogs.length, 0);
});
