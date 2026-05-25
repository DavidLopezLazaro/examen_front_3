import {Metadata} from "next";
import PagsNavegation from "./components/PagsNavegation/page";
import "./globals.css";

export const metadata : Metadata = {
    title: "Examen rick and morty",
    description: "Examen final de front end, Rick and Morty API",
};

export default function RootLayout({children}:{children: React.ReactNode}) {
    return (
        <html lang="en">
            <body>
                <PagsNavegation/>
                {children}
            </body>
        </html>
    )
}
