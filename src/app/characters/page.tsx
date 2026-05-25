"use client";
import {useEffect, useState} from "react";
import Link from "next/link";
import api from "@/api/api";
import {Character, Info} from "../types/RickandMorty";
import Paginador from "../components/Paginador/page";
import GenderFilter from "../components/GenderFilter/page";
import StateFilter from "../components/StateFilter/page";

const CharactersPage=()=>{
    const [resultCharacters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [gender, setGender] = useState("");
    const [status, setStatus] = useState("");
    const [info, setInfo] = useState<Info>({count: 0, pages: 0, next: null, prev: null});

    const fetchCharacters = async (pageNumber: number, name: string, gender: string, status: string) => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            params.set("page", String(pageNumber));
            if (name) params.set("name", name);
            if (gender) params.set("gender", gender);
            if (status) params.set("status", status);
            const res = await api.get(`/character?${params.toString()}`);
            setCharacters(res.data.results);
            setInfo(res.data.info);
        } catch (e){
            setCharacters([]);
            setInfo({count: 0, pages: 0, next: null, prev: null});
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCharacters(page, query, gender, status);
    }, [page, query, gender, status]);

    const handleSearch = () => {
        setPage(1);
        setQuery(search);
    };

    const handleGenderChange = (newGender: string) => {
        setPage(1);
        setGender(newGender);
    };

    const handleStatusChange = (newStatus: string) => {
        setPage(1);
        setStatus(newStatus);
    };

    return (
        <div>
            <h1>Characters</h1>
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center"}}>
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button onClick={handleSearch}>Buscar</button>
                <GenderFilter selectedGender={gender} onGenderChange={handleGenderChange} />
                <StateFilter selectedStatus={status} onStatusChange={handleStatusChange} />
            </div>
            {loading && <h2>Loading...</h2>}
            {!loading && resultCharacters.length === 0 && <p>No se encontraron personajes.</p>}
            {resultCharacters.map((e)=>(
                <Link key={e.id} href={`/characters/${e.id}`}>
                    <h2>{e.name}</h2>
                    <p>{e.status} - {e.species}</p>
                    <img src={e.image}/>
                </Link>
            ))}
            <div style={{ display: "flex", flexDirection: "row"}}>
                <Paginador next={!!info.next} prev={!!info.prev} page={page} setPage={setPage} totalPages={info.pages} />
            </div>
        </div>
    )
}

export default CharactersPage;
