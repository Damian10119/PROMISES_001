// LLAMADFO A UNA APPI CON PROMISES

const baseurl= "https://pokeapi.co/api/v2/pokemon/"

async function makecall(url){
    try{
        const response = await fetch(url)
        const status = response.status
        if(status!=200){
            throw Error(`Error, el status es ${status}`)
        }
        return response.json()
    } catch (error){
        console.log(error.message)

    }
}


async function vermipokemos(nombredelpokemon) {
    const respuesta = await makecall(baseurl + nombredelpokemon)
    console.log(respuesta)
    
}

vermipokemos("ditto")