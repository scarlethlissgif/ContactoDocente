
export const Ejercicio3 = () => {

  const arreglo: number[] = [5,10,15,20,25,30,35,40,45,50];


  const divirCinco = (): number[] => {
    return arreglo.map((valor: number) => valor / 5);
  };

  return (
    <div>
      <h3>Ejercicio3</h3>
      <span>Arreglo original: {arreglo.join(", ")} </span>
      <br />
      <span>Nuevo arreglo: {divirCinco().join(", ")} </span>
    </div>
  );
};
