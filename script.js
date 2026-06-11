// ======================
// NAVEGAÇÃO ENTRE TELAS
// ======================

const homeScreen = document.getElementById("home");
const charactersScreen = document.getElementById("charactersScreen");

document
.getElementById("exploreBtn")
.addEventListener("click", () => {

    homeScreen.classList.remove("active");

    setTimeout(() => {
        charactersScreen.classList.add("active");
    }, 200);

});

function goHome(){

    charactersScreen.classList.remove("active");

    setTimeout(() => {
        homeScreen.classList.add("active");
    }, 200);

}

// ======================
// IR PARA PÁGINA DE VÍDEOS / DESENHOS
// ======================

function goToVideos() {

    // aqui você será redirecionado para a página que você vai criar
    window.location.href = "videos.html";

}

// ======================
// DADOS DOS PERSONAGENS
// ======================

const characters = {

    kitty: {

        name: "Hello Kitty",

        image: "img/Hellokitty.jpg",

        info: `
        <div class="info-card">
            <h3>Aniversário</h3>
            <p>1 de novembro.</p>
        </div>

        <div class="info-card">
            <h3>Nome completo</h3>
            <p>Kitty White.</p>
        </div>

        <div class="info-card">
            <h3>Personalidade</h3>
            <p>
            Gentil, amigável, alegre e sempre pronta para ajudar os amigos.
            </p>
        </div>

        <div class="info-card">
            <h3>Comida favorita</h3>
            <p>Torta de maçã feita por sua mãe.</p>
        </div>

        <div class="info-card">
            <h3>Família</h3>
            <p>
            George White (pai),
            Mary White (mãe)
            e Mimmy White (irmã gêmea).
            </p>
        </div>

        <div class="info-card">
            <h3>Curiosidades</h3>
            <p>
            Mora em Londres, gosta de cozinhar,
            desenhar e fazer novos amigos.
            </p>
        </div>
        `
    },

    kuromi: {

        name: "Kuromi",

        image: "img/kuromi2.png",

        info: `
        <div class="info-card">
            <h3>Personalidade</h3>
            <p>
            Travessa, confiante e cheia de atitude.
            Apesar da aparência rebelde,
            possui um lado muito divertido.
            </p>
        </div>

        <div class="info-card">
            <h3>Cor favorita</h3>
            <p>Roxo e preto.</p>
        </div>

        <div class="info-card">
            <h3>Passatempos</h3>
            <p>
            Escrever em seu diário,
            ouvir música e colecionar objetos.
            </p>
        </div>

        <div class="info-card">
            <h3>Curiosidades</h3>
            <p>
            É uma das personagens mais populares
            da Sanrio e rival amigável da My Melody.
            </p>
        </div>
        `
    },

    melody: {

        name: "My Melody",

        image: "img/mymelody3.png",

        info: `
        <div class="info-card">
            <h3>Aniversário</h3>
            <p>18 de janeiro.</p>
        </div>

        <div class="info-card">
            <h3>Personalidade</h3>
            <p>
            Muito gentil, educada,
            carinhosa e atenciosa.
            </p>
        </div>

        <div class="info-card">
            <h3>Comida favorita</h3>
            <p>Bolo de amêndoas.</p>
        </div>

        <div class="info-card">
            <h3>Curiosidades</h3>
            <p>
            Seu capuz rosa foi feito por sua avó.
            Ela adora assar doces.
            </p>
        </div>
        `
    },

    cinnamoroll: {

        name: "Cinnamoroll",

        image: "img/cinamonroll.png",

        info: `
        <div class="info-card">
            <h3>Personalidade</h3>
            <p>
            Tímido, doce,
            gentil e muito amigável.
            </p>
        </div>

        <div class="info-card">
            <h3>Característica especial</h3>
            <p>
            Suas grandes orelhas permitem voar.
            </p>
        </div>

        <div class="info-card">
            <h3>Origem</h3>
            <p>
            Veio do céu e foi encontrado
            próximo ao Café Cinnamon.
            </p>
        </div>

        <div class="info-card">
            <h3>Curiosidades</h3>
            <p>
            Frequentemente aparece voando
            entre as nuvens.
            </p>
        </div>
        `
    },

    purin: {

        name: "Pompompurin.png",

        image: "img/pompomrurin.png",

        info: `
        <div class="info-card">
            <h3>Personalidade</h3>
            <p>
            Calmo, amigável
            e muito relaxado.
            </p>
        </div>

        <div class="info-card">
            <h3>Comida favorita</h3>
            <p>Pudim.</p>
        </div>

        <div class="info-card">
            <h3>Passatempo favorito</h3>
            <p>Tirar cochilos e passear.</p>
        </div>

        <div class="info-card">
            <h3>Curiosidades</h3>
            <p>
            Seu símbolo mais famoso
            é sua boina marrom.
            </p>
        </div>
        `
    },

    keroppi: {

        name: "Keroppi",

        image: "img/keropi.png",

        info: `
        <div class="info-card">
            <h3>Personalidade</h3>
            <p>
            Energético,
            aventureiro e otimista.
            </p>
        </div>

        <div class="info-card">
            <h3>Casa</h3>
            <p>Donut Pond.</p>
        </div>

        <div class="info-card">
            <h3>Hobbies</h3>
            <p>
            Nadar, brincar
            e viver aventuras.
            </p>
        </div>

        <div class="info-card">
            <h3>Curiosidades</h3>
            <p>
            É um dos personagens clássicos
            mais conhecidos da Sanrio.
            </p>
        </div>
        `
    },

    badtzmaru: {

        name: "Bad Badtz-Maru",

        image: "img/badtzmaru.png",

        info: `
        <div class="info-card">
            <h3>Personalidade</h3>
            <p>
            Irônico, travesso,
            divertido e cheio de atitude.
            </p>
        </div>

        <div class="info-card">
            <h3>Cor favorita</h3>
            <p>Preto e branco.</p>
        </div>

        <div class="info-card">
            <h3>Passatempos</h3>
            <p>
            Andar de skate,
            fazer brincadeiras
            e se divertir com os amigos.
            </p>
        </div>

        <div class="info-card">
            <h3>Curiosidades</h3>
            <p>
            É um pinguim famoso da Sanrio,
            conhecido por sua personalidade rebelde
            e engraçada.
            </p>
        </div>
        `
    }

};

// ======================
// ABRIR PERSONAGEM
// ======================

function showCharacter(id){

    const modal =
    document.getElementById("characterModal");

    const image =
    document.getElementById("characterImage");

    const name =
    document.getElementById("characterName");

    const info =
    document.getElementById("characterInfo");

    image.src = characters[id].image;
    image.alt = characters[id].name;

    name.textContent =
    characters[id].name;

    info.innerHTML =
    characters[id].info;

    const cores = {

        kitty:"#ff75af",
        kuromi:"#b57cff",
        melody:"#ff9fc7",
        cinnamoroll:"#8bd7ff",
        purin:"#ffd36b",
        keroppi:"#8cff8c",
        badtzmaru:"#c0c0c0"

    };

    const modalContent =
    document.querySelector(".modal-content");

    modalContent.style.border =
    `4px solid ${cores[id]}`;

    modalContent.style.boxShadow =
    `0 0 40px ${cores[id]},
     0 0 80px ${cores[id]}66`;

    modal.style.display = "flex";

    image.style.animation = "none";
    name.style.animation = "none";

    setTimeout(() => {

        image.style.animation =
        "characterEntrance .8s ease, floatCharacter 3s ease-in-out infinite";

        name.style.animation =
        "nameGlow 2s infinite alternate";

    },10);

}


// ======================
// FECHAR MODAL
// ======================

function closeModal(){

    document.getElementById(
        "characterModal"
    ).style.display = "none";

}

// ======================
// FECHA AO CLICAR FORA
// ======================

window.addEventListener("click", (event) => {

    const modal =
    document.getElementById("characterModal");

    if(event.target === modal){

        closeModal();

    }

});

// ======================
// EFEITO DE CLIQUE
// ======================

function efeitoClique(elemento) {

    elemento.classList.add("clicked");

    setTimeout(() => {

        elemento.classList.remove("clicked");

    }, 300);

}

// ======================
// BOTÃO EXPLORAR
// ======================

document
.getElementById("exploreBtn")
.addEventListener("click", function () {

    efeitoClique(this);

});

// ======================
// BOTÃO VOLTAR
// ======================

document
.querySelector(".back-button")
.addEventListener("click", function () {

    efeitoClique(this);

});

// ======================
// CARDS DOS PERSONAGENS
// ======================

document
.querySelectorAll(".character-card")
.forEach(card => {

    card.addEventListener("click", function () {

        efeitoClique(this);

    });

});
// ======================
// FUMAÇA ROSA DO MOUSE
// ======================

document.addEventListener("mousemove", (e) => {

    for(let i = 0; i < 3; i++){

        const glitter =
        document.createElement("div");

        glitter.classList.add("smoke");

        glitter.style.left =
        (e.clientX + (Math.random()*30-15))
        + "px";

        glitter.style.top =
        (e.clientY + (Math.random()*30-15))
        + "px";

        document.body.appendChild(glitter);

        setTimeout(() => {

            glitter.remove();

        }, 120);

    }

});

// ======================
// EFEITO VINHETA NO CLIQUE
// ======================

function criarRipple(event){

    const elemento = event.currentTarget;

    const ripple =
    document.createElement("span");

    ripple.classList.add("ripple");

    const rect =
    elemento.getBoundingClientRect();

    const tamanho =
    Math.max(rect.width, rect.height);

    ripple.style.width =
    tamanho + "px";

    ripple.style.height =
    tamanho + "px";

    ripple.style.left =
    (event.clientX - rect.left - tamanho/2)
    + "px";

    ripple.style.top =
    (event.clientY - rect.top - tamanho/2)
    + "px";

    elemento.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 800);
}

// adiciona em todos os elementos

document
.querySelectorAll(
".main-button, .back-button, .character-card"
)
.forEach(item => {

    item.addEventListener(
        "click",
        criarRipple
    );

});
// ======================
// QUIZ HELLO KITTY
// ======================

const quizQuestions = [
{
    question: "Qual é o nome completo da Hello Kitty?",
    answers: [
        "Kitty White",
        "Kitty Pink",
        "Kitty Sanrio"
    ],
    correct: 0
},
{
    question: "Quem é a rival amigável da My Melody?",
    answers: [
        "Hello Kitty",
        "Kuromi",
        "Keroppi"
    ],
    correct: 1
},
{
    question: "Qual personagem consegue voar usando as orelhas?",
    answers: [
        "Pompompurin",
        "Keroppi",
        "Cinnamoroll"
    ],
    correct: 2
},
{
    question: "Qual é a comida favorita da Hello Kitty?",
    answers: [
        "Pudim",
        "Torta de maçã",
        "Bolo de chocolate"
    ],
    correct: 1
},
{
    question: "Qual personagem é um sapinho?",
    answers: [
        "Keroppi",
        "Kuromi",
        "Badtz-Maru"
    ],
    correct: 0
},
{
    question: "Qual personagem usa uma boina marrom?",
    answers: [
        "Pompompurin",
        "Hello Kitty",
        "My Melody"
    ],
    correct: 0
}
];

let currentQuestion = 0;
let quizScore = 0;

function openQuiz(){

    document
    .querySelectorAll(".screen")
    .forEach(screen => {

        screen.classList.remove("active");

    });

    document
    .getElementById("quizScreen")
    .classList.add("active");

    currentQuestion = 0;
    quizScore = 0;

    document.getElementById("quizContainer").innerHTML = `
        <h3 id="question"></h3>
        <div id="answers"></div>
        <p id="score"></p>
    `;

    showQuestion();

}

function showQuestion(){

    const pergunta =
    quizQuestions[currentQuestion];

    document.getElementById(
        "question"
    ).textContent =
    pergunta.question;

    const answersDiv =
    document.getElementById(
        "answers"
    );

    answersDiv.innerHTML = "";

    pergunta.answers.forEach(
        (answer,index) => {

        const btn =
        document.createElement(
            "button"
        );

        btn.className =
        "main-button";

        btn.style.margin =
        "8px";

        btn.textContent =
        answer;

        btn.onclick = () =>
        checkAnswer(index);

        answersDiv.appendChild(btn);

    });

    document.getElementById(
        "score"
    ).textContent =
    `Pontuação: ${quizScore}`;

}

function checkAnswer(selected){

    const correta =
    quizQuestions[
        currentQuestion
    ].correct;

    if(selected === correta){

        quizScore++;

        alert("Resposta correta!");

    }else{

        alert("Resposta incorreta!");

    }

    currentQuestion++;

    if(
        currentQuestion <
        quizQuestions.length
    ){

        showQuestion();

    }else{

        finishQuiz();

    }

}

function finishQuiz(){

    let mensagem = "";

    if(quizScore === 6){

        mensagem =
        "Parabéns! Você conhece muito bem o universo Hello Kitty.";

    }else if(quizScore >= 4){

        mensagem =
        "Muito bem! Você conhece bastante os personagens.";

    }else{

        mensagem =
        "Continue explorando os personagens para aprender mais.";

    }

    document.getElementById(
        "quizContainer"
    ).innerHTML = `

        <h2>Quiz Finalizado</h2>

        <p>
            Você acertou
            ${quizScore}
            de
            ${quizQuestions.length}
            perguntas.
        </p>

        <p>${mensagem}</p>

        <button
            class="main-button"
            onclick="openQuiz()">

            Jogar Novamente

        </button>

    `;

}

function backToCharacters(){

    document
    .querySelectorAll(".screen")
    .forEach(screen => {

        screen.classList.remove("active");

    });

    document
    .getElementById(
        "charactersScreen"
    )
    .classList.add("active");

}