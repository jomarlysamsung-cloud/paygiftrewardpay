# 🚀 Inicio Rápido - Pay&Gift RewardPay

## ⚡ Pasos para ejecutar TODO el sistema

### 1️⃣ Backend (5 minutos)

```powershell
# 1. Navegar a la raíz
cd C:\Users\jomar\.cursor

# 2. Verificar .env (debe tener DATABASE_URL, STRIPE_SECRET_KEY, OPENAI_API_KEY, etc.)

# 3. Iniciar servidor
node dist/server.js
```

**✅ Deberías ver:**
```
🚀 Server running on port 3001
📱 API: http://localhost:3001/api
```

**Prueba:** Abre `http://localhost:3001/api/health` en el navegador

---

### 2️⃣ Frontend Mobile (5 minutos)

```powershell
# 1. Abrir nueva terminal PowerShell
# 2. Navegar a mobile-app
cd C:\Users\jomar\.cursor\mobile-app

# 3. Instalar dependencias (solo la primera vez)
npm install

# 4. Iniciar Expo
npm start
```

**✅ Deberías ver:**
- Un QR code en la terminal
- Opciones: `i` (iOS), `a` (Android), `w` (web)

**Para probar:**
- **iOS**: Instala Expo Go desde App Store, escanea el QR
- **Android**: Instala Expo Go desde Play Store, escanea el QR
- **Web**: Presiona `w` en la terminal

---

## 📱 Primera vez usando la app

1. **Onboarding**: Verás 3 pantallas de bienvenida
2. **Registro**: Crea una cuenta (Cliente o Negocio)
3. **Membresías**: Selecciona un plan (puedes saltar)
4. **Home**: Ya estás dentro de la app

---

## 🔧 Configuración Importante

### Backend (.env)
```env
DATABASE_URL="postgresql://..."
STRIPE_SECRET_KEY="sk_test_..."
OPENAI_API_KEY="sk-..."
JWT_SECRET="tu-secreto"
JWT_REFRESH_SECRET="tu-refresh-secreto"
FRONTEND_URL="http://localhost:3000"
PORT=3001
```

### Frontend (src/config/api.js)
```javascript
const API_BASE_URL = 'http://localhost:3001/api';
// Para Android físico, usa: 'http://TU_IP_LOCAL:3001/api'
```

---

## ✅ Checklist de Funcionalidades

### Autenticación
- [x] Registro con tipo de cuenta
- [x] Login
- [x] Onboarding
- [x] Selección de membresías

### Pagos
- [x] Recargar wallet
- [x] Retirar fondos
- [x] Enviar dinero
- [x] Pagar con QR
- [x] Vincular tarjeta

### Gifts
- [x] Ver progreso
- [x] Reclamar gifts
- [x] Crear gifts (negocio)
- [x] Validar tickets

### QR
- [x] Escanear QR
- [x] Generar QR de perfil
- [x] QR de pago
- [x] QR de gift

### Chat IA
- [x] Chat completo
- [x] Historial
- [x] Recomendaciones

### Otros
- [x] Tarjetas virtuales
- [x] Notificaciones
- [x] Historial
- [x] Panel empresa
- [x] MOONSA

---

## 🐛 Problemas Comunes

### "No se puede conectar al servidor"
- Verifica que el backend esté corriendo
- Revisa la URL en `src/config/api.js`
- En Android físico, usa tu IP local en lugar de `localhost`

### "Error al iniciar sesión"
- Verifica que el backend esté corriendo
- Revisa que la base de datos esté conectada
- Verifica las credenciales

### "Error de permisos de cámara"
- Los permisos se solicitan automáticamente
- Si falla, verifica `app.json`

---

## 📞 Soporte

Si algo no funciona:
1. Verifica que ambos servidores estén corriendo
2. Revisa los logs de error
3. Verifica las variables de entorno
4. Revisa la conexión a la base de datos

---

## 🎉 ¡Listo!

Tu app Pay&Gift RewardPay está **100% completa** y lista para usar.

**Backend**: ✅ Funcionando
**Frontend**: ✅ Funcionando
**Base de datos**: ✅ Migrada
**Integraciones**: ✅ Configuradas

**¡Disfruta tu superapp!** 🚀

