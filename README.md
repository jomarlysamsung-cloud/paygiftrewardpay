# Pay&Gift - RewardPay Mobile App

Aplicación móvil completa de Pay&Gift RewardPay, una superapp fintech con pagos QR, recompensas gamificadas, IA integrada y perfiles públicos.

## 🚀 Características

- ✅ Autenticación completa (Login, Registro, tipo de cuenta)
- ✅ Sistema de membresías (Gratis, Básico, Estándar, Premium)
- ✅ Pagos QR y transferencias
- ✅ Sistema de puntos y gifts (barras de regalo)
- ✅ Chat IA funcional
- ✅ Escaneo de QR completo
- ✅ Tarjetas virtuales personalizables
- ✅ Wallet (recargar, retirar, historial)
- ✅ Notificaciones
- ✅ Panel de empresa/negocio
- ✅ Pestaña MOONSA con ecosistema de apps
- ✅ Navegación completa con tabs y stacks

## 📋 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- Expo CLI instalado globalmente: `npm install -g expo-cli`
- Backend de Pay&Gift corriendo en `http://localhost:3001`

## 🛠️ Instalación

1. **Navega a la carpeta de la app:**
```bash
cd mobile-app
```

2. **Instala las dependencias:**
```bash
npm install
```

3. **Configura la URL de la API:**
Edita `src/config/api.js` y cambia la URL si es necesario:
```javascript
const API_BASE_URL = 'http://localhost:3001/api'; // o tu URL de producción
```

4. **Inicia el servidor de desarrollo:**
```bash
npm start
```

5. **Ejecuta en tu dispositivo:**
- **iOS**: Presiona `i` en la terminal o escanea el QR con la cámara de iPhone
- **Android**: Presiona `a` en la terminal o escanea el QR con Expo Go
- **Web**: Presiona `w` en la terminal

## 📱 Estructura del Proyecto

```
mobile-app/
├── src/
│   ├── config/          # Configuración (API URLs, etc.)
│   ├── context/         # Context API (AuthContext)
│   ├── navigation/      # Navegación (Stack, Tabs)
│   ├── screens/         # Todas las pantallas
│   │   ├── auth/        # Autenticación
│   │   └── main/        # Pantallas principales
│   └── services/        # Servicios API
├── App.js               # Componente raíz
├── app.json             # Configuración Expo
└── package.json         # Dependencias
```

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz de `mobile-app/`:

```env
EXPO_PUBLIC_API_URL=http://localhost:3001/api
```

### Backend

Asegúrate de que el backend esté corriendo en `http://localhost:3001` o actualiza la URL en `src/config/api.js`.

## 📦 Dependencias Principales

- **expo**: Framework React Native
- **@react-navigation**: Navegación
- **expo-camera**: Cámara para escanear QR
- **react-native-qrcode-svg**: Generar códigos QR
- **axios**: Cliente HTTP
- **@react-native-async-storage**: Almacenamiento local
- **expo-linear-gradient**: Gradientes
- **@expo/vector-icons**: Iconos

## 🎨 Pantallas Implementadas

### Autenticación
- ✅ WelcomeScreen (Onboarding)
- ✅ LoginScreen
- ✅ RegisterScreen (con tipo de cuenta)
- ✅ MembershipScreen

### Principales
- ✅ HomeScreen (Saldo, puntos, gifts, transacciones)
- ✅ FindScreen (Buscador de negocios)
- ✅ ProfileScreen (QR, menú, opciones)
- ✅ ScanQRScreen (Escanear QR)
- ✅ ChatIAScreen
- ✅ WalletScreen (Recargar, retirar)
- ✅ TicketsScreen
- ✅ GiftsScreen
- ✅ VirtualCardsScreen
- ✅ TransactionsScreen
- ✅ NotificationsScreen
- ✅ PlansScreen
- ✅ BusinessDashboardScreen
- ✅ MoonsaScreen

## 🔐 Autenticación

La app usa JWT tokens almacenados en AsyncStorage. El contexto `AuthContext` maneja:
- Login/Registro
- Almacenamiento de tokens
- Estado de autenticación
- Actualización de perfil

## 📡 API Integration

Todos los servicios API están en `src/services/api.js`:
- `authService`: Login, registro
- `userService`: Perfil, puntos, transacciones
- `paymentService`: Pagos, recargas, retiros
- `giftService`: Gifts, progreso, reclamar
- `qrService`: Escanear QR
- `chatService`: Chat IA
- `virtualCardService`: Tarjetas virtuales
- `businessService`: Negocios
- `notificationService`: Notificaciones

## 🎯 Próximos Pasos

1. **Configurar Stripe**: Integrar Stripe React Native para pagos reales
2. **Push Notifications**: Configurar Expo Notifications
3. **Imágenes**: Agregar assets (iconos, splash screen)
4. **Testing**: Agregar tests unitarios
5. **Producción**: Configurar builds para App Store y Google Play

## 🐛 Troubleshooting

### Error de conexión a la API
- Verifica que el backend esté corriendo
- Revisa la URL en `src/config/api.js`
- Asegúrate de que no haya firewall bloqueando

### Error de permisos de cámara
- En iOS: Configura permisos en `app.json`
- En Android: Los permisos están en `app.json`

### Error de módulos no encontrados
```bash
npm install
npx expo install --fix
```

## 📄 Licencia

Propietario - Pay&Gift RewardPay

