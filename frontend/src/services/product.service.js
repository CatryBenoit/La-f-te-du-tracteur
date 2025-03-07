import {postRequest,getRequest} from "@/services/axios.service"

async function postProductFromAPI(formData){

    return postRequest('/products',formData,'POSTPRODUCT')
}

async function getProductByTypeFromAPI(type) {
    console.log('/products/type/'+type)
    return getRequest('/products/type/'+type, 'GETPRODUCTBYTYPE')
}
async function getProductByTypeService(id) {

    let answer = await getProductByTypeFromAPI(id)
    console.log('ans :'+answer)
    return answer
}

export {
    postProductFromAPI,
    getProductByTypeService,
}