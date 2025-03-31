import {postRequest,getRequest,deleteRequest} from "@/services/axios.service"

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
async function postProduct(id) {
    let answer = await postProductFromAPI(id)
    return answer
}
async function deleteProductById(id) {
    let answer = await deleteProductFromAPI(id)
    return answer
}
async function getProductByProviderId(id){
    let answer = await getProductByProviderIdFromAPI(id)
    console.log("ans "+answer.data)
    return answer
}
async function deleteProductFromAPI(id){
    console.log('/products/'+id)
    return deleteRequest('/products/'+id, 'DELETEPRODUCTBYID')
}
async function getProductByProviderIdFromAPI(id){
    console.log('/products/provider/'+id)
    return getRequest('/products/provider/'+id,'GETPRODUCTBYPROVIDERID')
}

export {
    postProduct,
    getProductByTypeService,
    deleteProductById,
    getProductByProviderId
}