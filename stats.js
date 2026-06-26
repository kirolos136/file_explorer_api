const createStatus = () =>{
    let requestCount = 0;

    return {
        increment(){
            requestCount++;
        },
        getStatus(){
            return {
                totalRequests:requestCount
            };
        }
    };
}

module.exports = createStatus;