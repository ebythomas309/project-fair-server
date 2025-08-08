const express = require('express')
const userController = require('../controllers/userController')
const projectController = require('../controllers/projectController')
const jwtMiddleware = require('../middlewares/jwtMiddleware')
const multerMiddleware = require('../middlewares/multerMiddleware')
const router = new express.Router()
const {addProjectController} = require('../controllers/projectController')

//register- post
router.post('/register',userController.registerController)
//login- post
router.post('/login',userController.loginController)
//add-project-post
router.post('/add-project',jwtMiddleware,multerMiddleware.single('projectImage'),projectController.addProjectController)

//home-projects - get
router.get('/home-projects',projectController.getHomeProjectsController)
//user-projects-get
router.get('/user-projects',jwtMiddleware,projectController.getUserProjectsController)
//all-projects-get
router.get('/all-projects',jwtMiddleware,projectController.getAllProjectsController)
//edit-projects-put
router.put('/projects/:id/edit',jwtMiddleware,multerMiddleware.single("projectImage"),projectController.editProjectController)
//remove-projects-delete
router.delete('/projects/:id/remove',jwtMiddleware,projectController.removeProjectController)
//edit user - put
router.put('/user/edit', jwtMiddleware, multerMiddleware.single("profilepic"), userController.editUserController)



module.exports = router