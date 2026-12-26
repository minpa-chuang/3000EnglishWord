// 簡化版學習系統
class SimpleVocabularySystem {
    constructor() {
        console.log('初始化簡化版學習系統...');
        
        // 基本屬性
        this.currentIndex = 0;
        this.learnedWords = new Set();
        this.unknownWords = new Set();
        
        // 初始化
        this.init();
    }
    
    init() {
        // 檢查詞彙庫
        if (typeof vocabulary === 'undefined' || vocabulary.length === 0) {
            console.error('詞彙庫未載入或為空');
            return;
        }
        
        console.log('詞彙庫載入成功，共', vocabulary.length, '個單字');
        
        // 綁定事件
        this.bindEvents();
        
        // 顯示第一個單字
        this.showCurrentWord();
        
        console.log('系統初始化完成');
    }
    
    bindEvents() {
        // 模式切換按鈕
        const modeBtns = document.querySelectorAll('.mode-btn');
        modeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                console.log('切換模式:', btn.dataset.mode);
                this.switchMode(btn.dataset.mode);
            });
        });
        
        // 控制按鈕
        const flipBtn = document.getElementById('flip-btn');
        const knowBtn = document.getElementById('know-btn');
        const unknownBtn = document.getElementById('unknown-btn');
        const nextBtn = document.getElementById('next-btn');
        const audioBtn = document.getElementById('audio-btn');
        
        if (flipBtn) {
            flipBtn.addEventListener('click', () => {
                console.log('翻轉卡片');
                this.flipCard();
            });
        }
        
        if (knowBtn) {
            knowBtn.addEventListener('click', () => {
                console.log('標記為已知');
                this.markAsKnown();
            });
        }
        
        if (unknownBtn) {
            unknownBtn.addEventListener('click', () => {
                console.log('標記為未知');
                this.markAsUnknown();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                console.log('下一個單字');
                this.nextWord();
            });
        }
        
        if (audioBtn) {
            audioBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                console.log('播放語音');
                this.playAudio();
            });
        }
        
        // 卡片點擊翻轉
        const flashcard = document.getElementById('flashcard');
        if (flashcard) {
            flashcard.addEventListener('click', () => {
                console.log('點擊卡片翻轉');
                this.flipCard();
            });
        }
    }
    
    switchMode(mode) {
        console.log('切換到模式:', mode);
        
        // 更新按鈕狀態
        const modeBtns = document.querySelectorAll('.mode-btn');
        modeBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });
        
        // 更新內容顯示
        const modeContents = document.querySelectorAll('.mode-content');
        modeContents.forEach(content => {
            content.classList.toggle('active', content.id === `${mode}-mode`);
        });
        
        // 根據模式執行相應操作
        switch(mode) {
            case 'flashcard':
                this.showCurrentWord();
                break;
            case 'quiz':
                this.startQuiz();
                break;
            case 'review':
                this.showReview();
                break;
            case 'search':
                const searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.focus();
                break;
        }
    }
    
    showCurrentWord() {
        if (this.currentIndex >= vocabulary.length) {
            this.currentIndex = 0;
        }
        
        const word = vocabulary[this.currentIndex];
        console.log('顯示單字:', word.word);
        
        // 更新單字顯示
        const wordElement = document.getElementById('word');
        const phoneticElement = document.getElementById('phonetic');
        const definitionElement = document.getElementById('definition');
        const exampleElement = document.getElementById('example');
        const chineseElement = document.getElementById('chinese');
        
        if (wordElement) wordElement.textContent = word.word;
        if (phoneticElement) phoneticElement.textContent = word.phonetic;
        if (definitionElement) definitionElement.textContent = word.definition;
        if (exampleElement) exampleElement.textContent = word.example;
        if (chineseElement) chineseElement.textContent = word.chinese;
        
        // 重置卡片狀態
        const flashcard = document.getElementById('flashcard');
        if (flashcard) {
            flashcard.classList.remove('flipped');
            const cardBack = flashcard.querySelector('.card-back');
            if (cardBack) cardBack.classList.add('hidden');
        }
        
        // 更新統計
        this.updateStats();
    }
    
    flipCard() {
        const flashcard = document.getElementById('flashcard');
        if (!flashcard) return;
        
        flashcard.classList.toggle('flipped');
        const cardBack = flashcard.querySelector('.card-back');
        if (cardBack) {
            cardBack.classList.toggle('hidden');
        }
    }
    
    markAsKnown() {
        const word = vocabulary[this.currentIndex];
        this.learnedWords.add(word.word);
        this.unknownWords.delete(word.word);
        this.nextWord();
    }
    
    markAsUnknown() {
        const word = vocabulary[this.currentIndex];
        this.unknownWords.add(word.word);
        this.learnedWords.delete(word.word);
        this.nextWord();
    }
    
    nextWord() {
        this.currentIndex = (this.currentIndex + 1) % vocabulary.length;
        this.showCurrentWord();
    }
    
    async playAudio() {
        const word = vocabulary[this.currentIndex];
        
        try {
            // 嘗試線上語音
            const audio = new Audio();
            const encodedText = encodeURIComponent(word.word);
            audio.src = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
            
            audio.onloadeddata = () => {
                audio.play();
                console.log('線上語音播放成功');
            };
            
            audio.onerror = () => {
                console.log('線上語音失敗，使用本地語音');
                this.playLocalAudio(word.word);
            };
        } catch (error) {
            console.log('使用本地語音');
            this.playLocalAudio(word.word);
        }
    }
    
    playLocalAudio(text) {
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US';
            utterance.rate = 0.8;
            speechSynthesis.speak(utterance);
            console.log('本地語音播放:', text);
        } else {
            console.log('瀏覽器不支援語音合成');
        }
    }
    
    startQuiz() {
        console.log('開始測驗模式');
        // 簡化的測驗功能
        const quizQuestion = document.getElementById('quiz-question');
        const quizOptions = document.getElementById('quiz-options');
        
        if (!quizQuestion || !quizOptions) return;
        
        const randomWord = vocabulary[Math.floor(Math.random() * vocabulary.length)];
        quizQuestion.textContent = `"${randomWord.word}" 的中文意思是？`;
        
        // 生成選項
        const options = [randomWord.chinese];
        while (options.length < 4) {
            const randomOption = vocabulary[Math.floor(Math.random() * vocabulary.length)];
            if (!options.includes(randomOption.chinese)) {
                options.push(randomOption.chinese);
            }
        }
        
        // 打亂選項
        options.sort(() => Math.random() - 0.5);
        
        // 顯示選項
        quizOptions.innerHTML = '';
        options.forEach(option => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => {
                console.log('選擇答案:', option);
                this.checkQuizAnswer(option, randomWord.chinese);
            });
            quizOptions.appendChild(optionElement);
        });
    }
    
    checkQuizAnswer(selected, correct) {
        const quizResult = document.getElementById('quiz-result');
        if (!quizResult) return;
        
        if (selected === correct) {
            quizResult.textContent = '正確！';
            quizResult.style.color = '#4CAF50';
        } else {
            quizResult.textContent = `錯誤！正確答案是：${correct}`;
            quizResult.style.color = '#f44336';
        }
        
        // 顯示下一題按鈕
        const quizNext = document.getElementById('quiz-next');
        if (quizNext) {
            quizNext.classList.remove('hidden');
            quizNext.onclick = () => {
                quizResult.textContent = '';
                quizNext.classList.add('hidden');
                this.startQuiz();
            };
        }
    }
    
    showReview() {
        console.log('顯示複習模式');
        const reviewList = document.getElementById('review-list');
        if (!reviewList) return;
        
        reviewList.innerHTML = '';
        
        if (this.unknownWords.size === 0) {
            reviewList.innerHTML = '<p style="text-align: center; color: #666;">沒有需要複習的單字！</p>';
            return;
        }
        
        this.unknownWords.forEach(wordText => {
            const word = vocabulary.find(w => w.word === wordText);
            if (word) {
                const reviewItem = document.createElement('div');
                reviewItem.className = 'review-item';
                reviewItem.innerHTML = `
                    <div class="review-word">${word.word} ${word.phonetic}</div>
                    <div class="review-meaning">${word.chinese} - ${word.definition}</div>
                `;
                reviewList.appendChild(reviewItem);
            }
        });
    }
    
    updateStats() {
        const progressBar = document.getElementById('progress');
        const learnedCount = document.getElementById('learned');
        
        if (progressBar) {
            const progress = (this.learnedWords.size / vocabulary.length) * 100;
            progressBar.style.width = `${progress}%`;
        }
        
        if (learnedCount) {
            learnedCount.textContent = this.learnedWords.size;
        }
    }
}

// 初始化簡化版系統
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM 載入完成');
    
    // 等待一小段時間確保所有資源載入
    setTimeout(() => {
        try {
            window.simpleApp = new SimpleVocabularySystem();
        } catch (error) {
            console.error('系統初始化失敗:', error);
        }
    }, 100);
});