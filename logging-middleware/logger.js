const axios=require("axios");
const LOG_URL="http://4.224.186.213/evaluation-service/logs"
/**
 * sends logs to the evaluation server.
 * @param {string} stack
 * @param {string} level
 * @param {string} packageName
 * @param {string} message
 * @param {string} token
 */
async function Log(stack,level,packageName,message,token){
    try{
        const response=await axios.post(
            LOG_URL,{
                stack,
                level,
                package:packageName,
                message
            },
            {
                headers:{
                    Authorization: 'Bearer ${token}',
                    "Content-Type":"application/json"
                }
            }
        );
        return response.data;
    }catch(error){
        if(error.response){
            console.error(error.response.data);
        }else{
            console.error(error.message);
        }
        return null;
    }
}
module.exports=Log;