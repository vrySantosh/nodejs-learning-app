const { Readable, Writable } = require('stream');

// Example of a Readable Stream
const readableStream = new Readable({
    read(size) {
        this.push('Hello, ');
        this.push('World!');
        this.push(null); // No more data
    }
});

// Example of a Writable Stream
const writableStream = new Writable({
    write(chunk, encoding, callback) {
        console.log(`Writing: ${chunk.toString()}`);
        callback();
    }
});

// Pipe the Readable Stream to the Writable Stream
readableStream.pipe(writableStream);

// Additional example: Creating a Readable Stream from an array
const arrayStream = new Readable({
    read() {
        const data = ['Node.js', 'Streams', 'Are', 'Awesome!'];
        data.forEach(item => this.push(item));
        this.push(null); // No more data
    }
});

// Pipe the array stream to the writable stream
arrayStream.pipe(writableStream);