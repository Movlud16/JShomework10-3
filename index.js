const originalText = prompt("Please enter some text:");
if (originalText !== null && originalText.length > 0) {
    let reversedText = "";
    for (let i = originalText.length - 1; i >= 0; i--) {
        reversedText += originalText[i];
    }
    console.log(reversedText);
} else {
    console.log("No text was entered.");
}
   