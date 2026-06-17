
import monitor from './src/middleware/middleware.js'

import getSummmary from './src/analytic/analytic.js'
import getSummary from './src/analytic/analytic.js';


function observe(){
    const review = monitor();
    review.getRegisterRoutes = 
       function(app){
           app.get("/__getAllresponses",(req,res)=>{
               res.json(getSummary());

           })
       }
       return review;
}

export default observe;