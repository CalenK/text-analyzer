function isEmpty() {
  for (let i=0; i < arguments.length; i++) {
    if (argument[i].trim().length === 0) {
      return true;
    }
  }
  return false;
}

function wordCounter(text) {
  if (isEmpty(text)) {
    return 0;
  }
  let wordCount = 0;
  const textArray = text.split(" ");
  textArray.forEach(function(element) {
    if (!Number(element)) {
      wordCount++;
    }
  });
  return wordCount;
}

function numberOfOccurrencesInText(word, text) {
  if (isEmpty(word)) {
    return 0;
  }
  const textArray = text.split(" ");
  let wordCount = 0;
  textArray.forEach(function(element) {
    if (element.toLowerCase().includes(word.toLowerCase())) {
      wordCount++;
    }
  });
  return wordCount;
}

function boldPassage(word, text) {
  if (isEmpty(word) || isEmpty(text)) {
    return null;
  }
  const p = document.createElement("p");
  let textArray = text.split(" ");
  textArray.forEach(function(element, index) {
    const indexOfWord = element.indexOf(word);
    if (indexOfWord > -1) {
      const endIndex = word.length;
      const sub = element.substring(indexOfWord, endIndex);
      const bold = document.createElement("strong");
      bold.append(sub);
      p.append(bold);
      p.append(element.substring(endIndex));
    } else {
      p.append(element);
    }
    if (index != (textArray.length - 1)) {
      p.append(" ");
    }
  });  
  return p;
}

function offensiveWording(word, text) {
  if (isEmpty(word)) {
    return 0;
  }
  const textArray = text.split(" ");
  let wordCount = 0;
  textArray.forEach(function(element) {
    if (element.remove().includes(word.remove())) {
      wordCount--;
    }
  });
  return wordCount;
}

function handleFormSubmission(event) {
  event.preventDefault();
  const passage = document.getElementById("text-passage").value;
  const word = document.getElementById("word").value;
  const wordCount = wordCounter(passage);
  const occurrencesOfWord = numberOfOccurrencesInText(word, passage);
  document.getElementById("total-count").innerText = wordCount;
  document.getElementById("selected-count").innerText = occurrencesOfWord;
  let boldedPassage = boldPassage(word, passage);
  if (boldedPassage) {
    document.querySelector("div#bolded-passage").append(boldedPassage);
  } else {
    document.querySelector("div#bolded-passage").innerText = null;
  }
}

window.addEventListener("load", function() {
  document.querySelector("form#word-container").addEventListener("submit", handleFormSubmission);
});