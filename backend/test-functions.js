const { EventEmitter } = require('events');
const contactHandler = require('./api/contact');
const resumeHandler = require('./api/resume');

function createResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: '',
    setHeader(name, value) {
      this.headers[name] = value;
    },
    end(value = '') {
      this.body = value;
      this.finished = true;
    }
  };
}

function createRequest(method, body) {
  const req = new EventEmitter();
  req.method = method;

  process.nextTick(() => {
    if (body) {
      req.emit('data', Buffer.from(body));
    }
    req.emit('end');
  });

  return req;
}

async function run() {
  const resumeRes = createResponse();
  resumeHandler(createRequest('GET'), resumeRes);
  const resume = JSON.parse(resumeRes.body);

  if (resumeRes.statusCode !== 200 || resume.name !== 'Rehan Akram') {
    throw new Error('Resume function failed');
  }

  const contactRes = createResponse();
  await contactHandler(
    createRequest('POST', JSON.stringify({ name: 'Test', email: 'test@example.com', message: 'Hello' })),
    contactRes
  );
  const contact = JSON.parse(contactRes.body);

  if (contactRes.statusCode !== 200 || contact.status !== 'success') {
    throw new Error('Contact function failed');
  }

  console.log('Backend functions passed');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
