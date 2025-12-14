using { cuid, managed } from '@sap/cds/common';

namespace com.carrefour;

entity Productos : cuid, managed {
  Codigo:String;
  Descripcion : String;
  Precio:Double;
}

entity Ventas : cuid,managed {
  Fecha:DateTime;
  Importe:Double;
  Observaciones:String;
}