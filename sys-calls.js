const fs = require('fs');
fs.writeFile('output.txt', 'This is some sample data.', (err) => {
if (err) {
console.error('Error writing file:', err);
} else {
console.log('Data written to output.txt');
}
});

const os = require('os');
console.log('OS Type:', os.type());
console.log('OS Release:', os.release());

console.log('Hostname:', os.hostname());
console.log('Total Memory:', os.totalmem());
console.log('Free Memory:', os.freemem());