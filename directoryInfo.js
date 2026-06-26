const fs = require('fs');
const path = require('path');

const listDirectory = (dirPath) =>{
    const names = fs.readdirSync(dirPath);
    return names.map(name =>{
        const fullPath = path.join(dirPath,name);
        const stats = fs.statSync(fullPath);

        return {
            name,
            sizeBytes: stats.size,
            isDirectory: stats.isDirectory(),
            extenstion: path.extname(name)
        }
    })
}

module.exports = listDirectory;