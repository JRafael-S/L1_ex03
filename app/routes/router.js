const express = require("express");
const router = express.Router();

router.get("/", (req,res) =>{
    res.render("pages/index",{"resultado":null, "valores":{"salario":""}});
})

router.post("/resultado", (req,res)=> {
    let salario = parseFloat(req.body.salario);
    let aumento = 0;
    let porcentagem = 0;


if (salario <= 1400) {
    porcentagem = 15 / 100
    aumento = salario * porcentagem + salario;
} else if(salario >= 1400 && salario <= 4500){
    porcentagem = 10 / 100
    aumento = salario * porcentagem + salario;
} else if(salario >= 4500 && salario <= 10000){
    porcentagem = 7.5 / 100
    aumento = salario * 7.5 / 100 + salario;
} else if(salario >= 10000) {
    porcentagem = 5 / 100
    aumento = salario * porcentagem + salario;
}

aumentou = salario * porcentagem

res.render("pages/index", {
    "resultado":{
        "salario":salario,
        "aumento":aumento,
        "porcentagem":porcentagem * 100,
        "aumentou": aumentou,
    },
    "valores":{"salario":salario}
    

})

})


module.exports = router;