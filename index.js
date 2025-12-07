import path from 'node:path';
import fs from 'node:fs/promises';
import fileSystem from 'node:fs'
import EventEmitter from 'node:events';

// 1. Write a function that logs the current file path and directory.
function logFilePathAndDirectory(fileToResolve) {
    const filePath = path.resolve(fileToResolve);
    console.log(`File Path: ${filePath}`);
    console.log(`Directory: ${path.dirname(filePath)}`);
}
logFilePathAndDirectory("./index.js");

// 2. Write a function that takes a file path and returns its file name. 
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName(path.resolve("./index.js")));

// 3. Write a function that builds a path from an object
let pathObject = {
    root: "/",
    dir: "Users/akramkhaled/Desktop/Akram/Route/Assignments/Assignment2",
    base: "index.js"
}
function buildPathFromObject(pathObject) {
    return console.log(path.format(pathObject))
}
buildPathFromObject(pathObject);

// 4. Write a function that returns the file extension from a given file path
function extractFileExtension(filePath) {
    return console.log(path.extname(filePath));
}
extractFileExtension(path.resolve("./index.js"));

// 5. Write a function that parses a given path and returns its name and ext.
function parseFilePath(filePath) {
    const pathName = path.parse(filePath)
    return console.log(`Name : ${pathName.name} , Extension : ${pathName.ext}`)
}
parseFilePath(path.resolve("./index.js"));

// 6. Write a function that checks whether a given path is absolute
function isAbsolutePath(filePath) {
    return console.log(path.isAbsolute(filePath));
}
isAbsolutePath(path.resolve("./index.js"));

// 7. Write a function that joins multiple segments 
function joinMultipleSegments(...segments) {
    return console.log(path.join(...segments));
}
joinMultipleSegments("akram", "khaled")

// 8. Write a function that resolves a relative path to an absolute one. 
function resolveRelativePathToAbsolutePath(relativePath) {
    return console.log(path.resolve(relativePath))
}
resolveRelativePathToAbsolutePath("index.js");

// 9. Write a function that joins two paths.
function joinTwoPaths(path1, path2) {
    return console.log(path.join(path1, path2));
}
joinTwoPaths("/folder1", "folder2/file.txt");


// 10. Write a function that deletes a file asynchronously.
async function deleteFileAsync(filePath) {
    try {
        await fs.unlink(filePath);
        console.log("File deleted successfully")
    } catch (err) {
        console.log(`Error deleteing file: ${err}`)
    }
}
deleteFileAsync('text1.txt');

// 11. Write a function that creates a folder synchronously.
function createFolderSynchronously(folderName) {
    try {
        fileSystem.mkdirSync(folderName, { recursive: true });
        console.log('Success')
    } catch (err) {
        console.log(`Error creating directory ${err}`)
    }
}
createFolderSynchronously('./NewFolder');

// 12. Create an event emitter that listens for a "start" event and logs a welcome message. 
const welcomeEmitter = new EventEmitter();
welcomeEmitter.on('start', () => {
    console.log('Welcome event triggered!');
})
welcomeEmitter.emit('start');

// 13. Emit a custom "login" event with a username parameter.
const loginEmitter = new EventEmitter();
loginEmitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
})
loginEmitter.emit('login', 'akram');

// 14. Read a file synchronously and log its contents. 
function readFileSynchronously(filePath) {
    try {
        const fileContent = fileSystem.readFileSync(filePath, "utf-8");
        console.log(fileContent);
    } catch (err) {
        console.log(`Error reading file: ${err}`)
    }
}
readFileSynchronously('text.txt');

// 15 Write asynchronously to a file
async function writeContentToFileAsynchronously(filePath, content) {
    try {
        await fs.writeFile(filePath, content)
        console.log('File written successfully')
    } catch (err) {
        console.log(`Error writing to file: ${err}`)
    }
}
writeContentToFileAsynchronously('text2.txt', 'Async save');

// 16. Check if a directory exists
function checkIfDirectoryExists(directoryPath) {
    if (fileSystem.existsSync(directoryPath)) {
        console.log(`Directory ${directoryPath} exists`)
    } else {
        console.log(`Directory ${directoryPath} does not exist`)
    }
}
checkIfDirectoryExists('text.txt');


//17. Write a function that returns the OS platform and CPU architecture.
function getOSPlatformAndArchitecture(){
    return console.log({
        Platform: process.platform,
        Arch: process.arch
    });
}
getOSPlatformAndArchitecture();