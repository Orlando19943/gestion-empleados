#!/bin/sh

echo "Esperando a MySQL..."

until nc -z mysqldb 3306
do
  sleep 1
done

echo "MySQL listo"

echo "Ejecutando migraciones..."
npm run migrate

echo "Ejecutando seeders..."
npm run seed

echo "Iniciando aplicación..."
npm run dev