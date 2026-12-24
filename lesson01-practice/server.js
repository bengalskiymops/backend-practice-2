const http = require('http');

const PORT = 3000;

// Вспомогательная функция для отправки JSON-ответов
function sendJson(res, status, data) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8'
    });
    res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
    // Вывод в консоль метода и пути каждого входящего запроса
    console.log(`[Запрос] Метод: ${req.method} | Путь: ${req.url}`);

    // Парсим URL для удобной проверки маршрутов
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;

    // 1. GET /
    if (req.method === 'GET' && pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Сервер работает');
        return;
    }

    // 2. GET /about
    if (req.method === 'GET' && pathname === '/about') {
        sendJson(res, 200, {
            name: "Егор",
            group: "БПИ-24-РП-2",
            course: "Backend ч. 1"
        });
        return;
    }

    // 3. GET /api/time
    if (req.method === 'GET' && pathname === '/api/time') {
        sendJson(res, 200, {
            time: new Date().toISOString()
        });
        return;
    }

    // 4. GET /api/books
    if (req.method === 'GET' && pathname === '/api/books') {
        const books = [
            { id: 1, title: "Война и мир", author: "Л. Толстой", year: 1869 },
            { id: 2, title: "Преступление и наказание", author: "Ф. Достоевский", year: 1866 },
            { id: 3, title: "Мастер и Маргарита", author: "М. Булгаков", year: 1967 },
            { id: 4, title: "1984", author: "Дж. Оруэлл", year: 1949 }
        ];
        sendJson(res, 200, books);
        return;
    }

    // 5. POST /api/echo (включая обработку некорректного JSON)
    if (req.method === 'POST' && pathname === '/api/echo') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            try {
                const parsedBody = JSON.parse(body);
                sendJson(res, 200, { received: parsedBody });
            } catch (error) {
                sendJson(res, 400, { error: "Некорректный JSON" });
            }
        });
        return;
    }

    // 6. Любой другой маршрут (404)
    sendJson(res, 404, { error: "Маршрут не найден" });
});

server.listen(PORT, () => {
    console.log(`Сервер успешно запущен: http://localhost:${PORT}`);
});