
import { useState } from "react";

export const Ejercicio5 = () => {

  const [acumulador, setAcumulador] = useState<number>(5);

  const incrementar = (numero: number): void => {
    setAcumulador(acumulador + numero);
  };

  const disminuir = (numero: number): void => {
    setAcumulador(acumulador - numero);
  };

  return (
    <div>
      <h3>Acumulador: <small>{acumulador}</small></h3>

      <button className="btn btn-primary" onClick={() => incrementar(1)}>+5
      </button>
      &nbsp;
      <button className="btn btn-primary" onClick={() => disminuir(1)}>
        -5
      </button>
    </div>
  );
};
