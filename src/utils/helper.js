module.exports = {
    log: function(message) {
        console.log(`[LOG] ${message}`);
    },
    formatData: function(data) {
        return JSON.stringify(data, null, 2);
    }
};