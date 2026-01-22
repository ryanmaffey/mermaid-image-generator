const fs = require("fs");
const { exec } = require("child_process");

const fns = fs.readdirSync("./in").map((fileName) => {
  return new Promise(() => {
    exec(`npx mmdc -i in/${fileName} -o out/${fileName.replace('.mmd', '')}.svg`);
  });
})

Promise.allSettled(fns);
