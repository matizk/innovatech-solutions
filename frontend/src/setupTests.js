import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// React Router los necesita y jsdom no los incluye.
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
