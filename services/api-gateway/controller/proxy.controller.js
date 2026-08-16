export const createProxy = (config) => {
  return async (req, res, next) => {
    try {
      console.log(config);
      //url matcher
      for (const service of config.services) {
        for (const route of service.routes) {
          if (
            req.originalUrl === route.path 
          ) {
            console.log(req.originalUrl)
            return res.status(200).send({
              body: req.body,
              originalUrl: req.originalUrl,
              url: req.url,
              target: service,
            });
          }
        }
      }

      res.status(404).send({
        message: "Route not found",
        status: 404,
        success: false,
      });
    } catch (error) {
      next(error);
    }
  };
};
