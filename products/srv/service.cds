using {com.carrefour as carrefour} from '../db/schema';


service MyService {
entity productos as projection on carrefour.Productos;
entity Ventas as projection on carrefour.Ventas;
}
