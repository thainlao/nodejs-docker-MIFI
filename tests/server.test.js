const request = require('supertest');
const app = require('../src/server');

describe('REST API Tests', () => {
    // Тест проверки здоровья
    test('GET /api/health should return healthy status', async () => {
        const response = await request(app).get('/api/health');
        
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('status', 'healthy');
        expect(response.body).toHaveProperty('service', 'github-actions-demo-api');
    });

    // Тест приветствия
    test('GET /api/hello should return greeting message', async () => {
        const response = await request(app).get('/api/hello');
        
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('message');
        expect(response.body.message).toContain('Hello');
    });

    // Тест с параметром name
    test('GET /api/hello?name=John should return personalized greeting', async () => {
        const response = await request(app).get('/api/hello?name=John');
        
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Hello, John!');
    });

    // Тест вычислений - сложение
    test('GET /api/calculate should add numbers', async () => {
        const response = await request(app)
            .get('/api/calculate?a=10&b=5&operation=add');
        
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('result', 15);
        expect(response.body.operation).toBe('add');
    });

    // Тест вычислений - умножение
    test('GET /api/calculate should multiply numbers', async () => {
        const response = await request(app)
            .get('/api/calculate?a=4&b=3&operation=multiply');
        
        expect(response.statusCode).toBe(200);
        expect(response.body.result).toBe(12);
    });

    // Тест ошибки при делении на ноль
    test('GET /api/calculate should handle division by zero', async () => {
        const response = await request(app)
            .get('/api/calculate?a=10&b=0&operation=divide');
        
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('error', 'Division by zero');
    });

    // Тест ошибки при отсутствии параметров
    test('GET /api/calculate should return error for missing params', async () => {
        const response = await request(app).get('/api/calculate');
        
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('error');
    });
});