CREATE DATABASE BDGorrasNestor;

USE BDGorrasNestor;

CREATE TABLE Categoria(
	idCategoria INT PRIMARY KEY IDENTITY,
	nombre VARCHAR(50)
)

CREATE TABLE Producto(
	idProducto INT PRIMARY KEY IDENTITY,
	nombre VARCHAR(100),
	descripcion VARCHAR(300),
	precio DECIMAL(10,2),
	imagen VARCHAR(300),
	idCategoria INT FOREIGN KEY REFERENCES Categoria(idCategoria)
)

INSERT INTO Categoria(nombre) values
('Deportivas'),
('Casuales'),
('Snapback');

INSERT INTO Producto(nombre, descripcion, precio, imagen, idCategoria) values
('Gorra New Era Classic', 'Gorra deportiva ajustable color negro', 349.00, '/img/newera.png', 1),
('Gorra Nike Dri-Fit', 'Gorra deportiva con tecnologia Dri-Fit', 399.00, '/img/nike.png', 1),
('Gorra Casual Denim', 'Gorra casual de mezclilla', 250.00, '/img/denim.png', 2),
('Gorra Trucker', 'Gorra casual estilo trucker con malla', 220.00, '/img/trucker.png', 2),
('Gorra Snapback Urbana', 'Gorra plana estilo urbano', 300.00, '/img/urbana.png', 3),
('Gorra Snapback Bordada', 'Gorra plana con bordado premium', 380.00, '/img/bordada.png', 3),
('Gorra Baez Maestro Shifu Ab''z Rosa', 'Az X Bz Maestro Shifu Ajustable Lisa', 320.00, '/img/baezr.png', 2),
('Gorra Trucker Tipo Maestro Shifu Baez', 'Bz X Az Adriano', 280.00, '/img/bz.png', 3);

SELECT * FROM Categoria;
SELECT * FROM Producto;
