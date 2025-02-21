import {postRequest} from "@/services/axios.service"

async function postProductFromAPI(name, description, price, stock, type,provider_id){
    let data = {
        name:name,
        description:description,
        price:price,
        stock:stock,
        type:type,
        provider_id:provider_id
    }


    return postRequest('/products',data,'POSTPRODUCT')
}
export {
    postProductFromAPI,
}