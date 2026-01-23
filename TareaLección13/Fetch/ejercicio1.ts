import fetch from "node-fetch";

interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
}

interface ApiResponse {
    results: Character[];
}

async function getCharacter(): Promise<void> {
    const response = await fetch("https://rickandmortyapi.com/api/character/");
    const data: ApiResponse = await response.json();
    console.log("Primer personaje:", data.results[0].name);
}

getCharacter();