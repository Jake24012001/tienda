export interface Producto{
    id:number;
    nombre:string;
    precio:number;
    imagen?:string;
}

export interface ItemCarrito{
    producto:Producto;
    cantidad:number;
    subtotal:number;
}