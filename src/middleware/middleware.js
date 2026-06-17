import  {add , getAll} from '../store/storeLog.js'

function monitor(){
     return function observe(req,res,next){

        const start = Date.now();
        res.on("finish",()=>{
             const end = Date.now();
             const duration = end - start;
             add({
              endPoint : req.originalUrl,
              method : req.method,
              statusCode : res.statusCode,
              duration : duration,
              timeStamp : Date.now()
             })
        });

        next();
     }
}


export default monitor;