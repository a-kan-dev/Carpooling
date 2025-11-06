import { Request, Response, Router } from "express";
import bodyParser from "body-parser";
import {PriceCalculationService} from "./application/price-calculator";

const routes = Router();
routes.use(bodyParser.json());

routes.get("/", (_request: Request, response: Response, _next) => {
  return response.json({ status: "OK" });
});

routes.post("/calculatePrice", (request: Request, response: Response) => {
  const result = new PriceCalculationService().calculate(request.body);
  return response.json(result);
});


export { routes };
