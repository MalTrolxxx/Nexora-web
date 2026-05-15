// src/app/intefaces/producto.ts 
// Definimos la interfaz Producto que describe la estructura de un objeto producto en nuestra aplicación
export interface Producto{// La interfaz Producto tiene las siguientes propiedades:
    id:  number;
    nombre : string;
    precio : number;
    descripcion :string;
    imagen : string;
    categoria: string;
}