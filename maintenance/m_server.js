const http = require('http');
const fs = require('fs');

function main() {
    const server = http.createServer((req, res) => {
        if (req.url === '/pbn' && req.method === 'GET') {
            console.log('serving maintenance page...');
            res.writeHead(200, {'Content-Type': 'text/html'});
            fs.createReadStream('./maintenance.html').pipe(res);
        }
    });

    server.listen(3000, '0.0.0.0');
}

main();
