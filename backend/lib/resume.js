const fs = require('fs');
const path = require('path');

const resumePath = path.join(__dirname, '..', 'data', 'resume.json');

function getResumeData() {
  const raw = fs.readFileSync(resumePath, 'utf8');
  return JSON.parse(raw);
}

module.exports = {
  getResumeData
};
