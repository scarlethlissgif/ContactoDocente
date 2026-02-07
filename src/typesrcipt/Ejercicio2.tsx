
export const Ejercicio2 = () => {

  const numeros: number[] = [5, 10, 15, 20];

  const Arreglo = (): number => {
    return numeros[1] + numeros[2] + numeros[3] + numeros[4];
  };

  return (
    <div>
      <h3>Ejercicio2</h3>
      <span>Arreglo: {numeros.join(", ")} </span>
      <br />
      <span>La suma del arreglo es: {Arreglo()} </span>
    </div>
  );
};
