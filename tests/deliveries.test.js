const request = require('supertest');
const app = require('../app');
const db = require('../config/db');
const jwt = require('jsonwebtoken');

const validClerkToken = jwt.sign(
  { id: 99, role: 'clerk', farmer_no: null },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

afterAll(async () => {
  await db.query("DELETE FROM deliveries WHERE delivery_id = 'D999'");
  await db.end();
});

describe('POST /api/deliveries', () => {
  test('1. Saves a valid delivery and returns 201', async () => {
    const res = await request(app)
      .post('/api/deliveries')
      .set('Authorization', `Bearer ${validClerkToken}`)
      .send({
        delivery_id: 'D999',
        delivery_date: '2026-10-10',
        farmer_no: 'F012',
        centre_id: 1,
        litres: 15
      });
    expect(res.statusCode).toBe(201);
  });

  test('2. Rejects missing litres value with 400', async () => {
    const res = await request(app)
      .post('/api/deliveries')
      .set('Authorization', `Bearer ${validClerkToken}`)
      .send({
        delivery_id: 'D998',
        delivery_date: '2026-10-10',
        farmer_no: 'F012',
        centre_id: 1
      });
    expect(res.statusCode).toBe(400);
  });

  test('3. Rejects request without token with 401', async () => {
    const res = await request(app)
      .post('/api/deliveries')
      .send({
        delivery_id: 'D997',
        delivery_date: '2026-10-10',
        farmer_no: 'F012',
        centre_id: 1,
        litres: 15
      });
    expect(res.statusCode).toBe(401);
  });

  test('4. Rejects non-existent farmer with 404', async () => {
    const res = await request(app)
      .post('/api/deliveries')
      .set('Authorization', `Bearer ${validClerkToken}`)
      .send({
        delivery_id: 'D996',
        delivery_date: '2026-10-10',
        farmer_no: 'F999',
        centre_id: 1,
        litres: 15
      });
    expect([400, 404]).toContain(res.statusCode);
  });
});
