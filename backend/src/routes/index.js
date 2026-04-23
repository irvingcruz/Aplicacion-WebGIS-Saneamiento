const { Router } = require('express')
const router = Router()

const { getS5Red, getS5Red_filter, getS7Red, getS7Red_filter, getCombo } = require('../controllers/index.controller')
// const { upload } = require('../controllers/file.controller')
const { trabajoCampoRegistro, trabajoCampoListado, trabajoCampoImagenes } = require('../controllers/trabajo.campo.controller')

const multer = require('multer')
const upload = multer({
    dest: 'public/uploads'
})
// const fs = require('fs');
// const moment = require('moment');
// const { v4: uuidv4 } = require('uuid');

router.post('/s5_red', getS5Red)
router.post('/s5_red_filter', getS5Red_filter)
router.post('/s7_red', getS7Red)
router.post('/s7_red_filter', getS7Red_filter)
router.post('/listarCombo', getCombo)
// router.post('/upload', upload.array('file[]'), (req, res) => {
//     console.log(req.body)
//     let i = 1
//     const preFileName = moment().format('YYYYMMDD-HHmmss-')
//     const directorio = uuidv4();
//     fs.mkdirSync('./public/uploads/' + directorio)
//     req.files.forEach(file => {
//         const fileName = preFileName + ('000' + i).toString().substr(-3)
//         fs.renameSync(file.path, file.destination + "/" + directorio + '/' + fileName + '.' + file.mimetype.split('/')[1])
//         i++
//     })

//     registroTrabajoCampo

//     res.send("Funciona con Varias Imagenes")
// })
router.post('/trabajoCampoRegistro', upload.array('file[]'), trabajoCampoRegistro )
router.post('/trabajoCampoListado', trabajoCampoListado)
router.post('/trabajoCampoImagenes', trabajoCampoImagenes)

module.exports = router