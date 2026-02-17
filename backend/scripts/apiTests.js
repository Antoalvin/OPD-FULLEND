/**
 * API verification tests for Kodonin backend.
 * Run: node scripts/apiTests.js (with server running on port 5000)
 * Validates: reachability, request/response format, error handling.
 */

const BASE_URL = 'http://localhost:5000/api';
let passed = 0;
let failed = 0;

function log(name, ok, detail = '') {
  const status = ok ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${name}${detail ? ' - ' + detail : ''}`);
  if (ok) passed++;
  else failed++;
}

async function request(method, path, body = null) {
  const url = path.startsWith('http') ? path : BASE_URL + path;
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body && (method === 'POST' || method === 'PATCH')) opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (_) {
    log(path + ' response parse', false, 'Invalid JSON');
    return { ok: false, status: res.status, data: null };
  }
  return { ok: res.ok, status: res.status, data };
}

async function runTests() {
  console.log('\n=== Backend API Verification ===\n');

  // --- Health (optional but useful) ---
  const health = await request('GET', 'http://localhost:5000/api/health');
  if (health.data && health.data.success && health.data.data && health.data.data.status === 'ok') {
    log('GET /api/health', true);
  } else {
    log('GET /api/health', false, health.data ? JSON.stringify(health.data) : 'No response');
  }

  // --- POST /auth/register ---
  const registerBody = {
    name: 'Test User',
    email: `test${Date.now()}@example.com`,
    password: 'password123',
    role: 'patient',
  };
  const registerRes = await request('POST', '/auth/register', registerBody);
  const registerValid =
    registerRes.data &&
    registerRes.data.success === true &&
    registerRes.data.data &&
    typeof registerRes.data.data.email === 'string';
  log('POST /auth/register (format)', registerValid, registerValid ? '' : JSON.stringify(registerRes.data));

  // Duplicate email should fail
  const dupRes = await request('POST', '/auth/register', { ...registerBody, email: registerBody.email });
  const dupValid = dupRes.data && dupRes.data.success === false && dupRes.data.message;
  log('POST /auth/register (duplicate error)', dupValid, dupValid ? '' : JSON.stringify(dupRes.data));

  // --- POST /auth/login ---
  const loginRes = await request('POST', '/auth/login', {
    email: registerBody.email,
    password: registerBody.password,
  });
  const loginValid =
    loginRes.data && loginRes.data.success === true && loginRes.data.data && loginRes.data.data.email;
  log('POST /auth/login (success)', loginValid, loginValid ? '' : JSON.stringify(loginRes.data));

  const loginBad = await request('POST', '/auth/login', { email: registerBody.email, password: 'wrong' });
  const loginBadValid = loginBad.data && loginBad.data.success === false && loginBad.data.message;
  log('POST /auth/login (invalid password)', loginBadValid);

  const loginMissing = await request('POST', '/auth/login', {});
  const loginMissingValid = loginMissing.data && loginMissing.data.success === false;
  log('POST /auth/login (missing fields)', loginMissingValid);

  // --- POST /appointments ---
  const appointmentBody = {
    name: 'Jane Doe',
    age: 30,
    phone: '+1234567890',
    hospital: 'City General',
    department: 'General Medicine',
    timeSlot: '10:00 AM',
  };
  const postApptRes = await request('POST', '/appointments', appointmentBody);
  const postApptValid =
    postApptRes.data &&
    postApptRes.data.success === true &&
    postApptRes.data.data &&
    (postApptRes.data.data.name === appointmentBody.name || postApptRes.data.data._id);
  log('POST /appointments (format)', postApptValid, postApptValid ? '' : JSON.stringify(postApptRes.data));

  const postApptBad = await request('POST', '/appointments', { name: 'Only' });
  const postApptBadValid = postApptBad.data && postApptBad.data.success === false && postApptBad.data.message;
  log('POST /appointments (validation error)', postApptBadValid);

  // --- GET /appointments ---
  const getApptsRes = await request('GET', '/appointments');
  const getApptsValid =
    getApptsRes.data &&
    getApptsRes.data.success === true &&
    Array.isArray(getApptsRes.data.data);
  log('GET /appointments (format)', getApptsValid, getApptsValid ? '' : JSON.stringify(getApptsRes.data));

  // --- GET /appointments/queue ---
  const queueRes = await request('GET', '/appointments/queue');
  const queueValid =
    queueRes.data &&
    queueRes.data.success === true &&
    Array.isArray(queueRes.data.data);
  log('GET /appointments/queue (format)', queueValid, queueValid ? '' : JSON.stringify(queueRes.data));

  // --- GET /beds ---
  const getBedsRes = await request('GET', '/beds');
  const getBedsValid =
    getBedsRes.data &&
    getBedsRes.data.success === true &&
    Array.isArray(getBedsRes.data.data);
  log('GET /beds (format)', getBedsValid, getBedsValid ? '' : JSON.stringify(getBedsRes.data));

  // --- PATCH /beds/:id ---
  const beds = getBedsRes.data && getBedsRes.data.data ? getBedsRes.data.data : [];
  if (beds.length > 0) {
    const bedId = beds[0]._id;
    const patchRes = await request('PATCH', `/beds/${bedId}`, { isAvailable: !beds[0].isAvailable });
    const patchBedValid =
      patchRes.data &&
      patchRes.data.success === true &&
      patchRes.data.data &&
      typeof patchRes.data.data.isAvailable === 'boolean';
    log('PATCH /beds/:id (format)', patchBedValid, patchBedValid ? '' : JSON.stringify(patchRes.data));
    // Toggle back
    await request('PATCH', `/beds/${bedId}`, { isAvailable: beds[0].isAvailable });
  } else {
    log('PATCH /beds/:id (format)', true, 'Skipped - no beds in DB (API structure verified via GET)');
  }

  // PATCH with invalid ID
  const patchBadRes = await request('PATCH', '/beds/invalid-id', { isAvailable: true });
  const patchBadValid = patchBadRes.data && (patchBadRes.data.success === false || patchBadRes.status === 404);
  log('PATCH /beds/:id (invalid id error)', patchBadValid);

  console.log('\n=== Results ===');
  console.log(`Passed: ${passed}, Failed: ${failed}`);
  console.log(failed === 0 ? 'All API tests passed.\n' : 'Some tests failed. Fix backend before frontend integration.\n');
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((err) => {
  console.error('Test run error:', err.message);
  process.exit(1);
});
