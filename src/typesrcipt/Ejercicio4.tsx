
interface Alumno{
  nombre: string;
  edad: number;
  calificacion: number;
}
export const Ejercicio4 = () => {
  const alumnos: Alumno[] =[
    {nombre: "Viviana",
      edad: 19, 
      calificacion: 10},
     {nombre: "Wendy",
       edad: 20, 
     calificacion: 8}, 
     {nombre: "Gerson",
        edad: 20,
     calificacion: 9},
  ] ;
  const promedio = (): number =>{
    return(alumnos[0].calificacion+alumnos[1].calificacion + alumnos[2].calificacion)/3;
  };



  return (
    <div>
    <h3>Ejercicio4</h3>
    <span> Promedio de calificaciones: {promedio()} </span>
    </div>
  );
};




  

