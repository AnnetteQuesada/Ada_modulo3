import fetch from "node-fetch";

interface Country {
    name: { common: string };
    capital: string[];
    region: string;
}

async function getCountry(nombrePais: string): Promise<void> {
    const response = await fetch(`https://restcountries.com/v3.1/name/${nombrePais}`);
    const data: Country[] = await response.json();

    const pais = data[0];
    console.log("Nombre:", pais.name.common);
    console.log("Capital:", pais.capital[0]);
    console.log("Región:", pais.region);
}

getCountry("Costa Rica");