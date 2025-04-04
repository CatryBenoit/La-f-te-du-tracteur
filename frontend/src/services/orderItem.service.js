import {postRequest, getRequest, putRequest,deleteRequest} from "@/services/axios.service"

async function postOrderItemFromAPI(formData){
    return postRequest('/order-items',formData,'POSTORDERITEM')
}
async function putQuantityToOrderItemFromAPI(id,formData){
    return putRequest(`/order-items/${id}`,formData,'PUTQUANTITYORDERITEM')
}
async function getAllProductFromOrderFromAPI(id){
    return getRequest(`/order-items/order/${id}`,'GETALLPRODUCTFROMORDER')
}
async function deleteorderItemFromAPI(id){
    return deleteRequest(`/order-items/${id}`, 'DELETEORDERITEM')
}
async function putQuantityToOrderItemService(id,data){
    console.log("data : "+data)
    let answer = await putQuantityToOrderItemFromAPI(id,data)
    return answer
}

async function postOrderItemService(formData) {
    let answer = await postOrderItemFromAPI(formData)
    return answer
}
async function deleteorderItemService(id) {
    let answer = await deleteorderItemFromAPI(id)
    return answer
}
async function getAllProductFromOrderService(id){
    let answer = await getAllProductFromOrderFromAPI(id)
    console.log(answer)
    return answer
}

export {
    postOrderItemService,
    getAllProductFromOrderService,
    putQuantityToOrderItemService,
    deleteorderItemService
}