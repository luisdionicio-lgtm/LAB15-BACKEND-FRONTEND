-- Base: marketplace_lab15. Ejecutar tras npm run dev o npm run seed.
-- Cada INSERT omite nombres existentes para permitir repetir la carga.
INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt)
SELECT 'Laptop Lenovo IdeaPad', 2499.90, 'Procesador Ryzen 5, 16 GB de RAM y SSD de 512 GB para estudiar, trabajar y crear.', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE nombre = 'Laptop Lenovo IdeaPad');

INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt)
SELECT 'Mouse inalámbrico Logitech', 89.90, 'Diseño ergonómico, sensor preciso y conexión inalámbrica para tu escritorio.', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE nombre = 'Mouse inalámbrico Logitech');

INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt)
SELECT 'Monitor Samsung 24 pulgadas', 649.90, 'Pantalla Full HD de 24 pulgadas con colores nítidos y diseño de bordes delgados.', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE nombre = 'Monitor Samsung 24 pulgadas');

INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt)
SELECT 'Audífonos Bluetooth', 149.90, 'Sonido claro, conexión inalámbrica y estuche de carga compacto.', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE nombre = 'Audífonos Bluetooth');

INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt)
SELECT 'Teclado mecánico', 259.90, 'Escritura precisa con interruptores mecánicos y distribución en español.', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE nombre = 'Teclado mecánico');

