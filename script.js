document.addEventListener("DOMContentLoaded", function () {
  const emojis = [
    "😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇",
    "🙂","🙃","😉","😍","🥰","😘","😜","🤪","🤑","🤗",
    "🤔","😎","🤓","🧐","😐","😑","🙄","😬","😴","😷",
    "🤒","🤕","🤢","🤮","🥵","🥶","😵","🤯","🥳","😡",
    "🤬","😈","👿","💀","👻","🤖","🎃","😺","😸","😹",
    "😻","🙀","😿","😾"
  ];

  const button = document.getElementById("generateBtn");
  const box = document.getElementById("emojiBox");
  const input = document.getElementById("count");

  button.addEventListener("click", function () {
    const count = parseInt(input.value);
    box.innerHTML = "";

    if (isNaN(count) || count <= 0) {
      box.innerHTML = "❌ Please enter a valid number";
      return;
    }

    let result = "";

    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * emojis.length);
      result += emojis[randomIndex] + " ";
    }

    box.innerHTML = result;
  });
});
