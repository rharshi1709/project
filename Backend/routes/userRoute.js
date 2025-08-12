import { register} from '../controllers/userController.js'

import { addProduct, deleteProduct, getallProducts } from '../controllers/product Controllers.js'
import express from 'express'
const router =express.Router()
router.post('/register/',register)
router.post("/addProduct",addProduct)
router.delete("/deleteProduct/:id",deleteProduct)
router.get('/getallProducts',getallProducts)
export default router;