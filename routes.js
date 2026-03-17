const express = require("express")
const router = express.Router()

router.get("/", (req, res) => {
    res.render('index', { title: "Página Inicial" })
})

router.get("/sobre/:id", (req, res) => {
    const id = req.params.id
    res.render("sobre", { title: "Sobre", id })
})

// Novas páginas
router.get("/pagina1", (req, res) => {
    res.render("pagina1", { title: "Página 1" })
})

router.get("/pagina2", (req, res) => {
    res.render("pagina2", { title: "Página 2" })
})

module.exports = router