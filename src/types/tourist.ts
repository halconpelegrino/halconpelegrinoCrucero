//tourist.ts
export interface Destination {
    id: number;
name: string;
description: string; 
imageUrl: string;
category: 'port' | 'world'; // Categoria para filtrar
services?: string[]; // los servicios ofrecidos
isFeatured: boolean; // Para destacar destinos como la Antártida
region: 'South America' | 'Europe' | 'Antarctica'; // Para agrupar destinos
}