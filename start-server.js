// Script para iniciar el servidor y mostrar errores
console.log('🚀 Iniciando servidor Pay&Gift...\n');

try {
  require('dotenv').config();
  console.log('✅ Variables de entorno cargadas');
  
  // Verificar dependencias críticas
  try {
    require('express');
    require('@prisma/client');
    require('stripe');
    console.log('✅ Dependencias verificadas');
  } catch (err) {
    console.error('❌ Error con dependencias:', err.message);
    process.exit(1);
  }
  
  // Iniciar servidor
  console.log('📡 Iniciando servidor...\n');
  require('./dist/server.js');
  
} catch (error) {
  console.error('❌ Error al iniciar servidor:', error);
  console.error(error.stack);
  process.exit(1);
}

