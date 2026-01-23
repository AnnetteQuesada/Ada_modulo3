import fetch from "node-fetch";

interface Song {
    trackName: string;
    artistName: string;
}

interface ApiResponse {
    results: Song[];
}

async function searchSong(titulo: string): Promise<void> {
    const response = await fetch(`https://itunes.apple.com/search?term=${titulo}&limit=1`);
    const data: ApiResponse = await response.json();

    const song = data.results[0];
    console.log("Canción:", song.trackName);
    console.log("Artista:", song.artistName);
}

searchSong("Imagine");