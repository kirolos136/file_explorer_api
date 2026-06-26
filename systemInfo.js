const os = require('os');

const getSystemInfo = () =>{
    return{
        platform : os.platform(),
        Arch : os.arch(),
        totalMem : os.totalmem(),
        freeMem : os.freemem(),
        hostName : os.hostname(),
        Cpu : os.cpus()
    }
}

module.exports = getSystemInfo;