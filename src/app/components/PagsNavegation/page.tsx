import Link from "next/link";

const PagsNavegation = () => {
    type typeLink ={
        name: string,
        plink: string
    }
    const links: typeLink[] = [
        {name: "Home", plink: "/"},
        {name: "Characters", plink: "/characters"},
    ]
    return (
        <div className ="navContainer" >
            {links.map((e) =>(<Link key={e.plink} href={e.plink}>{e.name}</Link>))}
        </div>
    )
}

export default PagsNavegation;