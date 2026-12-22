const { stat } = require("fs/promises");

async function main() {
    const fstat = await stat("file2.js");
    console.log("file size", fstat.size, "bytes");
    console.log(`is file: ${fstat .isFile()}`);
    console.log(`is folder: ${fstat .isDirectory()}`);
    console.log(`is syslink: ${fstat .isSymbolicLink()}`);
    console.log(`is Created on: ${fstat.birthtime}`);
    console.log(`Last Used: ${fstat.atime}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
