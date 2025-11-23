const passwordBox = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lenVal = document.getElementById("lenVal");

lengthSlider.oninput = () => {
    lenVal.innerText = lengthSlider.value;
};

document.getElementById("generateBtn").addEventListener("click", () => {
    generatePassword();
});

function generatePassword() {
    let length = lengthSlider.value;

    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lower = "abcdefghijklmnopqrstuvwxyz";
    let nums = "0123456789";
    let syms = "!@#$%^&*()_+{}[]?/";

    let allChars = "";
    let password = "";

    if (document.getElementById("uppercase").checked) allChars += upper;
    if (document.getElementById("lowercase").checked) allChars += lower;
    if (document.getElementById("numbers").checked) allChars += nums;
    if (document.getElementById("symbols").checked) allChars += syms;

    if (allChars === "") {
        alert("Please select at least one option!");
        return;
    }

    for (let i = 0; i < length; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    passwordBox.value = password;
}

// Copy Password
document.getElementById("copyBtn").addEventListener("click", () => {
    if (passwordBox.value !== "") {
        navigator.clipboard.writeText(passwordBox.value);
        alert("Password Copied!");
    }
});
