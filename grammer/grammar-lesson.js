const topic = document.body.dataset.topic;
const showExercise = topic === "exercises";
window.appAuth?.onAuthStateChanged?.(() => {});

document.body.innerHTML = `
    <header class="topbar">
        <a class="brand" href="grammer.html"><span>&lt;</span>English<span>/&gt;</span></a>
        <a class="back-link" href="grammer.html"><i class="fa-solid fa-arrow-left"></i> All grammar lessons</a>
    </header>
    <main class="page lesson-page">
        <div class="lesson-header"><span class="level" id="lessonLevel"></span><span>Grammar lesson</span></div>
        <section class="lesson-panel" aria-labelledby="lessonTitle">
            <p class="eyebrow">Grammar lesson</p>
            <h1 id="lessonTitle"></h1>
            ${showExercise ? "" : `<p class="lesson-summary" id="lessonSummary"></p>
            <div class="grammar-block"><p class="grammar-label">Grammar rule</p><p class="formula" id="formula"></p></div>
            <div class="examples" id="examples"></div>`}
            <div class="course-topics" id="courseTopics"></div>
        </section>
        ${showExercise ? `<section class="practice-panel" aria-labelledby="practiceTitle">
            <div class="panel-title"><span id="practiceTitle"><i class="fa-solid fa-circle-question"></i> Exercises</span><span id="practiceCount"></span></div>
            <div id="practiceQuestions"></div>
            <form class="comment-form" id="commentForm">
                <label class="comment-label" for="commentInput">Your answer</label>
                <textarea class="comment-input" id="commentInput" placeholder="Write your own example..."></textarea>
                <button class="comment-button" type="submit">Post answer</button>
                <p class="comment-status" id="commentStatus" role="status"></p>
            </form>
        </section>` : ""}
        <section class="tip-panel"><div class="panel-title"><span><i class="fa-solid fa-lightbulb"></i> Daily tip</span></div><p id="tip"></p></section>
    </main>`;

const lessons = {
    "grammar-basics": { title: "Grammar Basics", level: "Beginner", summary: "រៀនអំពីមូលដ្ឋានសំខាន់ៗសម្រាប់ចាប់ផ្តើមបង្កើតប្រយោគអង់គ្លេស។", formula: "Subject + Verb + Object", examples: [["I read books.", "ខ្ញុំអានសៀវភៅ។"], ["She drinks water.", "នាងផឹកទឹក។"], ["They play games.", "ពួកគេលេងហ្គេម។"]], question: "She ___ a student.", options: ["am", "is", "are"], answer: "is", tip: "Most English sentences need a subject and a verb." },
    "parts-of-speech": { title: "Parts of Speech", level: "Beginner", summary: "ស្គាល់ប្រភេទពាក្យ៖ Noun, Pronoun, Verb, Adjective, Adverb, Preposition និង Conjunction។", formula: "Noun + Verb + Adjective", examples: [["The small cat runs quickly.", "ឆ្មាតូចរត់យ៉ាងលឿន។"], ["I and you are friends.", "ខ្ញុំ និងអ្នកជាមិត្ត។"], ["She sings beautifully.", "នាងច្រៀងយ៉ាងពិរោះ។"]], question: "In 'The boy runs', which word is the verb?", options: ["The", "boy", "runs"], answer: "runs", tip: "A verb shows an action or state." },
    "sentence-structure": { title: "Sentence Structure", level: "Beginner", summary: "រៀនរៀបចំ Subject, Verb និង Object ដើម្បីបង្កើតប្រយោគដែលមានន័យ។", formula: "Subject + Verb + Object", examples: [["Dara learns English.", "ដារារៀនភាសាអង់គ្លេស។"], ["My mother cooks rice.", "ម្តាយរបស់ខ្ញុំធ្វើបាយ។"], ["We watch a movie.", "ពួកយើងមើលភាពយន្ត។"]], question: "Choose the correct sentence.", options: ["Likes she music.", "She likes music.", "Music she likes."], answer: "She likes music.", tip: "Start with who or what, then add the action.", topics: [
        { title: "Lesson 1: Subject and Verb", rule: "The subject tells who or what the sentence is about, and the verb shows the action or state.", structure: "Subject + Verb", examples: "Birds fly. | The baby sleeps. | She is happy.", mistakes: "A complete sentence needs at least a subject and a verb." },
        { title: "Lesson 2: Subject, Verb, and Object", rule: "The object receives the action of the verb.", structure: "Subject + Verb + Object", examples: "I read books. | She cooks rice. | They play football.", mistakes: "Put the object after the verb in normal English word order." },
        { title: "Lesson 3: The Verb To Be", rule: "Use am, is, and are to connect the subject with a noun, place, or adjective.", structure: "Subject + am / is / are + complement", examples: "I am a student. | He is at home. | They are tired.", mistakes: "Match am, is, or are with the subject." },
        { title: "Lesson 4: Negative Sentences", rule: "Use not or do not / does not to say that something is not true or does not happen.", structure: "Subject + do / does not + base verb", examples: "I do not smoke. | She does not like coffee. | They are not late.", mistakes: "Use the base verb after does not: She does not like." },
        { title: "Lesson 5: Questions", rule: "Put a helping verb before the subject to form many English questions.", structure: "Do / Does + Subject + Verb? | Is / Are + Subject + ...?", examples: "Do you speak English? | Does he work here? | Are they ready?", mistakes: "Do not forget the helping verb or change the word order." },
        { title: "Lesson 6: Adjectives and Adverbs", rule: "Adjectives describe nouns, while adverbs describe verbs and explain how an action happens.", structure: "Adjective + Noun | Verb + Adverb", examples: "She is a careful driver. | She drives carefully.", mistakes: "Use an adverb to describe an action, not an adjective." },
        { title: "Lesson 7: Compound Sentences", rule: "Join two complete ideas with a coordinating conjunction such as and, but, or, or so.", structure: "Complete sentence + conjunction + complete sentence", examples: "I was tired, but I finished my work. | He studies and she works.", mistakes: "Use a comma before a conjunction when joining two complete sentences." },
        { title: "Lesson 8: Complex Sentences", rule: "A complex sentence combines a main clause with a dependent clause using words such as because, when, if, or although.", structure: "Main clause + subordinating conjunction + dependent clause", examples: "I stayed home because it was raining. | When she arrived, we started dinner.", mistakes: "A dependent clause cannot stand alone as a complete sentence." }
    ] },
    "questions-negatives": { title: "Questions & Negatives", level: "Beginner", summary: "រៀនបង្កើតប្រយោគសំណួរ និងប្រយោគបដិសេធ។", formula: "Do / Does + Subject + Verb? | Subject + do not / does not + Verb", examples: [["Do you like tea?", "តើអ្នកចូលចិត្តតែទេ?"], ["She does not play football.", "នាងមិនលេងបាល់ទាត់ទេ។"], ["Are they ready?", "តើពួកគេត្រៀមរួចហើយឬនៅ?"]], question: "___ you speak English?", options: ["Do", "Does", "Are"], answer: "Do", tip: "Use does with he, she, and it; use do with other subjects.", topics: [
        { title: "Lesson 1: Yes/No Questions with Do and Does", rule: "Use do or does before the subject to ask about present simple actions.", structure: "Do / Does + Subject + base verb?", examples: "Do you like tea? | Does she speak English?", mistakes: "Use does with he, she, and it, but keep the main verb in its base form." },
        { title: "Lesson 2: Questions with To Be", rule: "Move am, is, or are before the subject to form questions about people, places, or states.", structure: "Am / Is / Are + Subject + complement?", examples: "Are you ready? | Is he at home? | Am I late?", mistakes: "Do not use do or does with a main verb to be." },
        { title: "Lesson 3: WH-Questions", rule: "Use what, where, when, who, why, and how to ask for specific information.", structure: "WH-word + helping verb + Subject + Verb?", examples: "Where do you live? | Why does she study? | How do they travel?", mistakes: "Keep the helping verb before the subject in most WH-questions." },
        { title: "Lesson 4: Negative Sentences with Do Not", rule: "Use do not or does not to make present simple action sentences negative.", structure: "Subject + do not / does not + base verb", examples: "I do not understand. | He does not eat meat.", mistakes: "Do not add -s to the main verb after does not." },
        { title: "Lesson 5: Negative To Be", rule: "Add not after am, is, or are to make a sentence with to be negative.", structure: "Subject + am / is / are + not + complement", examples: "I am not tired. | She is not here. | We are not late.", mistakes: "Do not use do not with am, is, or are." },
        { title: "Lesson 6: Past Questions and Negatives", rule: "Use did for past simple questions and negatives, followed by the base verb.", structure: "Did + Subject + base verb? | Subject + did not + base verb", examples: "Did you go home? | They did not watch TV.", mistakes: "After did or did not, do not use the past form: Did you went is wrong." },
        { title: "Lesson 7: Short Answers", rule: "Short answers repeat the helping verb and use yes or no with the subject.", structure: "Yes, subject + helping verb. | No, subject + helping verb + not.", examples: "Do you work here? Yes, I do. | Is she ready? No, she is not.", mistakes: "Use the same helping verb from the question in the short answer." },
        { title: "Lesson 8: Negative Questions", rule: "Negative questions can show surprise, expectation, or a request for confirmation.", structure: "Don't / Doesn't + Subject + base verb? | Isn't / Aren't + Subject ...?", examples: "Don't you like music? | Isn't he your brother? | Doesn't she live here?", mistakes: "Use the correct auxiliary and base verb after don't or doesn't." }
    ] },
    articles: { title: "Articles: a, an, the", level: "Beginner", summary: "ប្រើ a, an និង the ឲ្យត្រឹមត្រូវមុន noun។", formula: "a + consonant sound | an + vowel sound | the + specific noun", examples: [["I have a book.", "ខ្ញុំមានសៀវភៅមួយក្បាល។"], ["She eats an apple.", "នាងញ៉ាំផ្លែប៉ោមមួយ។"], ["The book is interesting.", "សៀវភៅនោះគួរឲ្យចាប់អារម្មណ៍។"]], question: "He is ___ honest man.", options: ["a", "an", "the"], answer: "an", tip: "Choose by sound: an hour, but a university.", topics: [
        { title: "Lesson 1: What Are Articles?", rule: "Articles come before nouns and show whether a noun is general, specific, or one of many.", structure: "Article + noun", examples: "a book | an apple | the book", mistakes: "Do not use an article with every word; articles come before nouns or noun phrases." },
        { title: "Lesson 2: Using A", rule: "Use a before a singular countable noun that begins with a consonant sound and is not specific.", structure: "a + consonant sound", examples: "a car | a student | a university", mistakes: "Choose by sound, not only by spelling: a university begins with a /y/ sound." },
        { title: "Lesson 3: Using An", rule: "Use an before a singular countable noun that begins with a vowel sound.", structure: "an + vowel sound", examples: "an apple | an hour | an honest person", mistakes: "An hour is correct because the h is silent." },
        { title: "Lesson 4: Using The", rule: "Use the when the listener knows which person or thing you mean, or when something is unique.", structure: "the + specific noun", examples: "I saw a dog. The dog was friendly. | the sun", mistakes: "Use the for a specific noun, not for every singular noun." },
        { title: "Lesson 5: First and Later Mentions", rule: "Use a or an when introducing something for the first time, then use the when mentioning it again.", structure: "first mention: a / an | later mention: the", examples: "I bought a phone. The phone is new. | She saw an old house. The house was empty.", mistakes: "Do not use the before the first mention when the noun is not known." },
        { title: "Lesson 6: Articles with Plural and Uncountable Nouns", rule: "Use the for specific plural or uncountable nouns, and often use no article for general meanings.", structure: "the + specific plural / uncountable noun | no article + general noun", examples: "Books are useful. | The books on the table are mine. | Water is important.", mistakes: "Do not use a or an with plural or uncountable nouns." },
        { title: "Lesson 7: No Article", rule: "Use no article for many general plural nouns, uncountable nouns, languages, subjects, and meals.", structure: "General noun without an article", examples: "I like music. | She studies English. | We eat breakfast at seven.", mistakes: "Do not add the when speaking about something in general." },
        { title: "Lesson 8: Special Article Cases", rule: "Some names of places and institutions follow special rules, so learn their common article patterns.", structure: "the United States | Mount Everest | at school | go to bed", examples: "She lives in the United States. | They climbed Mount Everest. | The children are at school.", mistakes: "Learn whether a place name normally uses the or no article." }
    ] },
    prepositions: { title: "Prepositions", level: "Beginner", summary: "ប្រើ in, on, at, for និង to ដើម្បីបង្ហាញទីកន្លែង ពេលវេលា និងទិសដៅ។", formula: "in = inside / month | on = surface / day | at = exact time / place", examples: [["The keys are on the table.", "កូនសោនៅលើតុ។"], ["I wake up at six.", "ខ្ញុំភ្ញាក់នៅម៉ោងប្រាំមួយ។"], ["She lives in Phnom Penh.", "នាងរស់នៅភ្នំពេញ។"]], question: "The lesson starts ___ 8 o'clock.", options: ["in", "on", "at"], answer: "at", tip: "Use at for an exact time.", topics: [
        { title: "Lesson 1: Prepositions of Place", rule: "Use prepositions to show where a person or thing is located.", structure: "in = inside | on = surface | under / beside / behind = position", examples: "The keys are on the table. | The cat is under the chair. | She is in the room.", mistakes: "Choose the preposition based on the exact relationship between objects." },
        { title: "Lesson 2: In, On, and At for Time", rule: "Use in for longer periods, on for days and dates, and at for exact times.", structure: "in + month / year | on + day / date | at + exact time", examples: "in July | on Monday | at 8 o'clock", mistakes: "Say at night but in the morning, in the afternoon, and in the evening." },
        { title: "Lesson 3: Prepositions of Direction", rule: "Use direction prepositions to show movement from one place to another.", structure: "go / walk / travel + to / into / onto / from", examples: "She walked to school. | He went into the room. | They came from Phnom Penh.", mistakes: "Use into for movement inside, but in for a location." },
        { title: "Lesson 4: By, With, and About", rule: "Use by for a method or agent, with for a tool or companion, and about for a topic.", structure: "by + method / agent | with + tool / person | about + topic", examples: "I travel by bus. | She writes with a pen. | We talked about school.", mistakes: "Use by bus but with a car when talking about driving or riding in a specific vehicle." },
        { title: "Lesson 5: For and Since", rule: "Use for to show a period of time and since to show when a period began.", structure: "for + duration | since + starting point", examples: "I have lived here for two years. | She has worked here since 2024.", mistakes: "Do not use since with a duration such as two hours." },
        { title: "Lesson 6: Prepositions of Movement", rule: "Use through, across, along, over, and around to describe movement and routes.", structure: "move + through / across / along / over / around", examples: "We walked through the park. | He ran across the street. | They drove around the city.", mistakes: "Use across for moving from one side to the other and through for movement inside a space." },
        { title: "Lesson 7: Common Verb and Adjective Combinations", rule: "Some verbs and adjectives naturally use particular prepositions.", structure: "verb / adjective + fixed preposition", examples: "listen to music | wait for a friend | afraid of dogs | interested in art", mistakes: "Learn common combinations together instead of translating each preposition directly." },
        { title: "Lesson 8: Prepositions in Questions and Endings", rule: "A preposition can come before a question word or at the end of an informal question.", structure: "Preposition + whom / what? | Who / What + ... + preposition?", examples: "With whom did you go? | Who did you go with? | What are you looking at?", mistakes: "Do not remove a necessary preposition from the sentence." }
    ] },
    tenses: { title: "Tenses", level: "Beginner", summary: "រៀនកាលទាំង ១២ ក្នុងភាសាអង់គ្លេស ដើម្បីបង្ហាញពេលវេលា និងសកម្មភាពបានត្រឹមត្រូវ។", formula: "Present / Past / Future × Simple / Continuous / Perfect / Perfect Continuous", examples: [["I study English every day.", "ខ្ញុំរៀនភាសាអង់គ្លេសរាល់ថ្ងៃ។"], ["I am studying English now.", "ខ្ញុំកំពុងរៀនភាសាអង់គ្លេសឥឡូវនេះ។"], ["I will study English tomorrow.", "ខ្ញុំនឹងរៀនភាសាអង់គ្លេសថ្ងៃស្អែក។"]], question: "Yesterday, they ___ to the park.", options: ["go", "went", "will go"], answer: "went", tip: "Look for time words to help you choose the correct tense.", topics: [
        { title: "Lesson 1: Present Simple", rule: "Use the present simple for habits, routines, and facts.", structure: "Subject + base verb (add -s/-es with he, she, it)", examples: "I work every day. | She works at a bank.", mistakes: "Do not forget -s or -es with he, she, and it." },
        { title: "Lesson 2: Present Continuous", rule: "Use the present continuous for an action happening now or around now.", structure: "Subject + am / is / are + verb-ing", examples: "I am reading now. | They are playing outside.", mistakes: "Use the -ing form after am, is, or are." },
        { title: "Lesson 3: Present Perfect", rule: "Use the present perfect for a past action connected to the present or an unfinished time.", structure: "Subject + have / has + past participle", examples: "I have finished my work. | He has visited Siem Reap.", mistakes: "Use has with he, she, and it; use have with other subjects." },
        { title: "Lesson 4: Present Perfect Continuous", rule: "Use it for an action that started in the past and continues or has a present result.", structure: "Subject + have / has been + verb-ing", examples: "I have been studying for two hours. | She has been working since morning.", mistakes: "Use for with a period and since with a starting point." },
        { title: "Lesson 5: Past Simple", rule: "Use the past simple for a completed action at a finished time in the past.", structure: "Subject + past verb", examples: "We watched a film yesterday. | She went home early.", mistakes: "After did or did not, use the base verb." },
        { title: "Lesson 6: Past Continuous", rule: "Use the past continuous for an action in progress at a particular past time.", structure: "Subject + was / were + verb-ing", examples: "I was sleeping at ten. | They were studying when I called.", mistakes: "Use was with I, he, she, it and were with you, we, they." },
        { title: "Lesson 7: Past Perfect", rule: "Use the past perfect for an earlier action before another past action.", structure: "Subject + had + past participle", examples: "She had left before I arrived. | We had finished dinner.", mistakes: "Use had for every subject." },
        { title: "Lesson 8: Past Perfect Continuous", rule: "Use it to show how long an action continued before another past event.", structure: "Subject + had been + verb-ing", examples: "He had been waiting for an hour. | They had been working all day.", mistakes: "Do not replace had been with was for this meaning." },
        { title: "Lesson 9: Future Simple", rule: "Use will for predictions, promises, and decisions made at the moment of speaking.", structure: "Subject + will + base verb", examples: "I will help you. | It will rain tomorrow.", mistakes: "Use the base verb after will, never will goes." },
        { title: "Lesson 10: Future Continuous", rule: "Use the future continuous for an action that will be in progress at a future time.", structure: "Subject + will be + verb-ing", examples: "This time tomorrow, I will be flying. | She will be working at six.", mistakes: "Keep be between will and the -ing verb." },
        { title: "Lesson 11: Future Perfect", rule: "Use the future perfect for an action that will finish before a future time.", structure: "Subject + will have + past participle", examples: "I will have finished by Friday. | They will have arrived by noon.", mistakes: "Use have after will, not has." },
        { title: "Lesson 12: Future Perfect Continuous", rule: "Use it to show how long an action will have continued by a future time.", structure: "Subject + will have been + verb-ing", examples: "By June, I will have been learning English for a year. | He will have been working for eight hours.", mistakes: "Use been before the verb ending in -ing." }
    ] },
    "subject-verb-agreement": { title: "Subject & Verb Agreement", level: "Intermediate", summary: "Subject និង verb ត្រូវតែស្របគ្នាតាមចំនួន និងបុគ្គល។", formula: "He / She / It + verb-s | I / You / We / They + base verb", examples: [["The dog runs fast.", "ឆ្កែរត់លឿន។"], ["The dogs run fast.", "ឆ្កែជាច្រើនរត់លឿន។"], ["They work together.", "ពួកគេធ្វើការជាមួយគ្នា។"]], question: "The children ___ in the garden.", options: ["plays", "play", "playing"], answer: "play", tip: "A plural subject usually takes the base verb.", topics: [
        { title: "Lesson 1: Singular and Plural Subjects", rule: "A singular subject takes a singular verb, while a plural subject takes a plural verb in the present simple.", structure: "Singular subject + verb-s | Plural subject + base verb", examples: "The dog runs. | The dogs run. | My friend works.", mistakes: "Do not choose the verb by the noun closest to it; identify the true subject first." },
        { title: "Lesson 2: Agreement with Be", rule: "Choose am, is, or are according to the subject in the present, and was or were in the past.", structure: "I am | He / She / It is | You / We / They are", examples: "I am ready. | She is happy. | They are busy. | We were late.", mistakes: "Do not use is with plural subjects: They are, not They is." },
        { title: "Lesson 3: Agreement with Have and Do", rule: "Use has and does with he, she, and it, and have and do with I, you, we, and they.", structure: "He / She / It has / does | I / You / We / They have / do", examples: "He has a car. | They have time. | Does she work? | Do they agree?", mistakes: "Use the base verb after does: Does he like it?" },
        { title: "Lesson 4: Third-Person Singular Verbs", rule: "In the present simple, add -s, -es, or change y to -ies with he, she, and it.", structure: "he / she / it + verb-s / verb-es / verb-ies", examples: "She reads. | He watches. | It carries the box.", mistakes: "Do not add -s when the subject is I, you, we, or they." },
        { title: "Lesson 5: Compound Subjects with And", rule: "Two subjects joined by and usually take a plural verb.", structure: "Subject + and + subject + plural verb", examples: "Dara and Lina study together. | Tea and coffee are popular.", mistakes: "Do not use a singular verb with two separate subjects joined by and." },
        { title: "Lesson 6: Subjects with Or and Nor", rule: "With or, nor, either...or, and neither...nor, the verb usually agrees with the subject closest to it.", structure: "Subject + or / nor + subject + verb", examples: "Either the teacher or the students are ready. | Neither the students nor the teacher is late.", mistakes: "Check the subject nearest the verb when the subjects have different numbers." },
        { title: "Lesson 7: Indefinite Pronouns", rule: "Some indefinite pronouns are always singular, some are plural, and some depend on the noun after of.", structure: "Everyone / each / somebody + singular verb | many / few + plural verb", examples: "Everyone is welcome. | Each of the books is useful. | Many are missing.", mistakes: "Words such as everyone and each are singular even when they refer to many people." },
        { title: "Lesson 8: Collective and Tricky Nouns", rule: "Collective nouns and words such as news, mathematics, and police follow special agreement patterns.", structure: "group noun + singular verb | police / people + plural verb", examples: "The team is ready. | The news is surprising. | The police are investigating.", mistakes: "Learn whether the noun describes one group or many individual members." }
    ] },
    "modal-verbs": { title: "Modal Verbs", level: "Intermediate", summary: "ប្រើ can, could, should, must និង may ដើម្បីបង្ហាញសមត្ថភាព ដំបូន្មាន និងកាតព្វកិច្ច។", formula: "Subject + modal + base verb", examples: [["You should study.", "អ្នកគួររៀន។"], ["She can swim.", "នាងអាចហែលទឹកបាន។"], ["We must be careful.", "ពួកយើងត្រូវប្រុងប្រយ័ត្ន។"]], question: "You ___ wear a seat belt.", options: ["must", "can", "may"], answer: "must", tip: "Never add -s after a modal verb: He can go.", topics: [
        { title: "Lesson 1: Modal Verb Form", rule: "A modal verb comes before the base form of the main verb and does not change for the subject.", structure: "Subject + modal + base verb", examples: "I can swim. | She can swim. | They should study.", mistakes: "Never add -s, -ed, or -ing directly after a modal: He can go, not He can goes." },
        { title: "Lesson 2: Can for Ability and Permission", rule: "Use can to talk about present ability or informal permission.", structure: "Subject + can + base verb", examples: "She can speak English. | Can I use your pen? | You can sit here.", mistakes: "Use can with the base verb and not to can to for permission." },
        { title: "Lesson 3: Could for Past Ability and Polite Requests", rule: "Use could for general past ability and for polite requests.", structure: "Subject + could + base verb", examples: "I could swim at five. | Could you help me? | She could read when she was four.", mistakes: "Use could for general past ability, not usually for one successful event." },
        { title: "Lesson 4: May and Might for Possibility", rule: "Use may or might to show possibility; may can also express formal permission.", structure: "Subject + may / might + base verb", examples: "It may rain. | He might be late. | May I come in?", mistakes: "Do not use to after may or might: It might rain, not It might to rain." },
        { title: "Lesson 5: Must and Have To", rule: "Use must or have to for obligation, while must not means prohibition.", structure: "Subject + must / have to + base verb", examples: "You must wear a helmet. | I have to leave early. | You must not touch this.", mistakes: "Must not means it is forbidden; do not confuse it with do not have to, which means no obligation." },
        { title: "Lesson 6: Should for Advice", rule: "Use should to give advice or say what is a good idea.", structure: "Subject + should + base verb", examples: "You should rest. | We should check the answer. | Should I call her?", mistakes: "Use the base verb after should and do not use to: You should go." },
        { title: "Lesson 7: Will and Would", rule: "Use will for future decisions and promises, and would for polite requests, preferences, or imagined situations.", structure: "Subject + will / would + base verb", examples: "I will help you. | Would you like some tea? | I would travel if I had time.", mistakes: "Use would for a polite request, not could in every situation." },
        { title: "Lesson 8: Modal Negatives and Questions", rule: "Put not after a modal for negatives and put the modal before the subject for questions.", structure: "Subject + modal + not + verb | Modal + subject + verb?", examples: "She cannot drive. | You should not worry. | Can they join us?", mistakes: "Do not use do or does with a modal: Can you help? not Do can you help?" }
    ] },
    "common-mistakes": { title: "Common Grammar Mistakes", level: "Advanced", summary: "ស្គាល់កំហុស grammar ដែលគេជួបញឹកញាប់ និងវិធីកែឲ្យបានត្រឹមត្រូវ។", formula: "Check subject + verb + tense + word order", examples: [["Correct: She doesn't like it.", "ត្រឹមត្រូវ៖ នាងមិនចូលចិត្តវាទេ។"], ["Correct: I went home.", "ត្រឹមត្រូវ៖ ខ្ញុំបានទៅផ្ទះ។"], ["Correct: He has two books.", "ត្រឹមត្រូវ៖ គាត់មានសៀវភៅពីរក្បាល។"]], question: "Choose the correct sentence.", options: ["He don't like tea.", "He doesn't like tea.", "He doesn't likes tea."], answer: "He doesn't like tea.", tip: "After does not, use the base verb.", topics: [
        { title: "Lesson 1: Subject-Verb Mistakes", rule: "The verb must agree with the subject in person and number.", structure: "He / She / It + verb-s | I / You / We / They + base verb", examples: "She works here. | They work here. | The dog runs fast.", mistakes: "Do not say She work or They works in the present simple." },
        { title: "Lesson 2: Tense Mistakes", rule: "Choose a tense that matches the time of the action and the time expression.", structure: "past time + past verb | present routine + present verb", examples: "I went yesterday. | She works every day. | They will arrive tomorrow.", mistakes: "Do not use the present verb with finished past time words such as yesterday." },
        { title: "Lesson 3: Do, Does, and Did Mistakes", rule: "After do, does, or did, use the base form of the main verb.", structure: "do / does / did + base verb", examples: "Does he like tea? | She did not go home.", mistakes: "Avoid Does he likes or did not went." },
        { title: "Lesson 4: Articles and Noun Mistakes", rule: "Use articles and noun forms correctly with singular, plural, and uncountable nouns.", structure: "a / an + singular countable noun | plural / uncountable noun", examples: "a book | some books | some water | the information", mistakes: "Do not use a or an with plural or uncountable nouns." },
        { title: "Lesson 5: Preposition Mistakes", rule: "Many time, place, and verb expressions require a specific preposition.", structure: "at + time | on + day | in + month / place", examples: "at 7 o'clock | on Monday | in Phnom Penh | listen to music", mistakes: "Learn fixed combinations such as interested in and good at." },
        { title: "Lesson 6: Word Order Mistakes", rule: "English usually follows a clear subject, verb, and object order.", structure: "Subject + Verb + Object", examples: "She likes music. | Where do you live? | I do not understand.", mistakes: "Do not translate word order directly from another language." },
        { title: "Lesson 7: Adjective and Adverb Mistakes", rule: "Use adjectives to describe nouns and adverbs to describe actions.", structure: "adjective + noun | verb + adverb", examples: "a careful driver | She drives carefully.", mistakes: "Do not use an adjective after an action verb when an adverb is needed." },
        { title: "Lesson 8: Pronoun Mistakes", rule: "Choose subject, object, and possessive pronouns according to their role in the sentence.", structure: "subject: I / he | object: me / him | possessive: my / his", examples: "She helped me. | This is his book. | They invited us.", mistakes: "Do not say him book; use his book." }
    ] },
    "daily-tips": { title: "Daily Grammar Tips", level: "Advanced", summary: "គន្លឹះខ្លីៗប្រចាំថ្ងៃ ដើម្បីអនុវត្ត grammar ឲ្យបានល្អជាបន្តបន្ទាប់។", formula: "Read + Notice + Practice + Review", examples: [["I write one sentence every day.", "ខ្ញុំសរសេរមួយប្រយោគរាល់ថ្ងៃ។"], ["She checks her verbs.", "នាងពិនិត្យ verb របស់នាង។"], ["We review before sleeping.", "ពួកយើងមើលមេរៀនឡើងវិញមុនគេង។"]], question: "Which habit helps improve grammar?", options: ["Practice every day", "Never read", "Skip examples"], answer: "Practice every day", tip: "Write one new sentence each day and check its verb.", topics: [
        { title: "Lesson 1: Read a Little Every Day", rule: "Regular reading helps you notice natural grammar, vocabulary, and sentence patterns.", structure: "Read + notice + record", examples: "Read a short story. | Underline a useful sentence. | Copy one new phrase.", mistakes: "Do not read without noticing how the sentences are formed." },
        { title: "Lesson 2: Write One Sentence", rule: "Writing one correct sentence daily builds accuracy and confidence.", structure: "Subject + verb + detail", examples: "I studied English today. | She is cooking dinner.", mistakes: "Check the subject, verb, tense, and punctuation before finishing." },
        { title: "Lesson 3: Keep a Vocabulary Notebook", rule: "Record new words with their meaning, part of speech, and an example sentence.", structure: "word + meaning + example", examples: "careful (adjective): She is careful. | decide (verb): I decided to study.", mistakes: "Do not memorize a word without learning how it works in a sentence." },
        { title: "Lesson 4: Review Tenses", rule: "Compare present, past, and future examples to remember when each tense is used.", structure: "today: work | yesterday: worked | tomorrow: will work", examples: "I work today. | I worked yesterday. | I will work tomorrow.", mistakes: "Always check the time expression before choosing a verb tense." },
        { title: "Lesson 5: Speak Aloud", rule: "Speaking sentences aloud helps you practice word order, pronunciation, and fluency.", structure: "Read + repeat + create", examples: "Read: She goes to work. | Create: He goes to school.", mistakes: "Do not only study silently; say the examples aloud several times." },
        { title: "Lesson 6: Learn from Mistakes", rule: "Correcting repeated mistakes turns them into useful learning points.", structure: "mistake + correction + new example", examples: "Wrong: He go. | Correct: He goes. | New: She works.", mistakes: "Do not ignore a mistake; write the corrected form and use it again." },
        { title: "Lesson 7: Practice with Questions", rule: "Ask and answer your own questions to use grammar actively.", structure: "Question + short answer + full answer", examples: "Do you study? Yes, I do. I study every evening.", mistakes: "Answer with the correct helping verb and subject." },
        { title: "Lesson 8: Weekly Grammar Review", rule: "A short weekly review helps move new grammar from short-term memory into long-term memory.", structure: "Review rules + redo exercises + write examples", examples: "Review five words. | Redo three questions. | Write three sentences.", mistakes: "Do not study a new topic every day without reviewing older topics." }
    ] },
    exercises: { title: "Exercises", level: "Advanced", summary: "ធ្វើលំហាត់តាមមេរៀន ហើយ comment ចម្លើយរបស់អ្នកសម្រាប់ការអនុវត្តបន្ថែម។", formula: "Read the rule + Try the exercise + Check your answer", examples: [["Practice: She ___ English.", "Complete the sentence."], ["Practice: They ___ happy.", "Choose the correct verb."], ["Practice: I ___ yesterday.", "Use the correct past tense."]], question: "Complete: We ___ learning English now.", options: ["am", "is", "are"], answer: "are", tip: "Answer every question before checking your score.", topics: [
        { title: "Lesson 1: Present Simple Practice", rule: "Practice routines, facts, and third-person singular forms.", structure: "Subject + base verb / verb-s", examples: "She ___ to school every day.", mistakes: "Check whether the subject is he, she, or it before choosing the verb." },
        { title: "Lesson 2: Present Continuous Practice", rule: "Practice actions happening now with am, is, or are plus verb-ing.", structure: "Subject + am / is / are + verb-ing", examples: "They ___ dinner now.", mistakes: "Do not forget the helping verb before the -ing form." },
        { title: "Lesson 3: Past Tense Practice", rule: "Practice regular and irregular verbs for completed past actions.", structure: "Subject + past verb", examples: "I ___ a movie last night.", mistakes: "Learn irregular forms such as go → went and take → took." },
        { title: "Lesson 4: Future Tense Practice", rule: "Practice will and be going to for future plans, decisions, and predictions.", structure: "Subject + will + base verb", examples: "She ___ tomorrow.", mistakes: "Use the base verb after will." },
        { title: "Lesson 5: Questions Practice", rule: "Practice forming yes/no and WH-questions with the correct helping verb.", structure: "Helping verb + subject + verb?", examples: "___ he like coffee?", mistakes: "Use does with he, she, and it, then use the base verb." },
        { title: "Lesson 6: Negative Sentences Practice", rule: "Practice do not, does not, did not, and negative forms of to be.", structure: "Subject + auxiliary + not + base verb", examples: "They ___ play tennis.", mistakes: "Do not use the past verb after did not." },
        { title: "Lesson 7: Articles and Prepositions Practice", rule: "Choose the correct article or preposition from the context of the sentence.", structure: "article / preposition + noun phrase", examples: "She is ___ honest person.", mistakes: "Use context and sound, not only the first letter of a word." },
        { title: "Lesson 8: Mixed Grammar Challenge", rule: "Combine tenses, agreement, questions, articles, and prepositions in one review.", structure: "Read + identify + choose + check", examples: "She ___ English every day.", mistakes: "Read the whole sentence and check every grammar clue before answering." }
    ] }
};

lessons.exercises.questions = [
    { category: "Present Simple", question: "She ___ English every day.", options: ["study", "studies", "studying"], answer: "studies" },
    { category: "Present Simple", question: "I ___ coffee every morning.", options: ["drink", "drinks", "drinking"], answer: "drink" },
    { category: "Present Simple", question: "He ___ to work by bus.", options: ["go", "goes", "going"], answer: "goes" },
    { category: "Present Simple", question: "They ___ football on Sundays.", options: ["play", "plays", "playing"], answer: "play" },
    { category: "Present Simple", question: "My sister ___ in a hospital.", options: ["work", "works", "working"], answer: "works" },
    { category: "Present Simple", question: "We ___ English at school.", options: ["learn", "learns", "learning"], answer: "learn" },
    { category: "Present Simple", question: "The sun ___ in the east.", options: ["rise", "rises", "rising"], answer: "rises" },
    { category: "Present Simple", question: "You ___ very fast.", options: ["run", "runs", "running"], answer: "run" },
    { category: "Present Simple", question: "A cat ___ milk.", options: ["like", "likes", "liking"], answer: "likes" },
    { category: "Present Simple", question: "My parents ___ in Phnom Penh.", options: ["live", "lives", "living"], answer: "live" },
    { category: "Present Simple", question: "Water ___ at 100 degrees Celsius.", options: ["boil", "boils", "boiling"], answer: "boils" },
    { category: "Present Simple", question: "She ___ her room every Saturday.", options: ["clean", "cleans", "cleaning"], answer: "cleans" },
    { category: "Present Simple", question: "I ___ my homework after dinner.", options: ["do", "does", "doing"], answer: "do" },
    { category: "Present Simple", question: "The students ___ the teacher.", options: ["listen to", "listens to", "listening to"], answer: "listen to" },
    { category: "Present Simple", question: "He ___ his teeth twice a day.", options: ["brush", "brushes", "brushing"], answer: "brushes" },
    { category: "Present Simple", question: "Birds ___ in the sky.", options: ["fly", "flies", "flying"], answer: "fly" },
    { category: "Present Simple", question: "This shop ___ at nine o'clock.", options: ["open", "opens", "opening"], answer: "opens" },
    { category: "Present Simple", question: "We ___ not watch TV in the morning.", options: ["do", "does", "are"], answer: "do" },
    { category: "Present Simple", question: "___ she speak French?", options: ["Do", "Does", "Is"], answer: "Does" },
    { category: "Present Simple", question: "The train ___ at six every morning.", options: ["leave", "leaves", "leaving"], answer: "leaves" },
    { category: "Present Continuous", question: "They ___ dinner now.", options: ["cook", "cooked", "are cooking"], answer: "are cooking" },
    { category: "Present Perfect", question: "I ___ my homework already.", options: ["finish", "have finished", "am finishing"], answer: "have finished" },
    { category: "Present Perfect Continuous", question: "She ___ English for two years.", options: ["has been learning", "learned", "is learn"], answer: "has been learning" },
    { category: "Past Simple", question: "We ___ to the market yesterday.", options: ["go", "went", "will go"], answer: "went" },
    { category: "Past Continuous", question: "He ___ TV when I called.", options: ["watched", "was watching", "is watching"], answer: "was watching" },
    { category: "Past Perfect", question: "They ___ before the bus arrived.", options: ["left", "had left", "have left"], answer: "had left" },
    { category: "Past Perfect Continuous", question: "I ___ for an hour before she came.", options: ["waited", "had been waiting", "am waiting"], answer: "had been waiting" },
    { category: "Future Simple", question: "I ___ you tomorrow.", options: ["called", "call", "will call"], answer: "will call" },
    { category: "Future Continuous", question: "This time tomorrow, we ___ to Siem Reap.", options: ["will be traveling", "traveled", "travel"], answer: "will be traveling" },
    { category: "Future Perfect", question: "By Friday, she ___ the project.", options: ["finishes", "will have finished", "finished"], answer: "will have finished" },
    { category: "Future Perfect Continuous", question: "By June, he ___ here for five years.", options: ["works", "will have been working", "worked"], answer: "will have been working" }
];

const addTenseQuestions = (category, templates, variants) => {
    const currentCount = lessons.exercises.questions.filter((question) => question.category === category).length;
    for (let questionIndex = currentCount; questionIndex < 75; questionIndex++) {
        const template = templates[questionIndex % templates.length];
        const variant = variants[Math.floor(questionIndex / templates.length) % variants.length];
        const replaceVariant = (text) => text.replaceAll("{x}", variant);
        lessons.exercises.questions.push({ category, question: replaceVariant(template.question), options: template.options, answer: template.answer });
    }
};

addTenseQuestions("Present Simple", [
    { question: "I ___ {x} every day.", options: ["do", "does", "doing"], answer: "do" },
    { question: "She ___ {x} every morning.", options: ["read", "reads", "reading"], answer: "reads" },
    { question: "They ___ {x} on weekends.", options: ["play", "plays", "playing"], answer: "play" },
    { question: "He ___ {x} after work.", options: ["watch", "watches", "watching"], answer: "watches" }
], ["homework", "books", "football", "TV", "music"]);

addTenseQuestions("Present Continuous", [
    { question: "I am ___ {x} now.", options: ["study", "studying", "studied"], answer: "studying" },
    { question: "She is ___ {x} at the moment.", options: ["read", "reads", "reading"], answer: "reading" },
    { question: "They are ___ {x} today.", options: ["prepare", "preparing", "prepared"], answer: "preparing" },
    { question: "We are ___ {x} this week.", options: ["practice", "practiced", "practicing"], answer: "practicing" }
], ["English", "a book", "dinner", "for the test", "a new song"]);
addTenseQuestions("Present Perfect", [
    { question: "I have ___ {x} already.", options: ["finish", "finished", "finishing"], answer: "finished" },
    { question: "She has ___ {x} before.", options: ["visit", "visited", "visiting"], answer: "visited" },
    { question: "They have ___ {x} this week.", options: ["clean", "cleaned", "cleaning"], answer: "cleaned" },
    { question: "We have ___ {x} today.", options: ["start", "started", "starting"], answer: "started" }
], ["the homework", "the museum", "the room", "a new lesson", "their project"]);
addTenseQuestions("Present Perfect Continuous", [
    { question: "I have been ___ {x} for two hours.", options: ["study", "studying", "studied"], answer: "studying" },
    { question: "She has been ___ {x} since morning.", options: ["work", "working", "worked"], answer: "working" },
    { question: "They have been ___ {x} all day.", options: ["practice", "practicing", "practiced"], answer: "practicing" },
    { question: "We have been ___ {x} recently.", options: ["learn", "learning", "learned"], answer: "learning" }
], ["English", "at the office", "for the match", "new words", "the piano"]);
addTenseQuestions("Past Simple", [
    { question: "I ___ {x} yesterday.", options: ["visit", "visited", "visiting"], answer: "visited" },
    { question: "She ___ {x} last night.", options: ["watch", "watched", "watching"], answer: "watched" },
    { question: "They ___ {x} two days ago.", options: ["finish", "finished", "finishing"], answer: "finished" },
    { question: "We ___ {x} last weekend.", options: ["clean", "cleaned", "cleaning"], answer: "cleaned" }
], ["the museum", "a movie", "the work", "the house", "their teacher"]);
addTenseQuestions("Past Continuous", [
    { question: "I was ___ {x} at eight last night.", options: ["read", "reading", "reads"], answer: "reading" },
    { question: "She was ___ {x} when I called.", options: ["cook", "cooking", "cooked"], answer: "cooking" },
    { question: "They were ___ {x} all afternoon.", options: ["play", "playing", "played"], answer: "playing" },
    { question: "We were ___ {x} at that time.", options: ["study", "studying", "studied"], answer: "studying" }
], ["a book", "dinner", "football", "English", "the news"]);
addTenseQuestions("Past Perfect", [
    { question: "I had ___ {x} before lunch.", options: ["finish", "finished", "finishing"], answer: "finished" },
    { question: "She had ___ {x} before we arrived.", options: ["leave", "left", "leaving"], answer: "left" },
    { question: "They had ___ {x} by Monday.", options: ["complete", "completed", "completing"], answer: "completed" },
    { question: "We had ___ {x} before the class started.", options: ["read", "reading", "reads"], answer: "read" }
], ["the task", "the office", "the project", "the instructions", "the email"]);
addTenseQuestions("Past Perfect Continuous", [
    { question: "I had been ___ {x} for an hour.", options: ["wait", "waiting", "waited"], answer: "waiting" },
    { question: "She had been ___ {x} since dawn.", options: ["work", "working", "worked"], answer: "working" },
    { question: "They had been ___ {x} all morning.", options: ["travel", "traveling", "traveled"], answer: "traveling" },
    { question: "We had been ___ {x} before the rain started.", options: ["walk", "walking", "walked"], answer: "walking" }
], ["for the bus", "at the shop", "to the city", "in the park", "for the exam"]);
addTenseQuestions("Future Simple", [
    { question: "I will ___ {x} tomorrow.", options: ["visit", "visited", "visiting"], answer: "visit" },
    { question: "She will ___ {x} next week.", options: ["start", "started", "starting"], answer: "start" },
    { question: "They will ___ {x} soon.", options: ["arrive", "arrived", "arriving"], answer: "arrive" },
    { question: "We will ___ {x} later.", options: ["call", "called", "calling"], answer: "call" }
], ["the museum", "a new course", "at the station", "our parents", "the doctor"]);
addTenseQuestions("Future Continuous", [
    { question: "I will be ___ {x} at eight tomorrow.", options: ["study", "studying", "studied"], answer: "studying" },
    { question: "She will be ___ {x} this evening.", options: ["cook", "cooking", "cooked"], answer: "cooking" },
    { question: "They will be ___ {x} next month.", options: ["travel", "traveling", "traveled"], answer: "traveling" },
    { question: "We will be ___ {x} at that time.", options: ["work", "working", "worked"], answer: "working" }
], ["English", "dinner", "around Asia", "on the project", "at school"]);
addTenseQuestions("Future Perfect", [
    { question: "I will have ___ {x} by Friday.", options: ["finish", "finished", "finishing"], answer: "finished" },
    { question: "She will have ___ {x} by noon.", options: ["arrive", "arrived", "arriving"], answer: "arrived" },
    { question: "They will have ___ {x} before the deadline.", options: ["complete", "completed", "completing"], answer: "completed" },
    { question: "We will have ___ {x} by next year.", options: ["learn", "learned", "learning"], answer: "learned" }
], ["the report", "at the hotel", "the work", "English", "the new system"]);
addTenseQuestions("Future Perfect Continuous", [
    { question: "I will have been ___ {x} for two hours.", options: ["study", "studying", "studied"], answer: "studying" },
    { question: "She will have been ___ {x} for a year.", options: ["work", "working", "worked"], answer: "working" },
    { question: "They will have been ___ {x} for three days.", options: ["travel", "traveling", "traveled"], answer: "traveling" },
    { question: "We will have been ___ {x} since morning.", options: ["practice", "practicing", "practiced"], answer: "practicing" }
], ["English", "at the company", "around the country", "for the competition", "the new skill"]);

lessons["grammar-basics"].topics = [
    { title: "Lesson 1: Parts of Speech", rule: "Words have different jobs in a sentence: noun, pronoun, verb, adjective, adverb, preposition, and conjunction.", structure: "The small cat runs quickly.", examples: "Noun: cat | Verb: runs | Adjective: small | Adverb: quickly", mistakes: "Do not use an adjective where an adverb is needed." },
    { title: "Lesson 2: Subject & Object", rule: "The subject does the action. The object receives the action.", structure: "Subject + Verb + Object", examples: "I read a book. | She helps him.", mistakes: "I like he is wrong. Say: I like him." },
    { title: "Lesson 3: Verb To Be", rule: "Use am, is, and are in the present; was and were in the past.", structure: "I am | He / She / It is | You / We / They are", examples: "I am ready. | She is kind. | They were late.", mistakes: "She are happy is wrong. Say: She is happy." },
    { title: "Lesson 4: Have / Has", rule: "Use have with I, you, we, they and has with he, she, it.", structure: "Subject + have / has + noun", examples: "I have a pen. | He has a car.", mistakes: "He have is wrong. Say: He has." },
    { title: "Lesson 5: Basic Sentence Structure", rule: "English sentences usually begin with a subject and follow a clear word order.", structure: "Subject + Verb | Subject + Verb + Object | Subject + be + Adjective", examples: "Birds fly. | We study English. | She is happy.", mistakes: "Do not copy the word order from another language." },
    { title: "Lesson 6: Singular & Plural Nouns", rule: "Singular means one. Plural means more than one, often with -s or -es.", structure: "book → books | child → children", examples: "one apple | two apples | three children", mistakes: "Do not add -s to irregular plurals such as children." },
    { title: "Lesson 7: Articles", rule: "Use a or an for one general thing and the for a specific thing.", structure: "a book | an apple | the book", examples: "I saw a dog. The dog was friendly.", mistakes: "Use an before a vowel sound: an orange." },
    { title: "Lesson 8: Demonstratives", rule: "This and that are singular; these and those are plural.", structure: "this / these = near | that / those = far", examples: "This is my pen. | Those are your books.", mistakes: "These book is wrong. Say: These books." },
    { title: "Lesson 9: Possessives", rule: "Possessive words show who owns something.", structure: "my, your, his, her, our, their | John’s book", examples: "This is my bag. | That is John’s book.", mistakes: "Do not write: him book. Say: his book." },
    { title: "Lesson 10: Basic Prepositions", rule: "Prepositions show place, time, or direction.", structure: "in = inside | on = surface | at = exact place or time", examples: "in the room | on the table | at school", mistakes: "Use at for exact times: at 7 o’clock." },
    { title: "Lesson 11: Adjectives", rule: "An adjective describes a noun and usually comes before it.", structure: "Adjective + Noun | be + Adjective", examples: "a big house | The lesson is interesting.", mistakes: "Say: a beautiful girl, not a girl beautiful." },
    { title: "Lesson 12: Basic Tenses", rule: "Tenses show when an action happens: present, past, or future.", structure: "work | worked | will work", examples: "I work today. | I worked yesterday. | I will work tomorrow.", mistakes: "Match the verb with time words such as yesterday or tomorrow." },
    { title: "Lesson 13: Negative Sentences", rule: "Use do not, does not, am not, is not, or are not to make negatives.", structure: "Subject + do / does not + base verb", examples: "I do not know. | She does not drive. | They are not late.", mistakes: "After does not, use the base verb: does not go." },
    { title: "Lesson 14: Questions", rule: "Use helping verbs for yes/no questions and WH-words for information questions.", structure: "Do / Does + Subject + Verb? | What / Where / When / Who / Why / How?", examples: "Do you study? | Where do you live?", mistakes: "Do not forget the helping verb in questions." },
    { title: "Lesson 15: Modal Verbs & Conjunctions", rule: "Can, should, and must add meaning; and, but, or, because, and so connect ideas.", structure: "Subject + modal + base verb | sentence + conjunction + sentence", examples: "You should practice because English is useful.", mistakes: "Never add -s after a modal: He can speak." }
];

const lesson = lessons[topic];
const examples = document.getElementById("examples");
document.getElementById("lessonTitle").textContent = lesson.title;
document.getElementById("lessonLevel").textContent = lesson.level;
document.getElementById("tip").textContent = lesson.tip;
if (!showExercise) {
    document.getElementById("lessonSummary").textContent = lesson.summary;
    document.getElementById("formula").textContent = lesson.formula;
    examples.innerHTML = lesson.examples.map((example) => `<div class="example"><strong>${example[0]}</strong><span>${example[1]}</span></div>`).join("");
}
if (lesson.topics && !showExercise) {
    document.getElementById("courseTopics").innerHTML = `<p class="course-heading">Course roadmap</p>${lesson.topics.map((item) => `<article class="course-topic"><h2>${item.title}</h2><p><strong>Rule:</strong> ${item.rule}</p><p><strong>Structure:</strong> ${item.structure}</p><p><strong>Examples:</strong> ${item.examples}</p><p><strong>Common mistake:</strong> ${item.mistakes}</p></article>`).join("")}`;
}
if (showExercise) {
    const questions = lesson.questions || [{ question: lesson.question, options: lesson.options, answer: lesson.answer }];
    document.getElementById("practiceCount").textContent = `${questions.length} questions`;
    const questionGroups = questions.reduce((groups, item, questionIndex) => {
        const group = groups.find((currentGroup) => currentGroup.category === item.category);
        if (group) {
            group.questions.push({ item, questionIndex });
        } else {
            groups.push({ category: item.category, questions: [{ item, questionIndex }] });
        }
        return groups;
    }, []);
    const renderQuestion = ({ item, questionIndex }, includeCheckButton, displayIndex = questionIndex) => `<div class="practice-item"><p class="practice-question">${displayIndex + 1}. ${item.question}</p><div class="answers">${item.options.map((option, optionIndex) => `<label class="answer"><input type="radio" name="practiceAnswer${questionIndex}" value="${option}"> ${String.fromCharCode(65 + optionIndex)}. ${option}</label>`).join("")}</div>${includeCheckButton ? `<button class="submit-btn" data-question-index="${questionIndex}" type="button">Check this answer</button>` : ""}<p class="question-result" id="questionResult${questionIndex}" role="status"></p></div>`;
    const renderQuizPages = (group) => {
        const pageSize = 15;
        const pages = [];
        for (let pageIndex = 0; pageIndex < Math.ceil(group.questions.length / pageSize); pageIndex++) {
            const pageQuestions = group.questions.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
            const questionIndexes = pageQuestions.map(({ questionIndex }) => questionIndex).join(",");
            pages.push(`<div class="quiz-page${pageIndex === 0 ? " is-active" : ""}" data-quiz-page="${pageIndex}">${pageQuestions.map((question, pageQuestionIndex) => renderQuestion(question, false, pageIndex * pageSize + pageQuestionIndex)).join("")}<div class="quiz-actions"><button class="submit-btn" data-question-group="${questionIndexes}" data-group-result="groupResult${group.category.replaceAll(" ", "")}${pageIndex}" data-page-score="pageScore${group.category.replaceAll(" ", "")}${pageIndex}" data-page-number="${pageIndex + 1}" type="button">Check this page</button><p class="page-score" id="pageScore${group.category.replaceAll(" ", "")}${pageIndex}" role="status">Score: 0 / ${pageQuestions.length}</p></div><p class="result group-result" id="groupResult${group.category.replaceAll(" ", "")}${pageIndex}" role="status"></p></div>`);
        }
        return `<div class="quiz-pages">${pages.join("")}<div class="quiz-pagination"><button class="page-button" data-page-action="previous" type="button">Previous</button><span class="page-number">Page <strong data-page-number>1</strong> / ${pages.length}</span><button class="page-button" data-page-action="next" type="button">Next</button></div></div>`;
    };
    document.getElementById("practiceQuestions").innerHTML = questionGroups.map((group) => `<details class="quiz-section"><summary class="quiz-category">${group.category} (${group.questions.length})</summary>${renderQuizPages(group)}</details>`).join("");

    document.querySelectorAll(".answer input[type='radio']").forEach((input) => {
        const rememberSelection = () => {
            input.dataset.wasChecked = input.checked;
        };
        input.addEventListener("pointerdown", rememberSelection);
        input.addEventListener("keydown", (event) => {
            if (event.key === " " || event.key === "Enter") {
                rememberSelection();
            }
        });
        input.addEventListener("click", () => {
            if (input.dataset.wasChecked === "true") {
                input.checked = false;
            }
            delete input.dataset.wasChecked;
        });
    });

    const checkQuestion = (questionIndex) => {
        const item = questions[questionIndex];
        const selected = document.querySelector(`input[name='practiceAnswer${questionIndex}']:checked`);
        const questionResult = document.getElementById(`questionResult${questionIndex}`);
        const questionItem = questionResult.closest(".practice-item");
        questionItem.classList.remove("is-correct", "is-incorrect");
        if (!selected) {
            questionResult.textContent = "Choose an answer.";
            questionResult.className = "question-result is-unanswered";
            return null;
        }
        if (selected.value === item.answer) {
            questionResult.textContent = "Correct!";
            questionResult.className = "question-result is-correct";
            questionItem.classList.add("is-correct");
            return true;
        }
        questionResult.textContent = "Incorrect. Try again.";
        questionResult.className = "question-result is-incorrect";
        questionItem.classList.add("is-incorrect");
        return false;
    };

    document.querySelectorAll("[data-question-index]").forEach((button) => {
        button.addEventListener("click", () => {
            checkQuestion(Number(button.dataset.questionIndex));
        });
    });

    document.querySelectorAll("[data-question-group]").forEach((button) => {
        button.addEventListener("click", () => {
            const questionIndexes = button.dataset.questionGroup.split(",").map(Number);
            const results = questionIndexes.map(checkQuestion);
            const answered = results.filter((answer) => answer !== null).length;
            const score = results.filter((answer) => answer === true).length;
            const pageScore = document.getElementById(button.dataset.pageScore);
            const groupResult = document.getElementById(button.dataset.groupResult);
            pageScore.textContent = `Score: ${score} / ${questionIndexes.length}`;
            groupResult.textContent = answered < questionIndexes.length ? `Answer all questions first. You answered ${answered} of ${questionIndexes.length}.` : score === questionIndexes.length ? "Excellent work!" : "Review the lessons and try again.";
            groupResult.style.display = "block";
            if (answered === questionIndexes.length && window.appAuth?.ready && window.appAuth.user) {
                window.appAuth.saveQuizScore({ category: button.closest(".quiz-section").querySelector(".quiz-category").textContent.replace(/ \(.*\)$/, ""), page: Number(button.dataset.pageNumber), score, total: questionIndexes.length });
            }
        });
    });

    document.querySelectorAll(".quiz-pagination").forEach((pagination) => {
        const pages = pagination.parentElement.querySelectorAll("[data-quiz-page]");
        let currentPage = 0;
        const updatePagination = () => {
            pages.forEach((page, pageIndex) => page.classList.toggle("is-active", pageIndex === currentPage));
            pagination.querySelector("[data-page-number]").textContent = currentPage + 1;
            pagination.querySelector("[data-page-action='previous']").disabled = currentPage === 0;
            pagination.querySelector("[data-page-action='next']").disabled = currentPage === pages.length - 1;
        };
        pagination.querySelector("[data-page-action='previous']").addEventListener("click", () => {
            if (currentPage > 0) {
                currentPage--;
                updatePagination();
            }
        });
        pagination.querySelector("[data-page-action='next']").addEventListener("click", () => {
            if (currentPage < pages.length - 1) {
                currentPage++;
                updatePagination();
            }
        });
        updatePagination();
    });

    document.getElementById("commentForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const input = document.getElementById("commentInput");
        document.getElementById("commentStatus").textContent = input.value.trim() ? "Your answer was posted for this exercise." : "Write an answer before posting.";
    });
}
