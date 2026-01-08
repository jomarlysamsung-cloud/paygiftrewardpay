# 📱 Guía de Instalación - Pay&Gift RewardPay

## ✅ Lo que ya está creado

### Backend (Completo)
- ✅ Base de datos PostgreSQL con Prisma
- ✅ API REST completa en `dist/`
- ✅ Autenticación JWT
- ✅ Integración Stripe
- ✅ Integración OpenAI
- ✅ Generación de QR
- ✅ WebSockets para chat
- ✅ Todos los endpoints funcionando

### Frontend Mobile (Completo)
- ✅ Estructura React Native/Expo
- ✅ Navegación completa (Stack + Tabs)
- ✅ 20+ pantallas implementadas
- ✅ Servicios API conectados
- ✅ Context de autenticación
- ✅ Componentes reutilizables

## 🚀 Pasos para ejecutar

### 1. Backend

```bash
# En la raíz del proyecto (C:\Users\jomar\.cursor)
cd C:\Users\jomar\.cursor

# Verificar que el .env esté configurado
# DATABASE_URL, STRIPE_SECRET_KEY, OPENAI_API_KEY, etc.

# Iniciar el servidor
node dist/server.js
```

El servidor debería estar en `http://localhost:3001`

### 2. Frontend Mobile

```bash
# Navegar a la carpeta de la app
cd mobile-app

# Instalar dependencias
npm install

# Iniciar Expo
npm start
```

Luego:
- Escanea el QR con Expo Go (iOS/Android)
- O presiona `i` para iOS, `a` para Android, `w` para web

## 📋 Checklist de Configuración

### Backend (.env)
- [ ] `DATABASE_URL` configurada
- [ ] `STRIPE_SECRET_KEY` configurada
- [ ] `OPENAI_API_KEY` configurada
- [ ] `JWT_SECRET` y `JWT_REFRESH_SECRET` configurados
- [ ] `FRONTEND_URL` configurada

### Frontend (src/config/api.js)
- [ ] URL de la API actualizada si es necesario
- [ ] Para producción, cambiar a la URL real

## 🎯 Funcionalidades Implementadas

### ✅ Autenticación
- Registro con tipo de cuenta (Cliente/Negocio)
- Login con JWT
- Onboarding y selección de membresías

### ✅ Pagos
- Recargar wallet
- Retirar fondos
- Enviar dinero
- Pagar con QR
- Vincular tarjetas (Stripe)

### ✅ Gifts y Recompensas
- Ver progreso de gifts
- Reclamar gifts
- Crear gifts (modo negocio)
- Validar tickets QR

### ✅ QR
- Escanear QR completo
- Generar QR de perfil
- QR de pago, gift, tarjeta

### ✅ Chat IA
- Chat completo con OpenAI
- Historial de conversación
- Recomendaciones inteligentes

### ✅ Perfil y Configuración
- Ver perfil con QR
- Cambiar a cuenta empresa
- Ver planes y membresías
- Configuración

### ✅ Negocios
- Buscar negocios
- Seguir negocios
- Panel de empresa
- Estadísticas

### ✅ Otros
- Notificaciones
- Historial de transacciones
- Tarjetas virtuales
- Pestaña MOONSA

## 🐛 Solución de Problemas

### El servidor no inicia
1. Verifica que todas las dependencias estén instaladas
2. Revisa el archivo `.env`
3. Verifica la conexión a la base de datos

### La app no se conecta al backend
1. Verifica que el backend esté corriendo
2. Revisa `src/config/api.js`
3. En Android, usa `10.0.2.2` en lugar de `localhost`

### Error de permisos de cámara
- Los permisos están configurados en `app.json`
- En desarrollo, Expo los solicita automáticamente

## 📝 Notas Importantes

1. **Stripe**: Para pagos reales, necesitas configurar Stripe Connect y los webhooks
2. **OpenAI**: El chat IA requiere una API key válida de OpenAI
3. **Base de datos**: Asegúrate de que Prisma esté migrado (`npx prisma migrate dev`)
4. **Producción**: Cambia las URLs en `src/config/api.js` antes de publicar

## 🎉 ¡Todo listo!

Tu app Pay&Gift RewardPay está completa y lista para usar. Solo necesitas:
1. Configurar las variables de entorno
2. Iniciar el backend
3. Iniciar la app móvil
4. ¡Disfrutar!

