const errorMiddleware = (error,res,res,next)=>{
  try{
    if(error){
      res.status(500).send({
        message: "Something went wrong",
        status: 500,
        success: false,
      });
    }
    if(error.message){
      res.status(500).send({
        message: error.message,
        status: 500,
        success: false,
      });
    }


  }catch{
     
  }
}