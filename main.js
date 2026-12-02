// Display a prompt asking the user for their name.
console.log("What's your name?");

// Listen for text entered through the standard input stream.
process.stdin.on('data', function(data) {

    // Convert the entered data to text and remove surrounding whitespace.
    const name = data.toString().trim();

    // Display a greeting using the entered name.
    console.log(`Hello, ${name}!`);

// Close the input event handler.
});
