const { rm } = require("fs/promises");

async function main() {
    // create recursive directory
    // await mkdir("uploads/resume" , {recursive: true});

    //create single directory
    // await mkdir("uploads/images");

    // remove directory
    await rm("uploads", {recursive:true});
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});