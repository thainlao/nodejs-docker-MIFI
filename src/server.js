const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Простой маршрут для проверки здоровья
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'github-actions-demo-api',
        version: process.env.npm_package_version || '1.0.0'
    });
});

// Маршрут для приветствия
app.get('/api/hello', (req, res) => {
    const name = req.query.name || 'World';
    res.json({
        message: `Hello, ${name}!`,
        language: 'Node.js',
        environment: process.env.NODE_ENV || 'development'
    });
});

// Маршрут для вычислений
app.get('/api/calculate', (req, res) => {
    const { a, b, operation } = req.query;
    
    if (!a || !b || !operation) {
        return res.status(400).json({
            error: 'Missing parameters',
            required: ['a', 'b', 'operation'],
            example: '/api/calculate?a=10&b=5&operation=add'
        });
    }

    const numA = parseFloat(a);
    const numB = parseFloat(b);
    
    if (isNaN(numA) || isNaN(numB)) {
        return res.status(400).json({ error: 'Invalid numbers' });
    }

    let result;
    switch(operation.toLowerCase()) {
        case 'add':
            result = numA + numB;
            break;
        case 'subtract':
            result = numA - numB;
            break;
        case 'multiply':
            result = numA * numB;
            break;
        case 'divide':
            if (numB === 0) {
                return res.status(400).json({ error: 'Division by zero' });
            }
            result = numA / numB;
            break;
        default:
            return res.status(400).json({ error: 'Invalid operation' });
    }

    res.json({
        operation: operation,
        a: numA,
        b: numB,
        result: result,
        timestamp: new Date().toISOString()
    });
});

// Запуск сервера
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
    });
}

module.exports = app; // Для тестирования