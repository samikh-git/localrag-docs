import Link from "next/link";
import { Navigation } from "../page";
import { Footer } from "../page";
import Image from "next/image";

export default function Commands() {
    return (
        <div className = "text-xl pl-8 relative">
            <h1 className = "text-4xl font-bold pb-4 pt-4  text-center"> Documentation </h1>
            <Link href="https://github.com/samikh-git/perpetua" target="_blank" rel="noopener noreferrer" className="absolute top-8 right-8">
                <Image src = "/github-mark.svg" alt = "GitHub Mark" width = {20} height = {20} />
            </Link>

            <Navigation/>
            
            <div className = "pr-16 pt-4">
                <div id = "config">
                    <h2 className = "font-bold text-xl pb-1"> Configuration </h2>
                    <p className = "pt-2 pb-2"> The config command is used to configure the Perpetua CLI. </p>
                    
                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua config</code>
                    </pre>

                    <p className = "pt-2 pb-2">This will create a directory in your home directory called perpetua and an environment file (called .env) in it.
                    You wil then be prompted to enter some API keys and set some envrionment variables to use the tool. Primarily, you will need to enter your Gemini API key,
                    Tavily API key (for web search), set the [LOCAL] variable that controls whether or not you will use a local LLM for the agents, 
                    and set the names of the local LLM and embedding model you will use. You can always update this .env file later to change your settings.</p>

                    <p> The .env file will look like this: </p> 
                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code >
                            GEMINI_API_KEY="your_gemini_api_key" <br />
                            TAVILY_API_KEY="your_tavily_api_key" <br />
                            <br />
                            Local=True|False # Whether you will use a local LLM for the agents <br />
                            LOCAL_LLM_NAME="your_local_llm_name" # The name of the local Ollama LLM you will use <br />
                            LOCAL_EMBD_MODEL="your_local_embedding_model" # The name of the local Ollama embedding model you will use <br />
                            <br />
                            #optional variables for tracing <br />
                            LANGSMITH_API_KEY="" <br />
                            LANGSMITH_TRACING=true|false <br />
                            LANGSMITH_PROJECT="the_name_of_your_project_for_tracing" <br />
                        </code>
                    </pre>

                    <div className = "p-4">
                        <div className = "hint bg-blue-300 p-2 rounded-md"> 
                            <p className = "italic"> Note: </p>
                            <p> As of version 0.1.1, you are required to add a Tavily API key to have web search capabilities. If you do not want
                                to use web search, please prompt the agent to not use web search. Moreover, local embedding models are not fully supported,
                                so you will need to use Gemini's embedding models. For more information about setting up a Tavily API key,
                                please consult <Link href = "https://docs.tavily.com/welcome" className = "font-bold"> Tavily's documentation </Link> and 
                                <Link href = "https://ai.google.dev/gemini-api/docs" className = "font-bold"> Gemini's documentation </Link> for more information about setting up your API keys.
                                For running local models, please consult <Link href = "https://ollama.com/docs" className = "font-bold"> Ollama's documentation </Link> for more information about setting up your local models.
                            </p>
                        </div>
                    </div>

                    <p className = "pt-2 pb-2"> This directory also contains text files where chats with the model will be stored. You can go to this directory to read past chats.
                    For now, the text files are not the most convenient to read. Moreover, it is hard to find the file as each file is named [thread_id].txt 
                    Future versions will include a more convenient UI to view past chats.</p>
                </div>

                <div id = "init">
                    <h2 className = "font-bold text-xl pb-1"> Initialization </h2>

                    <p> The init command is used to initialize the Perpetua CLI. </p>

                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua init</code>
                    </pre>
                    
                    <p className = "pt-2 pb-2"> This will initialize your project as a Perpetua project. None of your input is required for this command to run. It will create a 
                        directory called .rag that will contain all the necessary files for the agent. Please do not modify this directory or its contents.
                    </p>
                </div>

                <div id = "add/rm">
                    <h2 className = "font-bold text-xl pb-1"> Adding/Removing Files to Staging Area </h2>

                    <p className = "pt-2 pb-2"> The add command is used to add a file to the staging area. </p>
                    
                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua add [file]</code> <br />
                        <code>perpetua rm [file]</code>
                    </pre>
                    
                    <p className = "pt-2 pb-2"> The rm command is used to remove a file from the staging area.
                        The staging area is a temporary storage area for files that will be processed to the vector stores. You can add multiple files 
                        to the staging area.
                    </p>
                </div>

                <div id = "commit">
                    <h2 className = "font-bold text-xl pb-1"> Committing Files to the Repository </h2>

                    <p className = "pt-2 pb-2"> The commit command is used to commit files to the repository. </p>

                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua commit --verbose</code>
                    </pre>
                    
                    <p className = "pt-2 pb-2"> This will process all files in the staging area and add them to the vector store. Now, the agent can access
                        these files to answer your questions. The --verbose flag is optional and will print the verbose output of the commit process.
                    </p>
                </div>

                <div id = "ask">
                    <h2 className = "font-bold text-xl pb-1"> Asking Questions to the Agent </h2>

                    <p className = "pt-2 pb-2"> The ask command is used to ask questions to the agent. </p>

                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua ask </code>
                    </pre>
                    
                    <p className = "pt-2 pb-2"> This will prompt a chat window where you can interact with the agent. To
                        exit the chat window, simply type "q" when prompted. </p>
                </div>

                <div id = "search">
                    <h2 className = "font-bold text-xl pb-1"> Searching the Vector Store Directly </h2>

                    <p className = "pt-2 pb-2"> The search command is used to search the vector store directly. </p>

                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua search [query]</code>
                    </pre>
                    
                    <p className = "pt-2 pb-2"> This will search the vector store for the given query and return the most relevant documents. Use this command
                    when you want to search the vector store for specific information. </p>
                </div>

                <div id = "misc">
                    <h2 className = "font-bold text-xl pb-1"> Miscellaneous Commands </h2>

                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua diff</code>
                    </pre>

                    <p className = "pt-2 pb-2"> This shows if there are any changes in your staged files since the last commit. </p>

                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua reset --hard</code>
                    </pre>

                    <p className = "pt-2 pb-2"> This will reset the staging area to the last committed state. The --hard flag
                        is optional and will reset the .rag directory fully.
                    </p>

                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua ls</code>
                    </pre>

                    <p className = "pt-2 pb-2"> This will list all the files currently tracked by the agent associated with the .rag directory. </p>


                    <pre className = "bg-gray-100 p-2 rounded-md text-sm">
                        <code>perpetua help</code>
                    </pre>

                    <p className = "pt-2 pb-2"> This will show a link to documentation for the Perpetua CLI (this page!).</p>

                </div>
                <Footer />
            </div>
        </div>
    );  
}