require('@testing-library/jest-dom')

// Polyfill for TextEncoder/TextDecoder (needed by React Router)
const { TextEncoder, TextDecoder } = require('util')
global.TextEncoder = TextEncoder
global.TextDecoder = TextDecoder

