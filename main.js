// Display a question in the terminal so the user knows that the program is waiting for their name.
console.log("What's your name?");

// Listen for input from the terminal because process.stdin is the stream that carries what the user types.
process.stdin.on("data", function (data) {
  // Convert the incoming data from bytes to readable text, then remove surrounding whitespace so the name is clean.
  const name = data.toString().trim();

  // Print a personalized greeting so the cleaned-up name appears in the program's response.
  console.log(`Hello, ${name}!`);
});
