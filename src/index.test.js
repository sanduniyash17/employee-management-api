const request = require('supertest');
const app = require('./index');

describe('API Tests', () => {
  test('Health check should return OK', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('OK');
  });

  test('GET /employees should return employees', async () => {
    const response = await request(app).get('/employees');
    expect(response.status).toBe(200);
  });

  test('POST /employees should create employee', async () => {
    const response = await request(app)
      .post('/employees')
      .send({ name: 'John Doe' });
    expect(response.status).toBe(201);
  });
});
