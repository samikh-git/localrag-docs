import { Navigation } from "../docs/page";
import { Footer } from "../docs/page";
import Link from "next/link";
import Image from "next/image";

export default function Blogs() {
    return (
        <div className = "text-xl p-8 relative">
            <h1 className = "text-4xl font-bold pb-4 pt-4 text-center"> Blogs </h1>
            <Link href="https://github.com/samikh-git/perpetua" target="_blank" rel="noopener noreferrer" className="absolute top-8 right-8">
                <Image src = "github-mark.svg" alt = "GitHub Mark" width = {20} height = {20} />
            </Link>
            <Navigation />
            <Footer />
        </div>
    );
}