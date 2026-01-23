import fetch from "node-fetch";

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}

async function getUser(id: number): Promise<void> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const data: User = await response.json();

    console.log("Nombre:", data.name);
    console.log("Usuario:", data.username);
    console.log("Email:", data.email);
}

getUser(1);