const { handleOptions, sendJson } = require('../lib/cors');

function readBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === 'object') {
      resolve(req.body);
      return;
    }

    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) {
    return;
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  try {
    const data = await readBody(req);
    console.log('Contact submission received:', data);
    return sendJson(res, 200, {
      status: 'success',
      message: 'Thank you for reaching out!'
    });
  } catch (err) {
    console.error('Error parsing contact submission:', err);
    return sendJson(res, 400, {
      status: 'error',
      message: 'Invalid JSON'
    });
  }
};
