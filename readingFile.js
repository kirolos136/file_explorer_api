const fs = require('fs');

const readFile = (filename) =>{
    try {
        const data = fs.readFileSync(filename,'utf-8');
        if(!data) return { note: 'file is empty' };

        return {filename, content : data};
    } catch (err) {
        return {
            error : "Can't be Found"
        };
    }
}

module.exports = readFile ;