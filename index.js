// import os from 'os';
// import path from 'path';
// import fs from 'fs';

// fs.readFile("./data.txt",'utf-8',(err,data)=>{
//    if(err){
//     throw err
//    }
//    console.log(data)
// })

// const data = fs.readFileSync()

// console.log(path.join("src","tiko"))
// console.log(path.join("src","./tiko"))
// console.log(path.resolve("src","tiko"))
// console.log(path.join("a","../b","c"))




// console.log(os.type())
// console.log(os.arch())
// console.log(os.cpus().length)

const fs = require("fs");
const path = require("path");

const command = process.argv[2];
console.log(process.argv)

const extensions = ["jpg", "png", "mp3", "pdf", "txt", "docx", "xlsx", "mp4"];

function createFiles() {
    const testDir = path.join(__dirname, "test");

    if (fs.existsSync(testDir)) {
        fs.rmSync(testDir, { recursive: true });
    }
    fs.mkdirSync(testDir);

    for (let i = 1; i <= 150; i++) {
        const ext = extensions[Math.floor(Math.random() * extensions.length)];
        const filename = `${i}.${ext}`;
        const filepath = path.join(testDir, filename);
        fs.writeFileSync(filepath, "Random content " + i);
    }

    console.log("150 ֆայլեր ստեղծվեցին test թղթապանակում");
}

function organizeFiles() {
    const testDir = path.join(__dirname, "test");
    const resultDir = path.join(__dirname, "result");

    if (!fs.existsSync(testDir)) {
        console.log("Սխալ: test թղթապանակը չկա, նախ run արա create հրամանով։");
        return;
    }

    if (fs.existsSync(resultDir)) {
        fs.rmSync(resultDir, { recursive: true });
    }
    fs.mkdirSync(resultDir);

    const files = fs.readdirSync(testDir);

    files.forEach(file => {
        const ext = path.extname(file).slice(1); 
        const sourcePath = path.join(testDir, file);
        const destDir = path.join(resultDir, ext);

        if (!fs.existsSync(destDir)) {
            fs.mkdirSync(destDir);
        }

        const destPath = path.join(destDir, file);
        fs.renameSync(sourcePath, destPath);
    });

    console.log("Բոլոր ֆայլերը դասավորվեցին result թղթապանակում ըստ ընդլայնման։");
}
 
if (command === "create") {
    createFiles();
} else if (command === "organize") {
    organizeFiles();
} else {
    console.log("Անհայտ հրաման։ Օգտագործիր՝ create կամ organize");
}
