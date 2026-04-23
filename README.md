# Aplicación WEB GIS para saneamiento

# EPS: Entidad Prestadora de Servicios de Saneamiento

## Overview
Visor Web para mostrar los componentes de saneamiento (buzones, redes) de una EPS, asi como otros componenetes georeferenciados (manzanas, inspecciones, supervisiones), estos ultimos son registros que se realizan en tiempo real todos los días como parte del trabajo operativo de una EPS

## Tech Stack
- Frontend: Angular
- Backend: Node.js, Express
- Database: PostgreSQL
- Maps: Leaflet

## Features
- Visualización del catastro (manzanas) de la ciudad de la EPS
- Visualización de redes de agua y alcantarillado
- Busqueda de información de las diferentes capas (redes APCH, redes AS)
- Registro de trabajo en tiempo real (inspecciones y supervisiones en campo)
- Adjunta fotos georeferenciadas
- Busqueda de coordenada manuales en el mapa
- Enlace con google maps
- Uso de API Rest para acceder a los datos

## Architecture
Client → API → Database

## Live Demo
https://

## Screenshots
### Mapa - Mza
![Mapa-Mza](./screenshots/01_Map-mza.png)

### Mapa - Red
![Mapa-Red](./screenshots/02_Map-red.png)

### Photos
![Photos](./screenshots/03_Photos.png)

### Registro
![Registro](./screenshots/04_Registro.png)

### Photos
![Coordenadas](./screenshots/05_Coordenadas.png)

### Busqueda
![Busqueda](./screenshots/06_Busqueda.png)

## How to Run
cd backend
npm install
npm run dev

cd frontend
npm install
npm run start
