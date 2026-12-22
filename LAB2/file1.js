
const { appendFile, readFile } = require('fs/promises');

async function main() {
    // await writeFile('hello.txt', "Hello, World! ");
    //await :- asynchronus
    await appendFile('hello.txt', "\nFS is much easy than others 😂");

    // await writeFile('hello.txt' , "Abu Bakar");

    const content = await readFile('hello.txt' , "utf-8");
    console.log(content) ;
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});