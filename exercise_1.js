// PRIMERA PROMESA

function esperardossegundos(){
    return new Promise((resolve,reject) => {
        setTimeout(()=>{
            resolve("Este memsaje es de mi primera promesa resuelta")
        },2000)
        }
    )
}

esperardossegundos()
.then(mensajito =>{
    console.log(mensajito)
})