const express =require('express');
const router = express.Router();
const empleadoCtrl =require('../controllers/empleado.controller');
router.get('/', empleadoCtrl.getEmpleados); //para obtener todos los getEmpleados
router.get('/:id', empleadoCtrl.getEmpleado);//para obtener un emplado  por su id
router.post('/', empleadoCtrl.createEmpleado); // para crear un empleado 
router.put('/:id', empleadoCtrl.updateEmpleado); // para actualizar empleado
router.delete('/:id', empleadoCtrl.eliminarEmpleado);// para eliminar un empleado 
module.exports= router;// exportar la router
