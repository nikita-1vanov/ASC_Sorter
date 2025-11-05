document.getElementById("sort-button").addEventListener("click", function () {
  const input = document.getElementById("fruits-input").value;
  const fruitItems = [];
  const regex = /([^,;]+)([,;])?/g;
  let match;

  while ((match = regex.exec(input)) !== null) {
    const fruit = match[1].trim();
    const separator = match[2] || ",";

    if (fruit.length > 0) {
      fruitItems.push({
        fruit: fruit,
        separator: separator,
      });
    }
  }

  fruitItems.sort((a, b) => a.fruit.localeCompare(b.fruit));

  const resultModal = document.getElementById("result-modal");
  const sortedText = document.getElementById("sorted-text");

  if (fruitItems.length > 0) {
    let resultText = "";
    for (let i = 0; i < fruitItems.length; i++) {
      resultText += fruitItems[i].fruit;
      if (i < fruitItems.length - 1) {
        resultText += fruitItems[i].separator + "\n";
      }
    }

    sortedText.textContent = resultText;
    resultModal.style.display = "block";
  } else {
    sortedText.textContent = "Список пуст";
    resultModal.style.display = "block";
  }
});

document.getElementById("clear-button").addEventListener("click", function () {
  document.getElementById("fruits-input").value = "";
  document.getElementById("result-modal").style.display = "none";
  const copyButton = document.getElementById("copy-button");
  copyButton.textContent = "Копировать";
  copyButton.classList.remove("copied");
});

document.getElementById("copy-button").addEventListener("click", function () {
  const sortedText = document.getElementById("sorted-text").textContent;
  const copyButton = document.getElementById("copy-button");

  navigator.clipboard
    .writeText(sortedText)
    .then(() => {
      copyButton.textContent = "Скопировано!";
      copyButton.classList.add("copied");

      setTimeout(() => {
        copyButton.textContent = "Копировать";
        copyButton.classList.remove("copied");
      }, 2000);
    })
    .catch((err) => {
      console.error("Ошибка при копировании: ", err);
      alert("Не удалось скопировать текст");
    });
});
