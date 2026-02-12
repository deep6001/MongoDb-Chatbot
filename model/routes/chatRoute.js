import express from 'express'
import {SendQuestion} from '../controller/chatContoller.js'


const router = express.Router()

router.post('/question',SendQuestion)

export default router 