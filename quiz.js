const questions = [
  // **Easy Questions**
  {
    question: "Ano ang utos tungkol sa pakikipagkapuwa-tao?",
    options: ["Ibully ang iyong kapuwa", "Ibigin mo ang iyong kapuwa na gaya ng iyong sarili", "Iwasan ang iyong kapuwa", "Pagtawanan ang iyong kapuwa"],
    correct: 1
  },
  {
    question: "Paano natin maipapakita ang pag-ibig sa ating kapuwa?",
    options: ["Iwasan sila", "Gawin ninyo sa inyong kapuwa ang ibig ninyong gawin nila sa inyo", "Pagsabihan sila ng masama", "Pagtawanan sila"],
    correct: 1
  },
  {
    question: "Ano ang katumbas ng gawin natin sa ating kapuwa ang ibig nilang gawin sa atin?",
    options: ["Iwasan sila", "Gumawa tayo ng mabuti para sa lahat ng tao", "Manakit sa kanila", "Magbigay ng regalo sa kanila"],
    correct: 1
  },
  {
    question: "Ano naman ang hindi gagawin ng umiibig sa kaniyang kapuwa?",
    options: ["Gumagawa ng mabuti", "Gumagawa ng masama kaninuman", "Tumutulong sa kapwa", "Laging nagpatawad"],
    correct: 1
  },
  {
    question: "Ano ang halimbawa ng masamang ginagawa ng iba sa kanilang kapuwa?",
    options: ["Pagbibigay ng tulong", "Bullying", "Pag-share ng kabutihan", "Pagbibigay ng regalo"],
    correct: 1
  },
  {
    question: "Ilan sa bawat tatlong kabataan ang nagdaranas ng bullying?",
    options: ["Isa sa bawat dalawa", "Isa sa bawat lima", "Isa sa bawat tatlo", "Isa sa bawat sampu"],
    correct: 2
  },
  {
    question: "Ano ang mga epekto ng bullying sa kabataan?",
    options: ["Kasiyahan at tagumpay", "Takot, kalungkutan, at kawalan ng sigla", "Pagtaas ng pakikisalamuha", "Pagbuti ng kalusugan"],
    correct: 1
  },
  {
    question: "Ano ang marapat gawin kung tayo ay binu-bully online?",
    options: ["Makipag-argumento", "Mag-post ng mas maraming komento", "Iwasang makipagsagutan online", "I-ignore ito"],
    correct: 2
  },
  {
    question: "Ano ang pinakamabuting gawin kung ikaw ay binu-bully sa paaralan?",
    options: ["Magsalita laban sa bully", "Iwasan ang bully at magkasama sa mga kaibigan", "Sumama sa bullying", "I-ignore ang bully"],
    correct: 1
  },
  {
    question: "Ano ang dapat gawin kung hindi na makaiwas sa bully?",
    options: ["Sabihan siya nang masama", "Sabihan siya nang mahinahon na tumigil at humingi ng tulong", "Magtawa sa kanya", "Sumali sa bullying"],
    correct: 1
  },

  // **Average Questions**
  {
    question: "Ano ang pinakamainam na paraan upang harapin ang bullying online?",
    options: ["Makipag-argumento", "I-report ang insidente sa mga awtoridad", "I-block ang bully at i-report sa awtoridad", "I-ignore ito"],
    correct: 2
  },
  {
    question: "Ano ang pangunahing layunin ng paggawa ng mabuti sa iba?",
    options: ["Para makakuha ng pabor", "Para magdulot ng hidwaan", "Para maging mas mabuting tao", "Para makontrol ang iba"],
    correct: 2
  },
  {
    question: "Paano nakakaapekto ang bullying sa kalusugan ng isip ng isang tao?",
    options: ["Nagdudulot ng tiwala sa sarili at saya", "Nagdudulot ng takot, kalungkutan, at depresyon", "Nagdudulot ng higit na pakikisalamuha", "Nagdudulot ng mas mataas na enerhiya"],
    correct: 1
  },
  {
    question: "Sino ang dapat hingan ng tulong kapag binu-bully?",
    options: ["Mga kaibigan", "Mga estranghero online", "Ang mga magulang", "Mga kaaway"],
    correct: 2
  },
  {
    question: "Ano ang sinasabi ng Biblia tungkol sa pakikitungo natin sa iba?",
    options: ["Laging magsalita ng masama tungkol sa iba", "Ibigin ang iba gaya ng ating sarili", "Iwasan ang iba sa oras ng labanan", "Pagtawanan ang iba sa kanilang kahinaan"],
    correct: 1
  },
  {
    question: "Ano ang pinakamainam na paraan upang makaiwas sa bullying?",
    options: ["Makipag-talo sa bully", "Manatili sa parehong lugar ng bully", "Maging kasama ang mga kaibigan o matatandang tao", "Iwasan ang lahat"],
    correct: 2
  },
  {
    question: "Ano ang isang pangmatagalang epekto ng bullying sa kabataan?",
    options: ["Pagkawala ng tiwala sa sarili", "Pagtaas ng katalinuhan", "Pagbuti ng kalusugan", "Pagkakaroon ng lakas"],
    correct: 0
  },
  {
    question: "Ano ang payo sa atin ng Biblia kapag tayo ay binu-bully o pinupuna ng iba?",
    options: ["Huwag magpatalo at lumaban", "Magtiwala sa Diyos para sa katarungan", "I-ignore ang lahat", "Maghiganti"],
    correct: 1
  },
  {
    question: "Sino ang higit na nagmamalasakit at nagmamahal sa atin kaysa sa ibang tao?",
    options: ["Mga kaibigan", "Mga guro", "Ang ating mga magulang", "Mga kapatid"],
    correct: 2
  },
  {
    question: "Ano ang dapat gawin kung tayo ay binu-bully at hindi makaiwas sa mga ito?",
    options: ["Mag-salita ng masama sa bully", "Sabihin nang mahinahon na tumigil at humingi ng tulong", "Tumawa at magpatawa", "Sumali sa bullying"],
    correct: 1
  },

  // **Difficult Questions**
  {
    question: "Ayon sa dokumento, ano ang pangunahing dahilan ng bullying?",
    options: ["Kawalan ng tamang pangangalaga", "Pag-nanais ng kapangyarihan at kontrol", "Personal na hindi pagkakasunduan", "Problema sa pamilya"],
    correct: 1
  },
  {
    question: "Ano ang dapat gawin kung ang online bullying ay tumindi?",
    options: ["Makipagsagutan sa bully", "I-report ito sa mga awtoridad", "I-block ang bully at i-report ito sa mga awtoridad", "I-ignore ito"],
    correct: 2
  },
  {
    question: "Anong talata sa Biblia ang nagsasabi ng kung paano tayo dapat makipagkapwa-tao?",
    options: ["Roma 5:3-4", "Mateo 19:19", "Genesis 3:16", "Lucas 6:31"],
    correct: 1
  },
  {
    question: "Ano ang isa sa mga epekto ng bullying sa mental na kalusugan ng kabataan?",
    options: ["Pagtaas ng tiwala sa sarili", "Pagkawala ng tiwala sa kapwa at mga matatanda", "Pagkakaroon ng lakas sa katawan", "Pagpapabuti ng mga kakayahang panlipunan"],
    correct: 1
  },
  {
    question: "Ano ang payo sa atin ng dokumento ukol sa paano magtugon sa bullying sa paaralan?",
    options: ["Makipag-argumento sa bully", "Iwasan ang mga lugar kung saan nangyayari ang bullying at manatili sa kasama ang mga kaibigan o nakatatanda", "I-report agad sa lahat ng tao", "Sumali sa bully upang hindi maging target"],
    correct: 1
  },
  {
    question: "Ano ang ipinangako sa atin sa Awit 51:7-8 kung tayo ay dumaranas ng bullying o paghihirap?",
    options: ["Pangako ng kayamanan", "Pagprotekta at katarungan mula sa Diyos", "Tagumpay laban sa mga kaaway", "Agarang pag-ginhawa sa sakit"],
    correct: 1
  },
  {
    question: "Ano ang papel ng mga magulang sa paggabay sa atin sa mga sitwasyon ng bullying?",
    options: ["I-ignore ang ating mga problema", "Magbigay ng gabay at payo batay sa mga turo", "Parusahan tayo dahil sa pagbibiktima", "Payuhan tayo na lumaban"],
    correct: 1
  },
  {
    question: "Paano natin dapat tratuhin ang iba kung tayo ay umiibig sa kanila, ayon sa mga turo ng dokumento?",
    options: ["Kritikal sa kanila kapag kinakailangan", "Gawin ang mabuti para sa lahat ng tao, kahit mahirap", "Iwasan sila kapag may hidwaan", "Sundan sila sa lahat ng kanilang ginagawa"],
    correct: 1
  },
  {
    question: "Ano ang itinuturo sa atin ng dokumento bilang pangunahing pinagkukunan ng tulong at proteksyon sa oras ng bullying?",
    options: ["Mga kaibigan at mga kamag-anak", "Ang ating panloob na lakas", "Ang ating pananampalataya sa Diyos", "Mga guro at tagapayo"],
    correct: 2
  },
  {
    question: "Anong partikular na talata ang nagpapayo sa atin na huwag matakot kapag tayo ay dumaranas ng bullying o hindi pagkakapantay-pantay?",
    options: ["Awit 23:4", "Isaias 51:7-8", "Roma 13:10", "Mateo 7:12"],
    correct: 1
  }
];

let currentQuestionIndex = 0;

function loadQuestion() {
  const questionContainer = document.getElementById('question');
  const optionsContainer = document.getElementById('options');
  const resultContainer = document.getElementById('result');
  const nextButton = document.getElementById('next');

  const question = questions[currentQuestionIndex];
  questionContainer.textContent = question.question;

  optionsContainer.innerHTML = '';
  question.options.forEach((option, index) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.classList.add('option');
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.onclick = () => checkAnswer(index);
    li.appendChild(button);
    optionsContainer.appendChild(li);
  });

  nextButton.style.display = 'none';
  resultContainer.textContent = '';
}

function checkAnswer(selectedIndex) {
  const question = questions[currentQuestionIndex];
  const resultContainer = document.getElementById('result');
  const nextButton = document.getElementById('next');

  if (selectedIndex === question.correct) {
    resultContainer.textContent = 'Tama! Ang sagot ay: ' + question.options[selectedIndex];
  } else {
    resultContainer.textContent = 'Mali. Subukan ulit.';
  }

  nextButton.style.display = 'block';
}

document.getElementById('next').onclick = function () {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    document.getElementById('quiz-container').innerHTML = '<h1>Natapos mo na ang quiz!</h1>';
  }
};

loadQuestion();
