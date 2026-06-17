import {getAll} from '../store/storeLog.js'


function getSummary(){
    
   const data = getAll();
   const totalReq = data.length;

   const avgResponseTime =
    data.reduce(
        (acc,m)=>
            acc + m.duration,
        0
        
    ) / (totalReq || 1);

    return {
        totalReq,
        avgResponseTime,
        data
    }
}


export default getSummary;

