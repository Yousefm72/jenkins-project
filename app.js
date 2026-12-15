const http = require('http');

function message() {
    return 'Hello from Jenkins!';
}

if (require.main === module) {
    const server = http.createServer((req, res) => {
        res.end(message());
    });

    server.listen(3000, '0.0.0.0');
}

module.exports = message;
