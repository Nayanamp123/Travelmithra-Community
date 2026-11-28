"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.corsOptions = void 0;
exports.corsMiddleware = corsMiddleware;
const cors_1 = __importDefault(require("cors"));
const defaultCorsOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:4000',
    'http://localhost:4002',
    'https://travelmithra-community-frontend-39psl1crb.vercel.app',
    'https://dev.travelmithra.com',
    'https://dev-api.travelmithra.com',
    'https://app.travelmithra.com',
];
const corsOrigins = [...defaultCorsOrigins, ...(process.env.CORS_ORIGINS || '')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean)];
exports.corsOptions = {
    origin(origin, callback) {
        // Allow requests without an Origin header
        // (Postman, server-to-server requests, etc.)
        if (!origin) {
            callback(null, true);
            return;
        }
        const isLocalDevelopmentOrigin = /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
        if (corsOrigins.includes(origin) || isLocalDevelopmentOrigin) {
            callback(null, true);
            return;
        }
        callback(new Error(`CORS: Origin not allowed: ${origin}`));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'x-admin-username',
        'x-admin-password',
        'x-agent-username',
        'x-team-lead-username',
        'x-team-lead-password',
        'Cache-Control',
        'Pragma',
    ],
    credentials: true,
};
function corsMiddleware(app) {
    app.use((0, cors_1.default)(exports.corsOptions));
    app.options('*', (0, cors_1.default)(exports.corsOptions));
}
