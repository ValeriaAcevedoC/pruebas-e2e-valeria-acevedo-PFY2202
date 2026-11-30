
require("@testing-library/jest-dom");

const { TextEncoder, TextDecoder } = require("node:util");

const {
  ReadableStream,
  WritableStream,
  TransformStream,
} = require("node:stream/web");

const { BroadcastChannel } = require("node:worker_threads");
const { Blob, File } = require("node:buffer");

Object.assign(globalThis, {
  TextEncoder,
  TextDecoder,
  ReadableStream,
  WritableStream,
  TransformStream,
  BroadcastChannel,
  Blob,
  File,
});

const {
  fetch,
  Headers,
  Request,
  Response,
  FormData,
} = require("undici");

Object.assign(globalThis, {
  fetch,
  Headers,
  Request,
  Response,
  FormData,
});

const { server } = require("./src/mocks/server.js");

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));

afterEach(() => server.resetHandlers());

afterAll(() => server.close());
