"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
// Routes
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const business_routes_1 = __importDefault(require("./routes/business.routes"));
const payment_routes_1 = __importDefault(require("./routes/payment.routes"));
const gift_routes_1 = __importDefault(require("./routes/gift.routes"));
const qr_routes_1 = __importDefault(require("./routes/qr.routes"));
const chat_routes_1 = __importDefault(require("./routes/chat.routes"));
const notification_routes_1 = __importDefault(require("./routes/notification.routes"));
const virtualCard_routes_1 = __importDefault(require("./routes/virtualCard.routes"));
const webhooks_routes_1 = __importDefault(require("./routes/webhooks.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const httpServer = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(httpServer, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});
exports.io = io;
// Middleware
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true
}));
// IMPORTANTE: Webhooks deben estar ANTES de express.json()
// porque Stripe necesita el body raw para verificar la firma
app.use('/api/webhooks', webhooks_routes_1.default);
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Socket.IO for real-time chat
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    socket.on('join-room', (userId) => {
        socket.join(`user-${userId}`);
    });
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});
// Make io available to routes
app.set('io', io);
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/user', user_routes_1.default);
app.use('/api/business', business_routes_1.default);
app.use('/api/payment', payment_routes_1.default);
app.use('/api/gift', gift_routes_1.default);
app.use('/api/qr', qr_routes_1.default);
app.use('/api/chat', chat_routes_1.default);
app.use('/api/notification', notification_routes_1.default);
app.use('/api/virtual-card', virtualCard_routes_1.default);
// Webhooks ya están registrados arriba antes de express.json()
// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Pay&Gift API is running' });
});
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 API: http://localhost:${PORT}/api`);
});
//# sourceMappingURL=server.js.map