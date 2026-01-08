// Script de prueba para verificar la configuración del servidor
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

console.log('🔍 Verificando configuración...\n');

// Verificar variables de entorno
console.log('Variables de entorno:');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Configurada' : '❌ Faltante');
console.log('STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY ? '✅ Configurada' : '❌ Faltante');
console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '✅ Configurada' : '❌ Faltante');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Configurada' : '❌ Faltante');
console.log('PORT:', process.env.PORT || 3001);
console.log('\n');

// Verificar conexión a la base de datos
async function testDatabase() {
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log('✅ Conexión a la base de datos exitosa');
    await prisma.$disconnect();
  } catch (error) {
    console.error('❌ Error de conexión a la base de datos:', error.message);
  }
}

testDatabase().then(() => {
  console.log('\n✅ Verificación completada. Si todo está bien, puedes iniciar el servidor con: node dist/server.js');
  process.exit(0);
});

