// backend/__tests__/health.test.js
const request = require('supertest');
const app = require('../server');

describe('GET /api/health', () => {
  it('200 статус болон "ok" утга буцаана', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('POST /api/auth/register - validation', () => {
  it('email/password байхгүй бол 400 буцаана', async () => {
    const res = await request(app).post('/api/auth/register').send({});
    expect(res.statusCode).toBe(400);
  });

  it('буруу email форматад 400 буцаана', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'invalid-email', password: '123456' });
    expect(res.statusCode).toBe(400);
  });
});
