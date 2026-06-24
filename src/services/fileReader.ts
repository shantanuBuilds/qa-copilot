//Services perform actions

// src/services/fileReader.ts

//fs means file system
//Node.js built-in module: used for Reading file - Writing file - Creating folders - Deleting files

import fs from "fs";


export function readLogFile(filepath: string): string{
    return fs.readFileSync(filepath, "utf-8"); //readFileSync: Reads a file immediately and returns the content.
}

//utf-8: Text encoding - Read this as normal text.