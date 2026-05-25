import api from "@/api/api";
import { Character } from "../../types/RickandMorty";

type Props = {
    params: Promise<{ id: string }>;
};

const CharacterDetailPage = async ({ params }: Props) => {
    const { id } = await params;
    let character: Character | null = null;

    try {
        const res = await api.get(`/character/${id}`);
        character = res.data;
    } catch {
        character = null;
    }

    if (!character) return <p>Personaje no encontrado.</p>;

    return (
        <div>
            <img src={character.image} alt={character.name} />
            <h1>{character.name}</h1>
            <p>Estado: {character.status}</p>
            <p>Especie: {character.species}</p>
            <p>Género: {character.gender}</p>
            <p>Origen: {character.origin.name}</p>
            <p>Localización: {character.location.name}</p>
            <p>Episodios: {character.episode.length}</p>
        </div>
    );
};

export default CharacterDetailPage;
