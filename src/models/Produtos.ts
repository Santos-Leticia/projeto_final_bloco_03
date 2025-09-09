import type Categoria from "./Categoria";

export default interface Produto {
    id: number;
    nome: string;
    marca: string; 
    preco: number;
    tamanho: string
    categoria: Categoria | null
}