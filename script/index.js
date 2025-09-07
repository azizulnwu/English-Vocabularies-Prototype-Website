// Voice sound effect function
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

// synonyms implementation

const synonymsImplement = (arr) => {
  const newarr = arr.map((elem) => `<span class="btn">${elem}</span>`);
  return newarr.join("");
};

// spinner loading functionality

const loading = (isTrue) => {
  if (isTrue === true) {
    document.getElementById("loding").classList.remove("hidden");
    document.getElementById("load-word-contrainer").classList.add("hidden");
  } else {
    document.getElementById("loding").classList.add("hidden");
    document.getElementById("load-word-contrainer").classList.remove("hidden");
  }
};

// Display Lesson Selection

const dataLoad = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayData(json.data));
};
// display word section active class remove function
const removeActiveClass = () => {
  const lessonBtnClass = document.querySelectorAll(".lesson-btn");
  lessonBtnClass.forEach((btn) => btn.classList.remove("active"));
};

// display word section
const loadLevelWords = (id) => {
  loading(true);
  console.log(id);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  console.log(url);
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass(); //remove active class first
      const lessonBtn = document.getElementById(`lesson-btn-${id}`);
      console.log(lessonBtn);

      lessonBtn.classList.add("active"); //add active class click btn
      displayLevelWords(data.data);
    });
};

//word details load and display function
const wordDetailsLoad = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const data = await res.json();
  // console.log(data.data);
  wordDetailsShowing(data.data);
};

const wordDetailsShowing = (value) => {
  console.log(value);
  const wordDetailsContainer = document.getElementById(
    "word-details-container"
  );
  wordDetailsContainer.innerHTML = `
     <div>
      <h1 class="font-bold text-2xl">${
        value.word
      }(  <i class="fa-solid fa-microphone-lines"></i>   :${value.meaning})</h1>
      </div>
    <div>
      <h1 class="font-bold" class="font-bold">Meaning</h1>
      <p>${value.pronunciation}</p>
    </div>
    <div>
      <h1 class="font-bold">Example</h1>
      <p >${value.sentence}</p>
    </div>
    <div>
      <p class="mb-2 font-bold">সমার্থক শব্দ গুলো</p>
     <div>${synonymsImplement(value.synonyms)}</div>
    </div>`;
  document.getElementById("my-modal").showModal();
};
// Display word function
const displayLevelWords = (word) => {
  // console.log(word);
  const loadWordContrainer = document.getElementById("load-word-contrainer");
  loadWordContrainer.innerHTML = "";
  if (word.length === 0) {
    loadWordContrainer.innerHTML = `<div class="bg-slate-200 p-5 text-center col-span-full space-y-2">
    <img src="./assets/alert-error.png" alt="logo" class="text-center mx-auto">
  
        <p class="text-slate-400 font-family-bangla">এই <span>Lesson</span> এ এখনো কোন <span>Vocabulary</span> যুক্ত করা হয়নি।

        </p>
        <h2 class="text-xl font-bold font-family-bangla">নেক্সট <span>Lesson</span> এ যান</h2>
      </div>`;
    loading(false);
    return;
  }
  word.forEach((value) => {
    const wordDiv = document.createElement("div");

    wordDiv.innerHTML = `<div class="bg-white py-10  text-center rounded-lg shadow-sm px-8 space-y-2">
        <h1 class="font-bold text-2xl">${
          value.word ? value.word : "শব্দ পাউয়া জাই নি"
        }</h1>
        <p class="font-semibold">Meaning / Pronunsiation</p>
        <div class="font-family-bangla text-xl ">
          "${value.meaning ? value.meaning : "মিনিং পাউয়া জাই নি"} / ${
      value.pronunciation ? value.pronunciation : "pronunciation পাউয়া জাই নি"
    }"
          </div>
          <div class="flex justify-between items-center w-[90%] mx-auto mt-4">
            <button onclick="wordDetailsLoad(${
              value.id
            })" class="btn bg-slate-200 hover:bg-slate-300"><i class="fa-solid fa-circle-info"></i></button>
            <button onclick="pronounceWord('${
              value.word
            }')" class="btn bg-slate-200 hover:bg-slate-300""><i class="fa-solid fa-volume-high"></i></button>

          </div>
      </div>`;
    loadWordContrainer.appendChild(wordDiv);
  });
  loading(false);
};

// Display Lesson function
displayData = (value) => {
  //  1.get the contrainer
  const levelContrainer = document.getElementById("level-contrainer");
  levelContrainer.innerHTML = "";

  //  2.get into every lessone
  value.forEach((data) => {
    //  3.create Element
    const lessoneDiv = document.createElement("div");

    lessoneDiv.innerHTML = `
<button id="lesson-btn-${data.level_no}" onclick="loadLevelWords(${data.level_no})" href="#" class="btn btn-outline mx-1 lesson-btn"><i class="fa-solid fa-book-open"></i>Lesson-${data.level_no}</button>

`;
    //  4.append Element
    levelContrainer.appendChild(lessoneDiv);
  });
};

dataLoad();

const inputFieldButton = document.getElementById("input-field-button");

inputFieldButton.addEventListener("click", () => {
  removeActiveClass();
  const inputField = document.getElementById("input-field");
  const inputFieldValue = inputField.value.trim().toLowerCase();
  console.log(inputFieldValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      matchInputDataShowing(data.data);
    });

  const matchInputDataShowing = (word) => {
    const matchingWord = word.filter((value) =>
      value.word.toLowerCase().startsWith(inputFieldValue)
    );

    displayLevelWords(matchingWord);
    inputField.value = "";
  };
});
