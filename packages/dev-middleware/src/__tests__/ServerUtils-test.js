// @flow strict-local
/* eslint-env jest */

const http = require('http');
const {
  serveStaticJson,
  serveStaticText,
  baseUrlForServer,
} = require('./ServerUtils');

describe('ServerUtils', () => {
test('serveStaticJson sets CORS header', (done: () => void) => {
const handler = serveStaticJson({foo: 'bar'});
const req = {method: 'GET'};
const res = {
writeHead: jest.fn(),
end: jest.fn(() => {
expect(res.writeHead).toHaveBeenCalledWith(
200,
expect.objectContaining({
'Content-Type': 'application/json',
'Access-Control-Allow-Origin': '*',
})
    );
        done();
      }),
    };
    handler(req, res);
  });

test('serveStaticText sets CORS header', (done: () => void) => {
const handler = serveStaticText('hello');
const req = {method: 'GET'};
const res = {
writeHead: jest.fn(),
end: jest.fn(() => {
expect(res.writeHead).toHaveBeenCalledWith(
    200,
expect.objectContaining({
            'Content-Type': 'text/plain',
            'Access-Control-Allow-Origin': '*',
          })
        );
        done();
      }),
    };
    handler(req, res);
  });

  test('baseUrlForServer returns correct URL', () => {
    const server = http.createServer();
    server.address = () => ({port: 12345});
    expect(baseUrlForServer(server, 'http')).toBe('http://localhost:12345');
    expect(baseUrlForServer(server, 'https')).toBe('https://localhost:12345');
  });
});
