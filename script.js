$(document).ready(function() {
    const wordDictionary = [
        { word: "Hello", translation: "Привіт" },
        { word: "Goodbye", translation: "До побачення" },
        { word: "Thank you", translation: "Дякую" },
        { word: "Please", translation: "Будь ласка" },
        { word: "Yes", translation: "Так" },
        { word: "No", translation: "Ні" },
        { word: "Water", translation: "Вода" },
        { word: "Food", translation: "Їжа" },
        { word: "House", translation: "Будинок" },
        { word: "Family", translation: "Сім'я" },
        { word: "Friend", translation: "Друг" },
        { word: "Time", translation: "Час" },
        { word: "Day", translation: "День" },
        { word: "Night", translation: "Ніч" },
        { word: "Book", translation: "Книга" },
        { word: "School", translation: "Школа" },
        { word: "Teacher", translation: "Вчитель" },
        { word: "Student", translation: "Учень" },
        { word: "City", translation: "Місто" },
        { word: "Country", translation: "Країна" },
        { word: "Language", translation: "Мова" },
        { word: "Work", translation: "Робота" },
        { word: "Love", translation: "Любов" },
        { word: "Happy", translation: "Щасливий" },
        { word: "Sad", translation: "Сумний" }
    ];
    
    let currentWords = [];
    let currentIndex = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let totalWords = 15;
    
    function initApp() {
        const difficulty = $("#difficulty").val();
        
        switch(difficulty) {
            case "easy":
                totalWords = 10;
                break;
            case "medium":
                totalWords = 15;
                break;
            case "hard":
                totalWords = 20;
                break;
        }
        
        currentWords = getRandomWords(wordDictionary, totalWords);
        currentIndex = 0;
        correctCount = 0;
        incorrectCount = 0;
        
        updateProgress();
        showCurrentWord();
        $("#results-modal").hide();
    }
    
    function getRandomWords(dictionary, count) {
        const shuffled = dictionary.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
    
    function showCurrentWord() {
        const currentWord = currentWords[currentIndex];
        $("#current-word").text(currentWord.word);
        $("#correct-translation").text(currentWord.translation);
        $("#translation-input").val("");
        $("#result").text("").removeClass("correct incorrect");
        $(".card").removeClass("flipped");
    }
    
    function updateProgress() {
        $("#current-step").text(currentIndex + 1);
        $("#correct-count").text(correctCount);
        $("#incorrect-count").text(incorrectCount);
    }
    
    function checkTranslation() {
        const userTranslation = $("#translation-input").val().trim().toLowerCase();
        const correctTranslation = currentWords[currentIndex].translation.toLowerCase();
        
        if (userTranslation == "") {
            alert("Будь ласка, введіть переклад!");
            return;
        }
        
        $(".card").addClass("flipped");
        
        if (userTranslation == correctTranslation) {
            $("#result").text("Правильно!").addClass("correct");
            correctCount++;
        } else {
            $("#result").text(`Неправильно! Правильно: ${currentWords[currentIndex].translation}`).addClass("incorrect");
            incorrectCount++;
        }
        
        updateProgress();
    }
    
    function nextWord() {
        if (!$(".card").hasClass("flipped")) {
            alert("Спочатку перевірте поточне слово!");
            return;
        }
        
        currentIndex++;
        
        if (currentIndex < currentWords.length) {
            showCurrentWord();
        } else {
            showResults();
        }
    }
    
    function showResults() {
        const percentage = (correctCount / totalWords) * 100;
        let knowledgeLevel = "";
        let levelClass = "";
        
        if (percentage >= 90) {
            knowledgeLevel = "Відмінно";
            levelClass = "excellent";
        } else if (percentage >= 70) {
            knowledgeLevel = "Добре";
            levelClass = "good";
        } else if (percentage >= 50) {
            knowledgeLevel = "Задовільно";
            levelClass = "average";
        } else {
            knowledgeLevel = "Потрібно покращити";
            levelClass = "poor";
        }
        
        $("#final-correct").text(correctCount);
        $("#total-words").text(totalWords);
        $("#knowledge-level").text(`Рівень: ${knowledgeLevel}`).attr("class", `level ${levelClass}`);
        $("#results-modal").show();
    }
    
    $("#check-btn").click(checkTranslation);
    $("#next-btn").click(nextWord);
    $("#restart-btn").click(initApp);
    $("#close-modal").click(function() {
        $("#results-modal").hide();
        initApp();
    });
    $(".card").click(function() {
        if (!$(".card").hasClass("flipped")) {
            checkTranslation();
        }
    });
    $("#translation-input").keypress(function(e) {
        if (e.which == 13) {
            checkTranslation();
        }
    });
    
    $("#difficulty").change(function() {
        initApp();
    });
    
    initApp();
});