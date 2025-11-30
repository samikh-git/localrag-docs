import Link from "next/link";
import Image from "next/image";

export default function DocsHome() {
    return (
        <div className = "text-xl p-8 relative">
            <h1 className = "text-center text-4xl font-bold p-4"> Documentation </h1>
            <Link href="https://github.com/samikh-git/perpetua" target="_blank" rel="noopener noreferrer" className="absolute top-8 right-8">
                <Image src = "github-mark.svg" alt = "GitHub Mark" width = {20} height = {20} />
            </Link>
            <Navigation />
            <Installation />
            <Footer />
        </div>
    );
}

export function Footer() {
    return (
        <footer className = "text-center p-4">
            <p> &copy; 2025 Perpetua. All rights reserved. </p>
        </footer>
    );
}

export function Navigation() {
    return (
        <nav className = "text-xl italic">
            <table>
                <tr>
                    <td> <Link href = "/"> Home </Link> </td>
                    <td className = "pl-2"> <Link href = "/blogs"> Blogs </Link> </td>
                    <td className = "pl-2"> <Link href = "/docs"> Documentation </Link> </td>
                </tr>
            </table>
        </nav>
    )
}

function Installation() {
    return (
        <div className = "text-left pr-8 pt-4">
            <h2 className = "font-bold text-2xl pb-1"> Installation </h2>
            <p> Perpetua can be installed in three ways: </p>
            <ul className = "list-disc ml-6">
                <li className = "p-1"> Using GitHub and cloning the source repository </li>
                <li className ="p-1"> Using pip (recommended) </li>
                <li className = "p-1"> Using Homebrew (recommended) </li>
            </ul>
            <div id = "Using GitHub and cloning the source repository">
                <h3 className = "font-bold text-xl p-2 pl-0"> Using GitHub</h3>
                <p> In your terminal, please run the following command: </p>
                <pre className = "bg-gray-100 p-4 rounded-md text-sm">
                    <code>
                        git clone https://github.com/samikh-git/localrag.git
                    </code>
                </pre>
                <p>This will clone a repository to your local machine called "local rag". In it, you will find a subdirectory called "localrag". Please nagivate to that directory and use poetry to install the dependencies. </p>
                <div className = "p-4">
                    <div className = "hint bg-green-300 p-2 rounded-md"> 
                        <p className = "italic"> Hint: </p>
                        <p> To install poetry, please run the following command: </p>
                        <pre className = "bg-green-100 p-4 rounded-md text-sm"> 
                            <code>
                                pipx install poetry
                            </code>
                        </pre>
                    </div>
                </div>
                <p> To do this, please run the following command: </p>
                <pre className = "bg-gray-100 p-4 rounded-md text-sm">
                    <code>
                        poetry install
                    </code>
                </pre>
            </div>
            <div id = "Using pip (recommended)">
                <h3 className = "font-bold text-xl p-2 pl-0"> Using pip (recommended) </h3>
                <p> If you have pip installed, you can install Perpetua by running the following command: </p>
                <pre className = "bg-gray-100 p-4 rounded-md text-sm">
                    <code>pip install perpetua</code>
                </pre>
            </div>
            <div id = "Using Homebrew">
                <h3 className = "font-bold text-xl p-2 pl-0"> Using Homebrew (recommended) </h3>
                <p> If you have Homebrew installed, you can install LocalRAG by running the following command: </p>
                <pre className = "bg-gray-100 p-4 rounded-md text-sm">
                    <code>brew tap samikh-git/tools</code><br />
                    <code>brew install localrag</code>
                </pre>
                <p> This will install the LocalRAG CLI tool. You can now run its commands by typing: </p>
                <pre className = "bg-gray-100 p-4 rounded-md text-sm">
                    <code>localrag config </code>
                </pre>
            </div>
            <p className = "pt-2"> You now have the project installed. You should now have your project running as a CLI tool! </p>
            <p className = "pt-2"> Simply run its commands by typing: </p>
                <pre className = "bg-gray-100 p-4 rounded-md text-sm">
                    <code>localrag config</code>
                </pre>
            <div className = "pt-4 flex justify-center items-center">
            <Link className = "bg-blue-100  p-2 rounded-md font-bold text-xl" href = "/docs/commands"> Commands </Link>
            </div>
        </div>           
    );
}

