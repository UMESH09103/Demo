const http = require('http');

const testApi = () => {
  const req = http.request(
    {
      hostname: 'localhost',
      port: 5000,
      path: '/api/health',
      method: 'GET',
    },
    (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        console.log('✅ Health Check Response:', data);
      });
    }
  );

  req.on('error', (e) => {
    console.error(`❌ Health Check Error: ${e.message}`);
  });

  req.end();
};

testApi();
