const db = require('../config/database')

const getS5Red = async (req, res) => {
    const response = await db.query("SELECT codigo,diametro FROM s5_red_peru WHERE ubigeo='010201'")
    res.status(200).json(response.rows)
}

const getS5Red_filter = async (req, res) => {
    // console.log(req.body)
    var queryString = "SELECT row_number()over(order by codigo) nro, codigo,diametro,material,longitud,estado,antiguedad FROM s5_red_peru WHERE ubigeo='010201' "
    if (req.body.items.forEach(item => {
        queryString += " AND " + item.field + " = '" + item.valor + "' "
    }));

    const response = await db.query(queryString)
    // console.log(response.rows)
    res.status(200).json({
        header: [
            { name: 'nro', label: 'NRO' },
            { name: 'codigo', label: 'CODIGO' },
            { name: 'diametro', label: 'DIAMETRO' },
            { name: 'material', label: 'MATERIAL' },
            { name: 'longitud', label: 'LONGITUD' },
            { name: 'estado', label: 'ESTADO' },
            { name: 'antiguedad', label: 'ANTIGUEDAD' },
        ],
        data: response.rows
    })
}

const getS7Red = async (req, res) => {
    const response = await db.query("SELECT codigo,diametro FROM s7_red_peru WHERE ubigeo='010201'")
    res.status(200).json(response.rows)
}

const getS7Red_filter = async (req, res) => {
    // console.log(req.body)
    var queryString = "SELECT row_number()over(order by codigo) nro, codigo,diametro,material,longitud,estado,antiguedad FROM s7_red_peru WHERE ubigeo='010201' "
    if (req.body.items.forEach(item => {
        queryString += " AND " + item.field + " = '" + item.valor + "' "
    }));

    const response = await db.query(queryString)
    // console.log(response.rows)
    res.status(200).json({
        header: [
            { name: 'nro', label: 'NRO' },
            { name: 'codigo', label: 'CODIGO' },
            { name: 'diametro', label: 'DIAMETRO' },
            { name: 'material', label: 'MATERIAL' },
            { name: 'longitud', label: 'LONGITUD' },
            { name: 'estado', label: 'ESTADO' },
            { name: 'antiguedad', label: 'ANTIGUEDAD' },
        ],
        data: response.rows
    })
}

const getCombo = async (req, res) => {
    // let response
    // switch (req.body.option) {
    //     case 1:
    //         response = await db.query("SELECT i_tipotrabajo_id codigo, v_descripcion descripcion FROM tipo_trabajo WHERE b_activo = true ORDER BY v_descripcion")
    //         break;

    //     default:
    //         break;
    // }
    // res.status(200).json(response.rows)
    res.status(200).json(
        [
            { codigo: 4, descripcion: "INSPECCIÓN" },
            { codigo: 5, descripcion: "SUPERVISIÓN" }
        ]
    )
}

module.exports = {
    getS5Red,
    getS5Red_filter,
    getS7Red,
    getS7Red_filter,
    getCombo
}