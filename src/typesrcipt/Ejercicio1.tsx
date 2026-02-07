
export const Ejercicio1 = () => {
  const lado : number = 7;
  const calcularArea = (): number => {  
    return lado+lado+lado+lado ;
  };

  return (
    <div>
      <h3>Ejercicio1</h3>
      <p>Lado: {lado}</p>
      <p>Resultado: {calcularArea()}</p>
    </div>
  );
};
