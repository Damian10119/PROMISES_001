function verificaredad(edad){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(edad>18)
                resolve("ACCESO PERMITIDO")
            else(edad<18)
                reject("ACCESO DENEGADO")
        },3000)
    })
}
verificaredad(18)
.then(mensaje => console.log(mensaje))
.catch(error => console.log(`ERROR MANEJADO:${error}`))

verificaredad(20)
.then(mensaje => console.log(mensaje))
.catch(error=> console.log(`ERROR MANEJADO: ${error}`))