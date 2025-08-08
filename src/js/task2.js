export default class Error {
    constructor() {
        this.errors = new Map();
    }

    translate(code) {
        if (this.errors.has(code)) {
            return this.errors.get(code)
        }
        return 'unknown error'
    }
}