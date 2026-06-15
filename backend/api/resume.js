const { handleOptions, sendJson } = require('../lib/cors');
const { getResumeData } = require('../lib/resume');

module.exports = function handler(req, res) {
  if (handleOptions(req, res)) {
    return;
  }

  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  try {
    return sendJson(res, 200, getResumeData());
  } catch (err) {
    console.error('Failed to read resume data:', err);
    return sendJson(res, 500, { error: 'Failed to load resume data' });
  }
};
