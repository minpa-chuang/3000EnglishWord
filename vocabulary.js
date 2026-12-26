// 牛津3000核心單字資料庫（示例數據）
const vocabulary = [
    {
        word: "abandon",
        phonetic: "/əˈbændən/",
        definition: "to leave somebody/something completely",
        example: "The baby was abandoned by his parents.",
        chinese: "放棄；遺棄",
        level: "intermediate"
    },
    {
        word: "ability",
        phonetic: "/əˈbɪləti/",
        definition: "the fact that somebody/something is able to do something",
        example: "She has the ability to speak three languages.",
        chinese: "能力；才能",
        level: "basic"
    },
    {
        word: "able",
        phonetic: "/ˈeɪbl/",
        definition: "having the skill, intelligence, opportunity, etc. needed to do something",
        example: "Will you be able to come to the meeting?",
        chinese: "能夠的；有能力的",
        level: "basic"
    },
    {
        word: "about",
        phonetic: "/əˈbaʊt/",
        definition: "on the subject of somebody/something",
        example: "Tell me about your trip to London.",
        chinese: "關於；大約",
        level: "basic"
    },
    {
        word: "above",
        phonetic: "/əˈbʌv/",
        definition: "at or to a higher place or position than somebody/something",
        example: "The plane flew above the clouds.",
        chinese: "在...上面；超過",
        level: "basic"
    },
    {
        word: "abroad",
        phonetic: "/əˈbrɔːd/",
        definition: "in or to a foreign country",
        example: "She's studying abroad this year.",
        chinese: "在國外；到國外",
        level: "intermediate"
    },
    {
        word: "absence",
        phonetic: "/ˈæbsəns/",
        definition: "the fact of somebody being away from a place",
        example: "His absence from work was noticed.",
        chinese: "缺席；不在",
        level: "intermediate"
    },
    {
        word: "absolute",
        phonetic: "/ˈæbsəluːt/",
        definition: "complete and total",
        example: "The party was an absolute disaster.",
        chinese: "絕對的；完全的",
        level: "intermediate"
    },
    {
        word: "absolutely",
        phonetic: "/ˈæbsəluːtli/",
        definition: "completely; totally",
        example: "You're absolutely right!",
        chinese: "絕對地；完全地",
        level: "intermediate"
    },
    {
        word: "absorb",
        phonetic: "/əbˈzɔːb/",
        definition: "to take in a liquid, gas or other substance",
        example: "Plants absorb carbon dioxide from the air.",
        chinese: "吸收；吸取",
        level: "intermediate"
    },
    {
        word: "abuse",
        phonetic: "/əˈbjuːs/",
        definition: "the use of something in a way that is wrong or harmful",
        example: "Drug abuse is a serious problem.",
        chinese: "濫用；虐待",
        level: "intermediate"
    },
    {
        word: "academic",
        phonetic: "/ˌækəˈdemɪk/",
        definition: "connected with education, especially studying in schools and universities",
        example: "She has excellent academic qualifications.",
        chinese: "學術的；學業的",
        level: "intermediate"
    },
    {
        word: "accept",
        phonetic: "/əkˈsept/",
        definition: "to take willingly something that is offered",
        example: "Please accept this gift.",
        chinese: "接受；同意",
        level: "basic"
    },
    {
        word: "access",
        phonetic: "/ˈækses/",
        definition: "the opportunity or right to use something",
        example: "Students have access to the library 24 hours a day.",
        chinese: "進入；使用權",
        level: "intermediate"
    },
    {
        word: "accident",
        phonetic: "/ˈæksɪdənt/",
        definition: "an unpleasant event that happens unexpectedly",
        example: "He was killed in a car accident.",
        chinese: "事故；意外",
        level: "basic"
    },
    {
        word: "accompany",
        phonetic: "/əˈkʌmpəni/",
        definition: "to travel or go somewhere with somebody",
        example: "Children must be accompanied by an adult.",
        chinese: "陪伴；伴隨",
        level: "intermediate"
    },
    {
        word: "according",
        phonetic: "/əˈkɔːdɪŋ/",
        definition: "as stated by somebody or shown by something",
        example: "According to the weather forecast, it will rain tomorrow.",
        chinese: "根據；按照",
        level: "intermediate"
    },
    {
        word: "account",
        phonetic: "/əˈkaʊnt/",
        definition: "an arrangement with a bank to keep money there",
        example: "I need to open a bank account.",
        chinese: "帳戶；解釋",
        level: "intermediate"
    },
    {
        word: "accurate",
        phonetic: "/ˈækjərət/",
        definition: "correct and true in every detail",
        example: "The report was accurate in every detail.",
        chinese: "準確的；精確的",
        level: "intermediate"
    },
    {
        word: "achieve",
        phonetic: "/əˈtʃiːv/",
        definition: "to succeed in reaching a particular goal",
        example: "She achieved her ambition of becoming a doctor.",
        chinese: "達成；實現",
        level: "intermediate"
    }
];

// 擴展詞彙庫到更多單字（這裡只是示例，實際應用中需要完整的3000個單字）
const extendedVocabulary = [
    ...vocabulary,
    // 可以繼續添加更多單字...
];

// 導出詞彙數據
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { vocabulary, extendedVocabulary };
}