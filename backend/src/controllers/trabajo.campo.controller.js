const db = require('../config/database')

const fs = require('fs');
const moment = require('moment');
const { v4: uuidv4 } = require('uuid');

const trabajoCampoRegistro = async (req, res) => {
    try {
        let i = 1
        const preFileName = moment().format('YYYYMMDD-HHmmss-')
        const directorio = uuidv4();
        fs.mkdirSync('./public/uploads/' + directorio)
        req.files.forEach(file => {
            const fileName = preFileName + ('000' + i).toString().substr(-3)
            fs.renameSync(file.path, file.destination + "/" + directorio + '/' + fileName + '.' + file.mimetype.split('/')[1])
            i++
        })

        const args = req.body
        const stringQuery = "INSERT INTO trabajo_campo(i_tipotrabajo_id, v_latitud, v_longitud, v_descripcion, d_fecha, hora, ruta) \
        values(" + args.tipoTrabajoID + ",'" + args.latitud + "','" + args.longitud + "','" + args.descripcion + "','" + args.fecha + "','" + args.hora + "','" + directorio + "')";

        const response = await db.query(stringQuery);
        res.status(200).json({
            message: "Registro exitoso",
            data: null
        })
    } catch (e) {
        res.status(500).json({
            message: e.toString(),
            data: null
        })
    }
}

const trabajoCampoListado = async (req, res) => {
    const tipoTrabajoID = req.body.layerID //=== 4 ? 3 : 4
    const response = await db.query("SELECT to_char(d_fecha,'DD/MM/YYYY') fecha, hora, ruta, v_latitud, v_longitud FROM trabajo_campo WHERE i_tipotrabajo_id = " + tipoTrabajoID)
    let jsonFeatureColeccion = {
        type: "FeatureCollection",
        name: "trabajoCampo",
        crs: {
            type: "name",
            properties: {
                name: "urn:ogc:def:crs:OGC:1.3:CRS84"
            }
        },
        features: []
    }
    response.rows.forEach(row => {
        let feature = {
            type: "Feature",
            properties: {
                codigo: row.fecha + " " + row.hora,
                // fecha: row.d_fecha,
                // hora: row.hora,
                directorio: row.ruta,
                // desc: row.v_descripcion
            },
            geometry: {
                type: "Point",
                coordinates: [parseFloat(row.v_longitud), parseFloat(row.v_latitud)]
            }
        }
        jsonFeatureColeccion.features.push(feature)
    })
    res.status(200).json({
        message: "",
        data: jsonFeatureColeccion
    })
}

const trabajoCampoImagenes = async (req, res) => {
    fs.readdir('./public/uploads/' + req.body.directorio, function (err, archivos) {
        if (err) {
            onError(err);
            return;
        }
        res.status(200).json({
            message: "",
            data: archivos
        })
    });
}

module.exports = {
    trabajoCampoRegistro,
    trabajoCampoListado,
    trabajoCampoImagenes
}