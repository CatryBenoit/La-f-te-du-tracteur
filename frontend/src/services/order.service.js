import {postRequest} from "@/services/axios.service"

async function postOrderFromAPI(formData){
    return postRequest('/orders',formData,'POSTORDER')
}
async function postValidateOrderFromAPI(id){
    return postRequest(`/orders/${id}/validate`,{id},'POSTVALIDATEORDER')
}
async function postOrderService(data) {
    let answer = await postOrderFromAPI(data)
    return answer
}
async function postValidateOrderService(id) {
    let answer = await postValidateOrderFromAPI(id)
    return answer
}

export {
    postValidateOrderService,
    postOrderService
}