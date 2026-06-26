const fs = require('fs');
const path = require('path');

const searchExt = (dir,ext) => {
    const fileNames = fs.readdirSync(dir);
    return fileNames.filter((filename) => path.extname(filename) === ext);
}

module.exports = searchExt;