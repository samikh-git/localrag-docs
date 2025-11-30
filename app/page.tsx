import Image from "next/image";
import Link from 'next/link';
import {Navigation as NavigationBar} from './docs/page';
import {Footer as FooterBar} from './docs/page';

export default function Home() {
  return (
    <div className = "text-xl pl-8 relative">
      <h1 className = "text-5xl font-bold text-center p-8"> Perpetua</h1>
      <Link href="https://github.com/samikh-git/perpetua" target="_blank" rel="noopener noreferrer" className="absolute top-8 right-8">
        <Image src = "github-mark.svg" alt = "GitHub Mark" width = {20} height = {20} />
      </Link>
      <NavigationBar />
      <p className = "text-justify pr-8 pt-4 text-black text-xl"> Welcome to Perpetua! This page will serve as the home page for the Perpetua project.
      Perpetua is a tool for creating and managing your own RAG (Retrieval-Augmented Generation) system. It is a command-line tool that allows you to create a RAG system using your own data.
      </p>

      <p className = "text-left pr-8 pt-4 text-black text-xl"> Please check documentation for more information on how to use the tool.</p>
      <div id = "Introduction" className = "text-left pr-8 pt-4 text-xl">
        <p> There will be two primary sections to this page: </p>
        <ul className = "list-disc ml-6"> 
          <li> <b>Blog</b> - a section for the latest news and updates about the project </li>
          <li> <b>Documentation</b> - full documentation for the project </li>
        </ul>
      </div>

      <p className = "text-justify pr-8 pt-4 text-black text-xl"> If you have any question or feedback, please feel free to reach out to me on <Link href = "https://github.com/samikh-git/perpetua" target="_blank" rel="noopener noreferrer" className = "font-bold"> GitHub </Link> or
      email me at <Link href = "mailto:samikh@gmail.com" className = "font-bold"> sami_houssaini@berkeley.edu </Link>.</p>
      <FooterBar />
    </div>
  );
}