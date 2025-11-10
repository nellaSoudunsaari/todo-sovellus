/* Extends Error-class, shows errors relating to API better */
class ApiError extends Error {
    constructor(message, status){
        super(message);
        this.status = status;
    }
}


export { ApiError }