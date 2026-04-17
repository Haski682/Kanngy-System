#!/bin/bash
# KANNGY Content Engine v10.1 - Full Stack
echo ""
echo "============================================"
echo "  KANNGY Content Engine v10.1 - Full Stack"
echo "  Guamo, Tolima, Colombia"
echo "============================================"
echo ""

if [ ! -d "node_modules" ]; then
  echo "Instalando dependencias por primera vez..."
  npm install
  echo ""
fi

mkdir -p data

echo "Iniciando backend en http://localhost:3001"
node server/index.js &

echo "Iniciando frontend en http://localhost:3000"
npm run dev
