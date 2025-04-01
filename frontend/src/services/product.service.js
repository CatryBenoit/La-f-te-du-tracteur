import {postRequest,getRequest,deleteRequest,putRequest} from "@/services/axios.service"

async function postProductFromAPI(formData){

    return postRequest('/products',formData,'POSTPRODUCT')
}

async function getProductByTypeFromAPI(type) {
    console.log('/products/type/'+type)
    return getRequest('/products/type/'+type, 'GETPRODUCTBYTYPE')
}
async function deleteProductFromAPI(id){
    console.log('/products/'+id)
    return deleteRequest('/products/'+id, 'DELETEPRODUCTBYID')
}
async function getProductByProviderIdFromAPI(id){
    console.log('/products/provider/'+id)
    return getRequest('/products/provider/'+id,'GETPRODUCTBYPROVIDERID')
}
async function putProductByIdFromAPI(id,data){
    console.log("ID type:", typeof id, "Value:", id); // Debug crucial
    return putRequest(`/products/${id}`,data,'PUTPRODUCTBYID')
}
async function postProductService(data) {
    let answer = await postProductFromAPI(data)
    return answer
}
async function putProductByIdService(id,data) {
    let answer = await putProductByIdFromAPI(id,data)
    return answer
}
async function deleteProductByIdService(id) {
    let answer = await deleteProductFromAPI(id)
    return answer
}
async function getProductByProviderIdService(id){
    let answer = await getProductByProviderIdFromAPI(id)
    console.log("ans "+answer.data)
    return answer
}

async function getProductByTypeService(id) {

    let answer = await getProductByTypeFromAPI(id)
    console.log('ans :'+answer)
    return answer
}

export {
    postProductService,
    getProductByTypeService,
    deleteProductByIdService,
    getProductByProviderIdService,
    putProductByIdService
}