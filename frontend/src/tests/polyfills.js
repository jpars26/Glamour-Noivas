// O jsdom não expõe TextEncoder/TextDecoder, que o react-router 7 usa.
const { TextEncoder, TextDecoder } = require("node:util");

global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;
