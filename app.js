class VocabularyLearningSystem {
    constructor() {
        console.log('初始化學習系統...');
        this.currentWordIndex = 0;
        this.learnedWords = new Set();
        this.unknownWords = new Set();
        this.correctAnswers = 0;
        this.totalQuestions = 0;
        this.currentMode = 'flashcard';
        
        this.initializeElements();
        this.bindEvents();
        this.loadProgress();
        this.showWord();
        this.updateStats();
        this.checkAudioCapabilities();
        console.log('學習系統初始化完成！');
    }

    initializeElements() {
        // 模式按鈕
        this.modeBtns = document.querySelectorAll('.mode-btn');
        this.modeContents = document.querySelectorAll('.mode-content');
        
        // 單字卡元素
        this.flashcard = document.getElementById('flashcard');
        this.wordElement = document.getElementById('word');
        this.phoneticElement = document.getElementById('phonetic');
        this.definitionElement = document.getElementById('definition');
        this.exampleElement = document.getElementById('example');
        this.chineseElement = document.getElementById('chinese');
        this.audioBtn = document.getElementById('audio-btn');
        this.audioVisualizer = document.getElementById('audio-visualizer');
        
        // 控制按鈕
        this.flipBtn = document.getElementById('flip-btn');
        this.knowBtn = document.getElementById('know-btn');
        this.unknownBtn = document.getElementById('unknown-btn');
        this.nextBtn = document.getElementById('next-btn');
        
        // 測驗元素
        this.quizQuestion = document.getElementById('quiz-question');
        this.quizOptions = document.getElementById('quiz-options');
        this.quizResult = document.getElementById('quiz-result');
        this.quizNext = document.getElementById('quiz-next');
        
        // 統計元素
        this.progressBar = document.getElementById('progress');
        this.learnedCount = document.getElementById('learned');
        this.accuracyElement = document.getElementById('accuracy');
        this.audioStatus = document.getElementById('audio-status');
        
        // 搜尋元素
        this.searchInput = document.getElementById('search-input');
        this.searchResults = document.getElementById('search-results');
        
        // 複習元素
        this.reviewList = document.getElementById('review-list');
    }

    bindEvents() {
        // 模式切換
        if (this.modeBtns) {
            this.modeBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    this.switchMode(btn.dataset.mode);
                });
            });
        }

        // 單字卡事件
        if (this.flashcard) {
            this.flashcard.addEventListener('click', () => this.flipCard());
        }
        if (this.flipBtn) {
            this.flipBtn.addEventListener('click', () => this.flipCard());
        }
        if (this.knowBtn) {
            this.knowBtn.addEventListener('click', () => this.markAsKnown());
        }
        if (this.unknownBtn) {
            this.unknownBtn.addEventListener('click', () => this.markAsUnknown());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextWord());
        }
        if (this.audioBtn) {
            this.audioBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.playAudio();
            });
        }

        // 測驗事件
        if (this.quizNext) {
            this.quizNext.addEventListener('click', () => this.nextQuiz());
        }

        // 搜尋事件
        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.searchWords());
        }

        // 鍵盤快捷鍵
        document.addEventListener('keydown', (e) => {
            if (this.currentMode === 'flashcard') {
                switch(e.key) {
                    case ' ':
                        e.preventDefault();
                        this.flipCard();
                        break;
                    case '1':
                        this.markAsKnown();
                        break;
                    case '2':
                        this.markAsUnknown();
                        break;
                    case 'ArrowRight':
                        this.nextWord();
                        break;
                }
            }
        });
    }

    switchMode(mode) {
        this.currentMode = mode;
        
        // 更新按鈕狀態
        this.modeBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });
        
        // 更新內容顯示
        this.modeContents.forEach(content => {
            content.classList.toggle('active', content.id === `${mode}-mode`);
        });
        
        // 初始化對應模式
        switch(mode) {
            case 'flashcard':
                this.showWord();
                break;
            case 'quiz':
                this.startQuiz();
                break;
            case 'review':
                this.showReview();
                break;
            case 'search':
                this.searchInput.focus();
                break;
        }
    }

    showWord() {
        if (this.currentWordIndex >= vocabulary.length) {
            this.currentWordIndex = 0;
        }
        
        const word = vocabulary[this.currentWordIndex];
        console.log('顯示單字:', word.word);
        
        // 檢查元素是否存在
        if (this.wordElement) {
            this.typeWriter(this.wordElement, word.word, 100);
        }
        if (this.phoneticElement) {
            this.phoneticElement.textContent = word.phonetic;
        }
        if (this.definitionElement) {
            this.definitionElement.textContent = word.definition;
        }
        if (this.exampleElement) {
            this.exampleElement.textContent = word.example;
        }
        if (this.chineseElement) {
            this.chineseElement.textContent = word.chinese;
        }
        
        // 更新難度指示器
        this.updateDifficultyIndicator(word.level);
        
        // 重置卡片狀態
        if (this.flashcard) {
            this.flashcard.classList.remove('flipped');
            const cardBack = this.flashcard.querySelector('.card-back');
            if (cardBack) {
                cardBack.classList.add('hidden');
            }
        }
        
        // 重置音頻視覺化器
        const visualizer = document.getElementById('audio-visualizer');
        if (visualizer) {
            visualizer.classList.remove('active');
        }
    }

    typeWriter(element, text, speed = 100) {
        if (!element || !text) return;
        
        element.textContent = '';
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }

    flipCard() {
        this.flashcard.classList.toggle('flipped');
        const cardBack = this.flashcard.querySelector('.card-back');
        cardBack.classList.toggle('hidden');
    }

    markAsKnown() {
        const word = vocabulary[this.currentWordIndex];
        this.learnedWords.add(word.word);
        this.unknownWords.delete(word.word);
        this.saveProgress();
        this.updateStats();
        this.nextWord();
    }

    markAsUnknown() {
        const word = vocabulary[this.currentWordIndex];
        this.unknownWords.add(word.word);
        this.learnedWords.delete(word.word);
        this.saveProgress();
        this.updateStats();
        this.nextWord();
    }

    nextWord() {
        this.currentWordIndex = (this.currentWordIndex + 1) % vocabulary.length;
        this.showWord();
    }

    async playAudio() {
        const word = vocabulary[this.currentWordIndex];
        
        // 更新狀態為播放中
        this.updateAudioStatus('playing', '播放中...');
        
        // 顯示語音播放動畫
        this.showAudioAnimation();
        
        try {
            // 優先使用線上語音服務 (Google Text-to-Speech)
            await this.playOnlineAudio(word.word);
            this.updateAudioStatus('online', '線上語音');
        } catch (error) {
            console.log('線上語音服務不可用，使用本地語音合成');
            // 備用：使用本地 Web Speech API
            this.playLocalAudio(word.word);
            this.updateAudioStatus('offline', '本地語音');
        }
    }

    async playOnlineAudio(text) {
        return new Promise((resolve, reject) => {
            // 使用 Google Translate TTS API (免費但有限制)
            const audio = new Audio();
            const encodedText = encodeURIComponent(text);
            audio.src = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
            
            audio.onloadeddata = () => {
                audio.play();
                resolve();
            };
            
            audio.onerror = () => {
                reject(new Error('線上語音服務失敗'));
            };
            
            // 設定超時
            setTimeout(() => {
                reject(new Error('語音載入超時'));
            }, 3000);
        });
    }

    playLocalAudio(text) {
        if ('speechSynthesis' in window) {
            // 停止之前的語音
            speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US';
            utterance.rate = 0.8;
            utterance.pitch = 1.0;
            utterance.volume = 1.0;
            
            // 嘗試使用更好的語音
            const voices = speechSynthesis.getVoices();
            const englishVoice = voices.find(voice => 
                voice.lang.startsWith('en') && voice.name.includes('Google')
            ) || voices.find(voice => voice.lang.startsWith('en'));
            
            if (englishVoice) {
                utterance.voice = englishVoice;
            }
            
            speechSynthesis.speak(utterance);
        }
    }

    showAudioAnimation() {
        const audioBtn = this.audioBtn;
        const visualizer = document.getElementById('audio-visualizer');
        
        // 按鈕動畫
        audioBtn.style.transform = 'scale(1.1)';
        audioBtn.style.background = 'rgba(255, 225, 53, 0.3)';
        audioBtn.style.borderColor = '#FFE135';
        
        // 顯示音頻視覺化器
        if (visualizer) {
            visualizer.classList.add('active');
        }
        
        // 創建音波擴散效果
        const ripple = document.createElement('div');
        ripple.className = 'audio-ripple';
        ripple.style.position = 'absolute';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        audioBtn.parentNode.style.position = 'relative';
        audioBtn.parentNode.appendChild(ripple);
        
        // 重置動畫
        setTimeout(() => {
            audioBtn.style.transform = 'scale(1)';
            audioBtn.style.background = 'rgba(255,255,255,0.2)';
            audioBtn.style.borderColor = 'rgba(255,255,255,0.3)';
            
            if (visualizer) {
                visualizer.classList.remove('active');
            }
            
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 2000);
    }

    startQuiz() {
        this.generateQuizQuestion();
    }

    generateQuizQuestion() {
        const randomIndex = Math.floor(Math.random() * vocabulary.length);
        const correctWord = vocabulary[randomIndex];
        
        this.quizQuestion.textContent = `"${correctWord.word}" 的中文意思是？`;
        
        // 生成選項
        const options = [correctWord.chinese];
        while (options.length < 4) {
            const randomWord = vocabulary[Math.floor(Math.random() * vocabulary.length)];
            if (!options.includes(randomWord.chinese)) {
                options.push(randomWord.chinese);
            }
        }
        
        // 打亂選項順序
        options.sort(() => Math.random() - 0.5);
        
        // 生成選項HTML
        this.quizOptions.innerHTML = '';
        options.forEach(option => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => {
                this.checkAnswer(option, correctWord.chinese);
            });
            this.quizOptions.appendChild(optionElement);
        });
        
        this.quizResult.textContent = '';
        this.quizNext.classList.add('hidden');
    }

    checkAnswer(selectedAnswer, correctAnswer) {
        this.totalQuestions++;
        const options = this.quizOptions.querySelectorAll('.quiz-option');
        
        options.forEach(option => {
            option.style.pointerEvents = 'none';
            if (option.textContent === correctAnswer) {
                option.classList.add('correct');
            } else if (option.textContent === selectedAnswer && selectedAnswer !== correctAnswer) {
                option.classList.add('incorrect');
            }
        });
        
        if (selectedAnswer === correctAnswer) {
            this.correctAnswers++;
            this.quizResult.textContent = '正確！';
            this.quizResult.style.color = '#4CAF50';
        } else {
            this.quizResult.textContent = '錯誤！';
            this.quizResult.style.color = '#f44336';
        }
        
        this.updateStats();
        this.quizNext.classList.remove('hidden');
    }

    nextQuiz() {
        this.generateQuizQuestion();
    }

    showReview() {
        this.reviewList.innerHTML = '';
        
        if (this.unknownWords.size === 0) {
            this.reviewList.innerHTML = '<p style="text-align: center; color: #666;">沒有需要複習的單字！</p>';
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
                this.reviewList.appendChild(reviewItem);
            }
        });
    }

    searchWords() {
        const query = this.searchInput.value.toLowerCase().trim();
        this.searchResults.innerHTML = '';
        
        if (query.length < 2) return;
        
        const results = vocabulary.filter(word => 
            word.word.toLowerCase().includes(query) ||
            word.chinese.includes(query) ||
            word.definition.toLowerCase().includes(query)
        );
        
        results.slice(0, 10).forEach(word => {
            const resultElement = document.createElement('div');
            resultElement.className = 'search-result';
            resultElement.innerHTML = `
                <div class="search-word">${word.word}</div>
                <div class="search-phonetic">${word.phonetic}</div>
                <div class="search-definition">${word.definition}</div>
                <div class="search-chinese">${word.chinese}</div>
            `;
            this.searchResults.appendChild(resultElement);
        });
        
        if (results.length === 0) {
            this.searchResults.innerHTML = '<p style="text-align: center; color: #666;">找不到相關單字</p>';
        }
    }

    updateStats() {
        const progress = (this.learnedWords.size / vocabulary.length) * 100;
        this.progressBar.style.width = `${progress}%`;
        this.learnedCount.textContent = this.learnedWords.size;
        
        const accuracy = this.totalQuestions > 0 ? 
            Math.round((this.correctAnswers / this.totalQuestions) * 100) : 0;
        this.accuracyElement.textContent = `${accuracy}%`;
    }

    saveProgress() {
        const progress = {
            learnedWords: Array.from(this.learnedWords),
            unknownWords: Array.from(this.unknownWords),
            correctAnswers: this.correctAnswers,
            totalQuestions: this.totalQuestions,
            currentWordIndex: this.currentWordIndex
        };
        localStorage.setItem('vocabularyProgress', JSON.stringify(progress));
    }

    loadProgress() {
        const saved = localStorage.getItem('vocabularyProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            this.learnedWords = new Set(progress.learnedWords || []);
            this.unknownWords = new Set(progress.unknownWords || []);
            this.correctAnswers = progress.correctAnswers || 0;
            this.totalQuestions = progress.totalQuestions || 0;
            this.currentWordIndex = progress.currentWordIndex || 0;
        }
    }
    checkAudioCapabilities() {
        // 檢查網路連線狀態
        if (navigator.onLine) {
            this.updateAudioStatus('online', '線上語音');
        } else {
            this.updateAudioStatus('offline', '本地語音');
        }
        
        // 監聽網路狀態變化
        window.addEventListener('online', () => {
            this.updateAudioStatus('online', '線上語音');
        });
        
        window.addEventListener('offline', () => {
            this.updateAudioStatus('offline', '本地語音');
        });
    }

    updateAudioStatus(status, text) {
        if (!this.audioStatus) return;
        
        const statusIcon = this.audioStatus.querySelector('.status-icon');
        const statusText = this.audioStatus.querySelector('.status-text');
        
        // 移除所有狀態類別
        this.audioStatus.classList.remove('online', 'offline', 'playing');
        
        // 添加新狀態
        this.audioStatus.classList.add(status);
        
        // 更新圖示和文字
        switch(status) {
            case 'online':
                statusIcon.textContent = '🌐';
                break;
            case 'offline':
                statusIcon.textContent = '📱';
                break;
            case 'playing':
                statusIcon.textContent = '🔊';
                break;
        }
        
        statusText.textContent = text;
    }

    updateDifficultyIndicator(level) {
        const indicator = document.getElementById('difficulty-indicator');
        const text = document.getElementById('difficulty-text');
        const stars = document.getElementById('difficulty-stars');
        
        if (!indicator) return;
        
        // 移除所有難度類別
        indicator.classList.remove('basic', 'intermediate', 'advanced');
        
        let levelText = '';
        let starCount = 1;
        
        switch(level) {
            case 'basic':
                levelText = '基礎';
                starCount = 1;
                indicator.classList.add('basic');
                break;
            case 'intermediate':
                levelText = '中級';
                starCount = 2;
                indicator.classList.add('intermediate');
                break;
            case 'advanced':
                levelText = '高級';
                starCount = 3;
                indicator.classList.add('advanced');
                break;
            default:
                levelText = '基礎';
                starCount = 1;
                indicator.classList.add('basic');
        }
        
        text.textContent = levelText;
        
        // 更新星星數量
        stars.innerHTML = '';
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('span');
            star.className = 'star';
            star.textContent = '⭐';
            stars.appendChild(star);
        }
    }
}


// 初始化應用程式
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM 載入完成，開始初始化...');
    
    // 檢查詞彙庫是否載入
    if (typeof vocabulary === 'undefined') {
        console.error('詞彙庫未載入！請確保 vocabulary.js 已正確載入。');
        return;
    }
    
    console.log('詞彙庫載入成功，共', vocabulary.length, '個單字');
    
    try {
        const app = new VocabularyLearningSystem();
        console.log('應用程式初始化成功');
        
        // 將應用程式實例掛載到全域，方便調試
        window.vocabularyApp = app;
    } catch (error) {
        console.error('應用程式初始化失敗:', error);
    }
});