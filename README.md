# Aplicación WEB GIS para saneamiento

## Overview
Visor Web para mostrar los componentes de saneamiento (buzones, redes) de una EPS, asi como otros componenetes georeferenciados (manzanas, inspecciones, supervisiones), estos ultimos son registros que se realizan en tiempo real todos los días como parte del trabajo operativo de una EPS

## Tech Stack
- Frontend: Angular
- Backend: Node.js, Express
- Database: PostgreSQL
- Maps: Leaflet

## Features
- Interactive map visualization
- Geospatial data rendering
- REST API for data access
- Real-time updates (if applies)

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
