/**
 * Patient API tests. Run with server running: node scripts/patientApiTests.js
 * Tests: POST/GET patients, POST appointments, GET appointments/:patientId, GET appointments/queue.
 * Logs request & response. Confirms MongoDB persistence via response shape.
 */

const BASE = 'http://localhost:5000/api';
let passed = 0;
let failed = 0;

function log(name, ok, detail = '') {
  const status = ok ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${name}${detail ? ' - ' + detail : ''}`);
  if (ok) passed++;
  else failed++;
}

async function request(method, path, body = null) {
  const url = path.startsWith('http') ? path : BASE + path;
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body && (method === 'POST' || method === 'PATCH')) opts.body = JSON.stringify(body);
  console.log(`>> ${method} ${path}${body ? ' ' + JSON.stringify(body) : ''}`);
  const res = await fetch(url, opts);
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (_) {
    console.log(`<< ${res.status} (invalid JSON)`);
    return { ok: res.ok, status: res.status, data: null };
  }
  console.log(`<< ${res.status} ${JSON.stringify(data)}`);
  return { ok: res.ok, status: res.status, data };
}

async function run() {
  console.log('\n=== Patient API tests ===\n');

  const patientPayload = {
    name: 'Jane Doe',
    age: 30,
    phone: '+1234567890',
    email: `jane.${Date.now()}@example.com`,
  };

  const postPatient = await request('POST', '/patients', patientPayload);
  const validPostPatient =
    postPatient.data &&
    postPatient.data.success === true &&
    postPatient.data.data &&
    postPatient.data.data._id &&
    postPatient.data.data.name === patientPayload.name;
  log('POST /patients', validPostPatient, validPostPatient ? '' : JSON.stringify(postPatient.data));

  const patientId = postPatient.data?.data?._id;
  if (!patientId) {
    log('GET /patients/:id', false, 'No patient id from POST');
  } else {
    const getPatient = await request('GET', `/patients/${patientId}`);
    const validGet =
      getPatient.data &&
      getPatient.data.success === true &&
      getPatient.data.data &&
      getPatient.data.data._id === patientId;
    log('GET /patients/:id', validGet, validGet ? '' : JSON.stringify(getPatient.data));
  }

  if (!patientId) {
    log('POST /appointments', false, 'Skipped - no patientId');
    log('GET /appointments/:patientId', false, 'Skipped - no patientId');
  } else {
    const appointmentPayload = {
      patientId,
      hospitalName: 'City General Hospital',
      department: 'General Medicine',
      timeSlot: '10:00 AM',
    };

    const postAppt = await request('POST', '/appointments', appointmentPayload);
    const validPostAppt =
      postAppt.data &&
      postAppt.data.success === true &&
      postAppt.data.data &&
      postAppt.data.data._id &&
      String(postAppt.data.data.patientId) === String(patientId) &&
      postAppt.data.data.hospitalName === appointmentPayload.hospitalName;
    log('POST /appointments', validPostAppt, validPostAppt ? '' : JSON.stringify(postAppt.data));

    const getHistory = await request('GET', `/appointments/${patientId}`);
    const validHistory =
      getHistory.data &&
      getHistory.data.success === true &&
      Array.isArray(getHistory.data.data) &&
      getHistory.data.data.length >= 1;
    log('GET /appointments/:patientId', validHistory, validHistory ? '' : JSON.stringify(getHistory.data));
  }

  const getQueue = await request('GET', '/appointments/queue');
  const validQueue =
    getQueue.data &&
    getQueue.data.success === true &&
    Array.isArray(getQueue.data.data);
  log('GET /appointments/queue', validQueue, validQueue ? '' : JSON.stringify(getQueue.data));

  const getPatient404 = await request('GET', '/patients/000000000000000000000000');
  const valid404 = getPatient404.data && getPatient404.data.success === false && getPatient404.data.message;
  log('GET /patients/:id (404)', valid404);

  const postPatientBad = await request('POST', '/patients', { name: 'Only' });
  const validValidation = postPatientBad.data && postPatientBad.data.success === false && postPatientBad.data.message;
  log('POST /patients (validation error)', validValidation);

  console.log('\n=== Results ===');
  console.log(`Passed: ${passed}, Failed: ${failed}`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch((err) => {
  console.error('Test run error:', err.message);
  process.exit(1);
});
