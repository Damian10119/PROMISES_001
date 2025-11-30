function obtenerdatos(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        resolve(
            {
                mensaje:"datos obtenidos",
                timestamp: Date.now()
            }
        )
    }, 3000)
    })
}

function obtenerdatosconerror(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        reject(
            {
                mensaje:"ERROR DENSO",
                timestamp: Date.now()
            }
        )
    }, 5000)
    })
}


async function procesardatos(){
    const datos = await obtenerdatos()
    console.log(`Datos: mensaje = ${datos.mensaje}`)

    try {
        const datoserroneos= await obtenerdatosconerror()
        console.log(`Datos: mensaje = ${datoserroneos.mensaje}`)
    } catch (error){
        console.log(error)
    }

    console.log("YA SE TERMINO")
}

procesardatos()