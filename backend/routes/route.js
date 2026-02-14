import {Router} from 'express'
import { userRoutes } from './userRoutes.js'
import { orderRoutes } from './orderRoutes.js'
import { productRoutes } from './productRoutes.js'

export const route = Router()

route.use('/users',userRoutes)
route.use('/orders',orderRoutes)
route.use('/products',productRoutes)