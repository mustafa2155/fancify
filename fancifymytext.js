function makeBigger() {
    document.getElementById("textInput").style.fontSize = "24pt";
}

function fancifyText() {
    var textArea = document.getElementById("textInput");

    if (document.getElementById("fancy").checked) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else if (document.getElementById("boring").checked) {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function mooText() {
    var textArea = document.getElementById("textInput");
    var text = textArea.value.toUpperCase();

    var sentences = text.split(".");
    text = sentences.join("-Moo.");

    textArea.value = text;
}