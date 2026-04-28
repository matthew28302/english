import type { Stage } from './grammar-types';

export const stage1: Stage = {
  id: 'stage-1',
  level: 'A1-A2',
  title: 'Foundation',
  titleVi: 'Nền tảng',
  description: 'Grasp the essential building blocks of English grammar — parts of speech, articles, pronouns, basic tenses, and core sentence structures.',
  color: 'emerald',
  lessons: [
    // ─── Lesson 1: Các loại từ (Parts of Speech) ───────────────────────
    {
      id: 's1-l1',
      title: 'Parts of Speech',
      titleVi: 'Các loại từ',
      description: 'Understand the eight parts of speech that form the foundation of every English sentence.',
      subTopics: [
        {
          title: 'Danh từ (Noun)',
          content:
            'A noun is a word that names a person, place, thing, or idea. Nouns can be common (general names) or proper (specific names), countable (can be counted) or uncountable (cannot be counted).',
          examples: [
            { english: 'The cat is sleeping on the sofa.', vietnamese: 'Con mèo đang ngủ trên ghế sofa.' },
            { english: 'Hanoi is the capital of Vietnam.', vietnamese: 'Hà Nội là thủ đô của Việt Nam.' },
            { english: 'Honesty is the best policy.', vietnamese: 'Sự trung thực là chính sách tốt nhất.' },
          ],
          keyPoints: [
            'Common nouns: dog, city, water (general names)',
            'Proper nouns: Mary, London, Monday (capitalized)',
            'Countable nouns: apple, book → can use a/an and plural -s',
            'Uncountable nouns: water, advice → no plural form, no a/an',
          ],
        },
        {
          title: 'Động từ (Verb)',
          content:
            'A verb expresses an action, an event, or a state of being. Every sentence must have at least one verb. Verbs change form to show tense (time), person, and number.',
          examples: [
            { english: 'She runs every morning.', vietnamese: 'Cô ấy chạy bộ mỗi sáng.' },
            { english: 'They are students at the university.', vietnamese: 'Họ là sinh viên tại trường đại học.' },
            { english: 'I have finished my homework.', vietnamese: 'Tôi đã làm xong bài tập về nhà.' },
          ],
          keyPoints: [
            'Action verbs: run, eat, write (describe actions)',
            'Linking verbs: be, seem, become (connect subject to description)',
            'Helping verbs: have, do, will (assist the main verb)',
            'Verbs change form for tense: go → went → gone',
          ],
        },
        {
          title: 'Tính từ (Adjective)',
          content:
            'An adjective describes or modifies a noun. It tells us more about a noun\'s size, color, shape, opinion, or origin. Adjectives usually come before the noun or after the verb "be".',
          examples: [
            { english: 'She has a beautiful dress.', vietnamese: 'Cô ấy có một chiếc váy đẹp.' },
            { english: 'The weather is cold today.', vietnamese: 'Hôm nay thời tiết lạnh.' },
            { english: 'He bought an expensive car.', vietnamese: 'Anh ấy đã mua một chiếc xe đắt tiền.' },
          ],
          keyPoints: [
            'Position: before a noun (a big house) or after "be" (the house is big)',
            'Order: opinion → size → age → shape → color → origin (a nice small old round red French table)',
            'Adjectives do NOT change for plural: big dogs ✓, bigs dogs ✗',
          ],
        },
        {
          title: 'Trạng từ (Adverb)',
          content:
            'An adverb modifies a verb, an adjective, or another adverb. It often tells us how, when, where, or to what extent something happens. Many adverbs are formed by adding -ly to an adjective.',
          examples: [
            { english: 'She speaks English fluently.', vietnamese: 'Cô ấy nói tiếng Anh trôi chảy.' },
            { english: 'He always arrives early.', vietnamese: 'Anh ấy luôn đến sớm.' },
            { english: 'The test was extremely difficult.', vietnamese: 'Bài kiểm tra cực kỳ khó.' },
          ],
          keyPoints: [
            'Manner: slowly, carefully (how?) → often end in -ly',
            'Frequency: always, sometimes, never (how often?)',
            'Degree: very, extremely, quite (to what extent?)',
            'Time & Place: yesterday, here, outside (when? where?)',
          ],
        },
        {
          title: 'Đại từ (Pronoun)',
          content:
            'A pronoun replaces a noun to avoid repetition. English has several types of pronouns: personal (I, you, he), possessive (mine, yours), reflexive (myself), demonstrative (this, that), and more.',
          examples: [
            { english: 'She likes her new job.', vietnamese: 'Cô ấy thích công việc mới của mình.' },
            { english: 'This is my book. That is yours.', vietnamese: 'Đây là sách của tôi. Kia là của bạn.' },
            { english: 'They enjoyed themselves at the party.', vietnamese: 'Họ đã tận hưởng bữa tiệc.' },
          ],
          keyPoints: [
            'Subject pronouns: I, you, he, she, it, we, they',
            'Object pronouns: me, you, him, her, it, us, them',
            'Possessive adjectives vs. pronouns: my book vs. mine',
            'Pronouns must agree with the noun they replace',
          ],
        },
        {
          title: 'Giới từ (Preposition)',
          content:
            'A preposition is a word placed before a noun or pronoun to show its relationship with another word in the sentence. Prepositions express time, place, direction, and other relationships.',
          examples: [
            { english: 'The book is on the table.', vietnamese: 'Quyển sách ở trên bàn.' },
            { english: 'We arrived at the airport at 6 a.m.', vietnamese: 'Chúng tôi đến sân bay lúc 6 giờ sáng.' },
            { english: 'She walked through the park.', vietnamese: 'Cô ấy đi bộ xuyên qua công viên.' },
          ],
          keyPoints: [
            'Time: at (3 p.m.), on (Monday), in (January)',
            'Place: at (the door), on (the wall), in (the room)',
            'Direction: to, into, through, across',
            'Prepositions are always followed by a noun or pronoun',
          ],
        },
        {
          title: 'Liên từ (Conjunction)',
          content:
            'A conjunction connects words, phrases, or clauses. Coordinating conjunctions (FANBOYS: for, and, nor, but, or, yet, so) join equal elements. Subordinating conjunctions (because, although, if) connect dependent clauses to independent ones.',
          examples: [
            { english: 'I like tea and coffee.', vietnamese: 'Tôi thích trà và cà phê.' },
            { english: 'She was tired but happy.', vietnamese: 'Cô ấy mệt nhưng vui vẻ.' },
            { english: 'We stayed home because it was raining.', vietnamese: 'Chúng tôi ở nhà vì trời đang mưa.' },
          ],
          keyPoints: [
            'Coordinating (FANBOYS): for, and, nor, but, or, yet, so',
            'Subordinating: because, although, if, when, while',
            'Correlative: both...and, either...or, neither...nor',
          ],
        },
        {
          title: 'Thán từ (Interjection)',
          content:
            'An interjection is a word or phrase that expresses a strong emotion or surprise. It is usually followed by an exclamation mark and is grammatically independent from the rest of the sentence.',
          examples: [
            { english: 'Wow! That is amazing!', vietnamese: 'Chà! Thật tuyệt vời!' },
            { english: 'Oh no! I forgot my keys.', vietnamese: 'Ôi không! Tôi quên chìa khóa rồi.' },
            { english: 'Ouch! That hurts!', vietnamese: 'Á! Đau quá!' },
          ],
          keyPoints: [
            'Expresses emotion: joy, surprise, anger, pain, etc.',
            'Often stands alone or at the beginning of a sentence',
            'Usually followed by ! or ,',
            'Grammatically independent — removing it does not change the sentence structure',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which part of speech is the word "beautiful" in: "She has a beautiful dress"?',
          options: ['Noun', 'Verb', 'Adjective', 'Adverb'],
          correctIndex: 2,
          explanation: '"Beautiful" describes the noun "dress", so it is an adjective.',
        },
        {
          question: 'What type of word is "quickly" in: "She ran quickly"?',
          options: ['Adjective', 'Noun', 'Conjunction', 'Adverb'],
          correctIndex: 3,
          explanation: '"Quickly" modifies the verb "ran" and tells how she ran, so it is an adverb.',
        },
        {
          question: 'Which of the following is a conjunction?',
          options: ['beautiful', 'under', 'because', 'quickly'],
          correctIndex: 2,
          explanation: '"Because" is a subordinating conjunction that connects a dependent clause to an independent clause.',
        },
        {
          question: 'In the sentence "Wow! That is incredible!", what part of speech is "Wow"?',
          options: ['Adverb', 'Pronoun', 'Interjection', 'Adjective'],
          correctIndex: 2,
          explanation: '"Wow" expresses surprise and emotion, making it an interjection.',
        },
      ],
    },

    // ─── Lesson 2: Mạo từ (Articles a/an/the) ──────────────────────────
    {
      id: 's1-l2',
      title: 'Articles (a / an / the)',
      titleVi: 'Mạo từ (a / an / the)',
      description: 'Learn when to use the indefinite articles a/an, the definite article the, and when no article is needed.',
      subTopics: [
        {
          title: 'Mạo từ không xác định (Indefinite Articles: a / an)',
          content:
            'We use "a" before consonant sounds and "an" before vowel sounds. Indefinite articles refer to something non-specific — one among many. They are only used with singular countable nouns.',
          examples: [
            { english: 'I bought a book yesterday.', vietnamese: 'Tôi đã mua một quyển sách hôm qua.' },
            { english: 'She is an honest person.', vietnamese: 'Cô ấy là một người trung thực.' },
            { english: 'Would you like a cup of tea?', vietnamese: 'Bạn có muốn một tách trà không?' },
          ],
          keyPoints: [
            '"a" before consonant sounds: a dog, a university /juː/',
            '"an" before vowel sounds: an apple, an hour /aʊ/',
            'Only with singular countable nouns: a cat ✓, a water ✗',
            'Refers to something not specifically known to the listener',
          ],
        },
        {
          title: 'Mạo từ xác định (Definite Article: the)',
          content:
            'We use "the" when the listener knows which specific thing we are talking about. This can be because it was mentioned before, because there is only one, or because it is clear from context.',
          examples: [
            { english: 'I saw a cat. The cat was black.', vietnamese: 'Tôi đã thấy một con mèo. Con mèo đó màu đen.' },
            { english: 'The sun rises in the east.', vietnamese: 'Mặt trời mọc ở phía đông.' },
            { english: 'Please close the door.', vietnamese: 'Vui lòng đóng cửa lại.' },
          ],
          keyPoints: [
            'Used when the noun is already known or has been mentioned before',
            'Used for unique things: the sun, the moon, the earth',
            'Used with superlatives: the best, the tallest',
            'Can be used with singular, plural, and uncountable nouns',
          ],
        },
        {
          title: 'Trường hợp không dùng mạo từ (Zero Article)',
          content:
            'Sometimes no article is needed. This happens with plural and uncountable nouns used in a general sense, with most proper names, and in certain fixed expressions.',
          examples: [
            { english: 'Dogs are loyal animals.', vietnamese: 'Chó là loài vật trung thành.' },
            { english: 'I love music and art.', vietnamese: 'Tôi yêu âm nhạc và nghệ thuật.' },
            { english: 'She goes to school by bus.', vietnamese: 'Cô ấy đi học bằng xe buýt.' },
          ],
          keyPoints: [
            'No article with plural/uncountable nouns in general sense: Cats are cute ✓',
            'No article with most proper names: Mary, Vietnam, Asia',
            'No article with meals: have breakfast, eat lunch',
            'No article in fixed phrases: go to bed, at home, by car',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct article: "She is ___ engineer."',
          options: ['a', 'an', 'the', 'no article'],
          correctIndex: 1,
          explanation: '"Engineer" starts with a vowel sound /en/, so we use "an".',
        },
        {
          question: 'Which sentence uses "the" correctly?',
          options: [
            'I want the apple from any store.',
            'The apples are good for your health.',
            'The sun is very hot today.',
            'She is the teacher.',
          ],
          correctIndex: 2,
          explanation: '"The sun" is correct because there is only one sun — it is a unique object, so we use "the".',
        },
        {
          question: 'In which sentence is NO article needed?',
          options: [
            'She plays ___ piano well.',
            '___ Water is essential for life.',
            'I saw ___ dog in the park.',
            'He is ___ best student.',
          ],
          correctIndex: 1,
          explanation: '"Water" is an uncountable noun used in a general sense, so no article is needed.',
        },
        {
          question: 'Choose the correct article: "He is ___ university student."',
          options: ['an', 'the', 'a', 'no article'],
          correctIndex: 2,
          explanation: '"University" starts with the consonant sound /juː/, so we use "a", not "an".',
        },
      ],
    },

    // ─── Lesson 3: Đại từ chi tiết (Pronouns in Detail) ────────────────
    {
      id: 's1-l3',
      title: 'Pronouns in Detail',
      titleVi: 'Đại từ chi tiết',
      description: 'Explore all types of pronouns in English — personal, possessive, reflexive, demonstrative, indefinite, and interrogative.',
      subTopics: [
        {
          title: 'Đại từ nhân xưng (Personal Pronouns)',
          content:
            'Personal pronouns replace specific nouns referring to people or things. They change form depending on their role: subject (who does the action) or object (who receives the action).',
          examples: [
            { english: 'She is my sister.', vietnamese: 'Cô ấy là chị gái tôi.' },
            { english: 'The teacher gave them homework.', vietnamese: 'Giáo viên đã giao bài tập cho họ.' },
            { english: 'We went to the cinema last night.', vietnamese: 'Chúng tôi đã đi xem phim tối qua.' },
          ],
          keyPoints: [
            'Subject: I, you, he, she, it, we, they (before the verb)',
            'Object: me, you, him, her, it, us, them (after verb/preposition)',
            '"You" is the same for singular, plural, subject, and object',
            '"It" is used for things, animals (sometimes), and impersonal subjects',
          ],
        },
        {
          title: 'Đại từ sở hữu (Possessive Pronouns)',
          content:
            'Possessive pronouns show ownership without using a noun afterward. They are different from possessive adjectives (my, your, his...) which must be followed by a noun.',
          examples: [
            { english: 'This book is mine, not yours.', vietnamese: 'Quyển sách này là của tôi, không phải của bạn.' },
            { english: 'Their house is bigger than ours.', vietnamese: 'Nhà của họ lớn hơn nhà của chúng tôi.' },
            { english: 'Is this pen his or hers?', vietnamese: 'Cái bút này là của anh ấy hay của cô ấy?' },
          ],
          keyPoints: [
            'Possessive adjectives: my, your, his, her, its, our, their (+ noun)',
            'Possessive pronouns: mine, yours, his, hers, its, ours, theirs (stand alone)',
            '"His" and "its" are the same for both adjective and pronoun forms',
            'Never use an apostrophe: yours ✓, your\'s ✗',
          ],
        },
        {
          title: 'Đại từ phản thân (Reflexive Pronouns)',
          content:
            'Reflexive pronouns end in -self/-selves and refer back to the subject of the sentence. They are used when the object is the same as the subject, or for emphasis.',
          examples: [
            { english: 'I cut myself while cooking.', vietnamese: 'Tôi bị cắt khi nấu ăn.' },
            { english: 'She taught herself to play the guitar.', vietnamese: 'Cô ấy tự học chơi đàn ghi-ta.' },
            { english: 'They enjoyed themselves at the beach.', vietnamese: 'Họ đã vui vẻ ở bãi biển.' },
          ],
          keyPoints: [
            'Forms: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves',
            'Used when subject and object are the same: She saw herself in the mirror',
            'Used for emphasis: I did it myself (= without help)',
            'Not used as subject: Myself did it ✗ → I did it myself ✓',
          ],
        },
        {
          title: 'Đại từ chỉ định (Demonstrative Pronouns)',
          content:
            'Demonstrative pronouns point to specific things. "This" and "these" refer to things near the speaker; "that" and "those" refer to things farther away.',
          examples: [
            { english: 'This is my favorite song.', vietnamese: 'Đây là bài hát yêu thích của tôi.' },
            { english: 'Those are the shoes I want to buy.', vietnamese: 'Đó là những đôi giày tôi muốn mua.' },
            { english: 'Is that your car outside?', vietnamese: 'Đó có phải xe của bạn ở ngoài không?' },
          ],
          keyPoints: [
            'Singular near: this / Singular far: that',
            'Plural near: these / Plural far: those',
            'Can be pronouns (stand alone) or demonstrative adjectives (+ noun)',
            '"This" and "that" can also refer to ideas: That is a good idea!',
          ],
        },
        {
          title: 'Đại từ bất định (Indefinite Pronouns)',
          content:
            'Indefinite pronouns refer to people or things without being specific. Some are singular (everyone, nobody), some are plural (both, few), and some can be either (all, some, none).',
          examples: [
            { english: 'Everyone enjoyed the party.', vietnamese: 'Mọi người đều thích bữa tiệc.' },
            { english: 'I didn\'t see anyone at the door.', vietnamese: 'Tôi không thấy ai ở cửa cả.' },
            { english: 'Somebody left their umbrella here.', vietnamese: 'Ai đó đã quên chiếc ô ở đây.' },
          ],
          keyPoints: [
            'Singular: everyone, somebody, anything, nobody, each (+ singular verb)',
            'Plural: both, few, many, several (+ plural verb)',
            'Can be either: all, some, none, any (depends on context)',
            'Body/one forms refer to people; thing forms refer to things',
          ],
        },
        {
          title: 'Đại từ nghi vấn (Interrogative Pronouns)',
          content:
            'Interrogative pronouns are used to ask questions. They stand in the place of the unknown information being asked about.',
          examples: [
            { english: 'Who is that man?', vietnamese: 'Người đàn ông đó là ai?' },
            { english: 'What happened last night?', vietnamese: 'Đã xảy ra chuyện gì tối qua?' },
            { english: 'Which color do you prefer — red or blue?', vietnamese: 'Bạn thích màu nào — đỏ hay xanh?' },
          ],
          keyPoints: [
            'Who: asks about people (subject or object)',
            'Whom: formal object form (To whom did you write?)',
            'What: asks about things or actions',
            'Which: asks about a limited choice between options',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct pronoun: "The book on the table is ___ ."',
          options: ['my', 'mine', 'me', 'I'],
          correctIndex: 1,
          explanation: '"Mine" is a possessive pronoun that stands alone (no noun after it). "My" is a possessive adjective and needs a noun.',
        },
        {
          question: 'Which sentence uses a reflexive pronoun correctly?',
          options: [
            'Myself did the homework.',
            'She hurt herself while running.',
            'He gave herself a gift.',
            'They saw themselves car.',
          ],
          correctIndex: 1,
          explanation: '"Herself" correctly refers back to "she" as the subject. Reflexive pronouns must match the subject.',
        },
        {
          question: '"___ of the students passed the test." Choose the correct indefinite pronoun for a limited group.',
          options: ['Everyone', 'Both', 'Each', 'Any'],
          correctIndex: 1,
          explanation: '"Both" refers to two specific students and takes a plural verb. It is the best choice when referring to a known limited group of two.',
        },
        {
          question: 'Which pronoun asks about a choice between options?',
          options: ['What', 'Who', 'Which', 'Whom'],
          correctIndex: 2,
          explanation: '"Which" is used when there is a limited set of options to choose from, unlike "what" which is open-ended.',
        },
      ],
    },

    // ─── Lesson 4: Từ hạn định (Determiners) ────────────────────────────
    {
      id: 's1-l4',
      title: 'Determiners',
      titleVi: 'Từ hạn định',
      description: 'Learn how to use determiners like some/any, many/much, few/little, each/every, and both/all correctly.',
      subTopics: [
        {
          title: 'some / any',
          content:
            '"Some" is used in affirmative sentences and polite offers/requests. "Any" is used in negative sentences and questions. Both can be used with countable and uncountable nouns.',
          examples: [
            { english: 'I have some friends in London.', vietnamese: 'Tôi có một số bạn ở London.' },
            { english: 'There isn\'t any milk in the fridge.', vietnamese: 'Không có sữa nào trong tủ lạnh.' },
            { english: 'Would you like some coffee?', vietnamese: 'Bạn có muốn chút cà phê không?' },
          ],
          keyPoints: [
            'some → affirmative sentences: I need some time.',
            'any → negative sentences & questions: Do you have any questions?',
            'some in polite offers/requests: Would you like some tea?',
            'Both work with countable and uncountable nouns',
          ],
        },
        {
          title: 'many / much',
          content:
            '"Many" is used with countable nouns (things you can count). "Much" is used with uncountable nouns (things you cannot count). Both are common in questions and negative sentences.',
          examples: [
            { english: 'How many students are in the class?', vietnamese: 'Có bao nhiêu học sinh trong lớp?' },
            { english: 'She doesn\'t have much free time.', vietnamese: 'Cô ấy không có nhiều thời gian rảnh.' },
            { english: 'There are too many cars on the road.', vietnamese: 'Có quá nhiều xe trên đường.' },
          ],
          keyPoints: [
            'many + countable plural nouns: many books, many people',
            'much + uncountable nouns: much money, much water',
            'Common in questions and negatives: How many? / not much',
            'In affirmatives, prefer "a lot of" instead: a lot of books ✓, many books (less natural)',
          ],
        },
        {
          title: 'few / little',
          content:
            '"Few" and "a few" go with countable nouns; "little" and "a little" go with uncountable nouns. "A few/a little" means some (positive); "few/little" without "a" means not enough (negative).',
          examples: [
            { english: 'She has a few good friends.', vietnamese: 'Cô ấy có một vài người bạn tốt.' },
            { english: 'Few people know the answer.', vietnamese: 'Ít người biết câu trả lời.' },
            { english: 'There is a little sugar left.', vietnamese: 'Còn một chút đường.' },
          ],
          keyPoints: [
            'a few + countable = some, a small number (positive)',
            'few + countable = not many, not enough (negative)',
            'a little + uncountable = some, a small amount (positive)',
            'little + uncountable = not much, not enough (negative)',
          ],
        },
        {
          title: 'each / every',
          content:
            '"Each" and "every" both refer to individual members of a group, but "each" emphasizes the individuals separately while "every" emphasizes the group as a whole. Both take singular verbs.',
          examples: [
            { english: 'Each student received a certificate.', vietnamese: 'Mỗi học sinh nhận được một chứng chỉ.' },
            { english: 'Every room has a TV.', vietnamese: 'Mọi phòng đều có tivi.' },
            { english: 'Each of the children was given a gift.', vietnamese: 'Mỗi đứa trẻ đều được tặng một món quà.' },
          ],
          keyPoints: [
            'Both take singular verbs: each student is, every room has',
            'each → individual focus (2+ items); every → group focus (3+ items)',
            '"each" can be a pronoun: Each of them. "every" cannot stand alone.',
            '"Every" is common with time expressions: every day, every week',
          ],
        },
        {
          title: 'both / all',
          content:
            '"Both" refers to two items or people. "All" refers to three or more, or to uncountable nouns. "Both" can be used with plural verbs; "all" can be used with plural or uncountable nouns.',
          examples: [
            { english: 'Both of my parents are teachers.', vietnamese: 'Cả hai bố mẹ tôi đều là giáo viên.' },
            { english: 'All the students passed the exam.', vietnamese: 'Tất cả học sinh đều qua bài thi.' },
            { english: 'All the money was spent.', vietnamese: 'Tất cả tiền đã được tiêu hết.' },
          ],
          keyPoints: [
            'both → exactly two: Both children are here.',
            'all → three or more, or uncountable: All students / all water',
            'both + plural verb; all + plural or singular verb (with uncountable)',
            'Position: both/all + noun, or both of/all of + noun',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct word: "Would you like ___ water?"',
          options: ['any', 'some', 'much', 'few'],
          correctIndex: 1,
          explanation: 'In polite offers, we use "some" even though it is a question: "Would you like some water?"',
        },
        {
          question: 'Which is correct? "There is ___ milk left — we need to buy more."',
          options: ['few', 'a few', 'little', 'a little'],
          correctIndex: 2,
          explanation: '"Little" (without "a") has a negative meaning — not enough. Milk is uncountable, so we use "little" not "few". The context "we need to buy more" confirms the negative meaning.',
        },
        {
          question: 'Choose the correct sentence:',
          options: [
            'Every students are ready.',
            'Each of the students is ready.',
            'Each students are ready.',
            'Every of the students is ready.',
          ],
          correctIndex: 1,
          explanation: '"Each of the" + plural noun takes a singular verb. "Every" cannot be followed by "of the" in this way.',
        },
        {
          question: '"___ of my brothers live in Hanoi." (I have 2 brothers)',
          options: ['All', 'Both', 'Every', 'Each'],
          correctIndex: 1,
          explanation: '"Both" refers to exactly two items. Since the person has two brothers, "both" is the correct choice.',
        },
      ],
    },

    // ─── Lesson 5: Giới từ (Prepositions) ──────────────────────────────
    {
      id: 's1-l5',
      title: 'Prepositions',
      titleVi: 'Giới từ',
      description: 'Master prepositions of time, place, direction, and common combinations with adjectives, nouns, and verbs.',
      subTopics: [
        {
          title: 'Giới từ thời gian (Prepositions of Time)',
          content:
            'Prepositions of time tell us when something happens. The most common are "at" (specific time), "on" (days/dates), and "in" (months, years, seasons, parts of day). Other important ones include "during", "for", and "since".',
          examples: [
            { english: 'The class starts at 8 o\'clock.', vietnamese: 'Lớp học bắt đầu lúc 8 giờ.' },
            { english: 'She was born on May 15th.', vietnamese: 'Cô ấy sinh ngày 15 tháng 5.' },
            { english: 'We usually go on holiday in summer.', vietnamese: 'Chúng tôi thường đi nghỉ mát vào mùa hè.' },
          ],
          keyPoints: [
            'at + specific time: at 6 p.m., at midnight, at the moment',
            'on + days/dates: on Monday, on July 4th, on my birthday',
            'in + longer periods: in January, in 2024, in the morning',
            'for + duration: for 3 years; since + starting point: since 2020',
          ],
        },
        {
          title: 'Giới từ nơi chốn (Prepositions of Place)',
          content:
            'Prepositions of place tell us where something is. "At" is used for a point, "in" for an enclosed space, and "on" for a surface.',
          examples: [
            { english: 'She is waiting at the bus stop.', vietnamese: 'Cô ấy đang đợi ở trạm xe buýt.' },
            { english: 'The cat is in the box.', vietnamese: 'Con mèo đang ở trong hộp.' },
            { english: 'The painting is on the wall.', vietnamese: 'Bức tranh treo trên tường.' },
          ],
          keyPoints: [
            'at → a point/location: at the door, at school, at home',
            'in → enclosed space: in the room, in the car, in Hanoi',
            'on → a surface: on the table, on the floor, on page 5',
            'under, between, behind, next to, opposite → describe relative position',
          ],
        },
        {
          title: 'Giới từ phương hướng (Prepositions of Direction)',
          content:
            'Prepositions of direction describe movement — where something is going. They include "to", "into", "through", "across", "along", and more.',
          examples: [
            { english: 'She walked to the supermarket.', vietnamese: 'Cô ấy đi bộ đến siêu thị.' },
            { english: 'He jumped into the swimming pool.', vietnamese: 'Anh ấy nhảy vào bể bơi.' },
            { english: 'We drove through the tunnel.', vietnamese: 'Chúng tôi lái xe xuyên qua đường hầm.' },
          ],
          keyPoints: [
            'to → direction toward: go to school, come to me',
            'into → movement from outside to inside: walk into the room',
            'through → movement from one side to the other inside something',
            'across → movement from one side to the other on a surface',
          ],
        },
        {
          title: 'Giới từ kết hợp (Prepositions with Adjectives/Nouns/Verbs)',
          content:
            'Many adjectives, nouns, and verbs are followed by specific prepositions. These combinations must be memorized — they don\'t always follow a logical rule.',
          examples: [
            { english: 'She is interested in art.', vietnamese: 'Cô ấy quan tâm đến nghệ thuật.' },
            { english: 'He depends on his parents.', vietnamese: 'Anh ấy phụ thuộc vào bố mẹ.' },
            { english: 'They are afraid of spiders.', vietnamese: 'Họ sợ nhện.' },
          ],
          keyPoints: [
            'Adjective + prep: interested in, afraid of, good at, responsible for',
            'Noun + prep: reason for, solution to, interest in, demand for',
            'Verb + prep: depend on, belong to, listen to, look for',
            'These collocations must be memorized — different languages use different prepositions',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct preposition: "The meeting is ___ Monday ___ 9 a.m."',
          options: ['in / at', 'on / at', 'on / in', 'at / on'],
          correctIndex: 1,
          explanation: 'We use "on" for days (Monday) and "at" for specific times (9 a.m.).',
        },
        {
          question: 'Which preposition is correct? "She has been working here ___ 2018."',
          options: ['for', 'since', 'from', 'during'],
          correctIndex: 1,
          explanation: '"Since" is used with a starting point in time (2018). "For" would be used with a duration (for 6 years).',
        },
        {
          question: 'Choose the correct preposition: "The dog jumped ___ the lake."',
          options: ['through', 'across', 'into', 'on'],
          correctIndex: 2,
          explanation: '"Into" shows movement from outside to inside — the dog went from outside into the lake.',
        },
        {
          question: 'Which adjective + preposition combination is correct?',
          options: [
            'interested about',
            'afraid from',
            'good at',
            'responsible on',
          ],
          correctIndex: 2,
          explanation: '"Good at" is the correct collocation. The others should be: interested in, afraid of, responsible for.',
        },
      ],
    },

    // ─── Lesson 6: Vị trí từ trong câu (Word Order) ────────────────────
    {
      id: 's1-l6',
      title: 'Word Order',
      titleVi: 'Vị trí từ trong câu',
      description: 'Understand the basic English sentence structure and where adjectives and adverbs should be placed.',
      subTopics: [
        {
          title: 'Cấu trúc S-V-O (Subject-Verb-Object)',
          content:
            'English follows a strict Subject-Verb-Object (SVO) word order. The subject comes first, then the verb, then the object. This is different from Vietnamese, which also uses SVO but with different placement of modifiers.',
          examples: [
            { english: 'I (S) read (V) books (O).', vietnamese: 'Tôi (S) đọc (V) sách (O).' },
            { english: 'She (S) loves (V) music (O).', vietnamese: 'Cô ấy (S) yêu (V) âm nhạc (O).' },
            { english: 'They (S) built (V) a house (O).', vietnamese: 'Họ (S) xây (V) một ngôi nhà (O).' },
          ],
          keyPoints: [
            'Basic order: Subject → Verb → Object',
            'Indirect + Direct Object: She gave him (IO) a book (DO)',
            'Adverbials (when, where, how) usually go at the end: I study English at home every day',
            'Time can also go at the start: Every day, I study English',
          ],
        },
        {
          title: 'Vị trí tính từ (Adjective Position)',
          content:
            'Adjectives in English go BEFORE the noun they describe (attributive position) or AFTER linking verbs like "be", "seem", "feel" (predicative position).',
          examples: [
            { english: 'She has a red car.', vietnamese: 'Cô ấy có một chiếc xe màu đỏ.' },
            { english: 'The car is red.', vietnamese: 'Chiếc xe màu đỏ.' },
            { english: 'He is a tall, handsome man.', vietnamese: 'Anh ấy là một người đàn ông cao, đẹp trai.' },
          ],
          keyPoints: [
            'Before noun (attributive): a beautiful garden, an old man',
            'After linking verb (predicative): The garden is beautiful',
            'Some adjectives only go after the verb: alone, asleep, afraid',
            'When multiple adjectives: opinion → size → age → color → origin → material',
          ],
        },
        {
          title: 'Vị trí trạng từ (Adverb Position)',
          content:
            'Adverb position depends on the type of adverb. Adverbs of frequency go before the main verb, adverbs of manner go after the verb or object, and adverbs of time usually go at the end.',
          examples: [
            { english: 'She always drinks coffee in the morning.', vietnamese: 'Cô ấy luôn uống cà phê vào buổi sáng.' },
            { english: 'He speaks English fluently.', vietnamese: 'Anh ấy nói tiếng Anh trôi chảy.' },
            { english: 'I will call you tomorrow.', vietnamese: 'Tôi sẽ gọi cho bạn ngày mai.' },
          ],
          keyPoints: [
            'Frequency (always, often, never): before main verb, after "be" — She always comes; She is always late',
            'Manner (slowly, carefully): after verb or object — She sings beautifully',
            'Time (yesterday, soon): usually at the end of the sentence',
            'Degree (very, really): before the adjective or adverb they modify — very cold',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which sentence has the correct word order?',
          options: [
            'Books read I every day.',
            'I read every day books.',
            'I read books every day.',
            'Every day I books read.',
          ],
          correctIndex: 2,
          explanation: 'English follows SVO + adverbial: I (S) read (V) books (O) every day (time adverbial).',
        },
        {
          question: 'Where should the adjective go? "She bought a ___ ."',
          options: [
            'dress beautiful long',
            'long beautiful dress',
            'beautiful long dress',
            'long dress beautiful',
          ],
          correctIndex: 2,
          explanation: 'Adjective order: opinion (beautiful) → size/length (long) → noun (dress).',
        },
        {
          question: 'Choose the correct adverb position: "She ___ late for class."',
          options: [
            'late is always',
            'always is late',
            'is always late',
            'is late always',
          ],
          correctIndex: 2,
          explanation: 'Adverbs of frequency go after "be": She is always late.',
        },
        {
          question: 'Which sentence is correct?',
          options: [
            'He speaks well English.',
            'He speaks English well.',
            'He well speaks English.',
            'Well he speaks English.',
          ],
          correctIndex: 1,
          explanation: 'Adverbs of manner go after the verb or object: He speaks English (object) well (manner adverb).',
        },
      ],
    },

    // ─── Lesson 7: Các thì cơ bản (Basic Tenses) ───────────────────────
    {
      id: 's1-l7',
      title: 'Basic Tenses',
      titleVi: 'Các thì cơ bản',
      description: 'Master the four most fundamental English tenses: Present Simple, Present Continuous, Past Simple, and Future Simple.',
      subTopics: [
        {
          title: 'Hiện tại đơn (Present Simple)',
          content:
            'The Present Simple is used for habits, routines, general truths, and permanent situations. With he/she/it, add -s or -es to the verb.',
          examples: [
            { english: 'I go to school every day.', vietnamese: 'Tôi đi học mỗi ngày.' },
            { english: 'She works in a hospital.', vietnamese: 'Cô ấy làm việc ở bệnh viện.' },
            { english: 'Water boils at 100°C.', vietnamese: 'Nước sôi ở 100°C.' },
          ],
          keyPoints: [
            'Form: S + V (I work) / S + V-s/es (She works) / S + don\'t/doesn\'t + V / Do/Does + S + V?',
            'Usage: habits, routines, general truths, schedules',
            'Signal words: always, usually, often, sometimes, every day/week/month',
            '3rd person singular: add -s/-es (works, watches, studies)',
          ],
        },
        {
          title: 'Hiện tại tiếp diễn (Present Continuous)',
          content:
            'The Present Continuous is used for actions happening right now, temporary situations, or planned future arrangements. Form: S + am/is/are + V-ing.',
          examples: [
            { english: 'I am studying English right now.', vietnamese: 'Tôi đang học tiếng Anh ngay bây giờ.' },
            { english: 'She is living in Ho Chi Minh City this month.', vietnamese: 'Cô ấy đang sống ở TP.HCM tháng này.' },
            { english: 'We are meeting our friends tomorrow.', vietnamese: 'Chúng tôi sẽ gặp bạn bè vào ngày mai.' },
          ],
          keyPoints: [
            'Form: S + am/is/are + V-ing (I am working / She is working)',
            'Usage: actions happening now, temporary situations, fixed future plans',
            'Signal words: now, right now, at the moment, currently, look!',
            'Stative verbs (know, like, want, believe) are NOT used in continuous form',
          ],
        },
        {
          title: 'Quá khứ đơn (Past Simple)',
          content:
            'The Past Simple describes completed actions in the past. Regular verbs add -ed; irregular verbs have special forms. Form: S + V-ed/V2.',
          examples: [
            { english: 'I visited my grandmother last weekend.', vietnamese: 'Tôi đã thăm bà cuối tuần trước.' },
            { english: 'She went to the market yesterday.', vietnamese: 'Cô ấy đã đi chợ hôm qua.' },
            { english: 'They didn\'t enjoy the movie.', vietnamese: 'Họ không thích bộ phim đó.' },
          ],
          keyPoints: [
            'Form: S + V-ed / V2 (regular: worked; irregular: went, saw, had)',
            'Negative: S + didn\'t + base verb (I didn\'t go)',
            'Question: Did + S + base verb? (Did you go?)',
            'Signal words: yesterday, last week, ago, in 2020',
          ],
        },
        {
          title: 'Tương lai đơn (Future Simple)',
          content:
            'The Future Simple (will + base verb) is used for decisions made at the moment of speaking, predictions, promises, and offers.',
          examples: [
            { english: 'I will help you with your homework.', vietnamese: 'Tôi sẽ giúp bạn làm bài tập.' },
            { english: 'It will rain tomorrow.', vietnamese: 'Ngày mai trời sẽ mưa.' },
            { english: 'She will be a great doctor one day.', vietnamese: 'Một ngày nào đó cô ấy sẽ là một bác sĩ giỏi.' },
          ],
          keyPoints: [
            'Form: S + will + base verb (I will go) / S + won\'t + base verb',
            'Usage: spontaneous decisions, predictions, promises, offers',
            'Question: Will + S + base verb? (Will you come?)',
            'Don\'t confuse with "be going to" (planned intentions)',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct form: "She ___ to work by bus every day."',
          options: ['go', 'goes', 'going', 'is going'],
          correctIndex: 1,
          explanation: 'Present Simple with "she" (3rd person) requires -es: "goes". "Every day" signals a routine.',
        },
        {
          question: 'Which sentence uses the Present Continuous correctly?',
          options: [
            'I am knowing the answer now.',
            'She is reading a book at the moment.',
            'They are go to school now.',
            'He is wanting a new car.',
          ],
          correctIndex: 1,
          explanation: '"Is reading" is correct — "read" is an action verb. "Know" and "want" are stative verbs and don\'t use continuous form.',
        },
        {
          question: 'Choose the correct past form: "They ___ a great time at the party last night."',
          options: ['have', 'had', 'has', 'having'],
          correctIndex: 1,
          explanation: '"Had" is the past form of "have". "Last night" indicates Past Simple tense.',
        },
        {
          question: 'Which use of "will" is correct for a spontaneous decision?',
          options: [
            'I will visit Paris next summer. (planned trip)',
            'I will answer the phone for you. (just decided)',
            'It will be cold in winter. (general prediction)',
            'She will graduate in June. (scheduled event)',
          ],
          correctIndex: 1,
          explanation: '"I will answer the phone for you" is a decision made at the moment of speaking — a spontaneous offer.',
        },
      ],
    },

    // ─── Lesson 8: Động từ nguyên mẫu và danh động từ ──────────────────
    {
      id: 's1-l8',
      title: 'Infinitive & Gerund',
      titleVi: 'Động từ nguyên mẫu và danh động từ',
      description: 'Learn the difference between infinitives (to + V) and gerunds (V-ing), and which verbs are followed by each form.',
      subTopics: [
        {
          title: 'Động từ nguyên mẫu (Infinitive: to + V)',
          content:
            'The infinitive is the base form of the verb with "to". It can function as a noun (subject or object), an adjective, or an adverb in a sentence.',
          examples: [
            { english: 'To learn English is important.', vietnamese: 'Học tiếng Anh là quan trọng.' },
            { english: 'She wants to travel abroad.', vietnamese: 'Cô ấy muốn đi du lịch nước ngoài.' },
            { english: 'I have a lot of work to do.', vietnamese: 'Tôi có nhiều việc phải làm.' },
          ],
          keyPoints: [
            'Can be the subject: To err is human.',
            'Can be the object of certain verbs: want to go, need to study',
            'Can express purpose: I came to help.',
            'After adjectives: It is hard to say.',
          ],
        },
        {
          title: 'Danh động từ (Gerund: V-ing)',
          content:
            'A gerund is the -ing form of a verb that functions as a noun. It can be the subject, object, or complement of a sentence.',
          examples: [
            { english: 'Swimming is good exercise.', vietnamese: 'Bơi lội là bài tập tốt.' },
            { english: 'I enjoy reading novels.', vietnamese: 'Tôi thích đọc tiểu thuyết.' },
            { english: 'She is good at cooking.', vietnamese: 'Cô ấy giỏi nấu ăn.' },
          ],
          keyPoints: [
            'Can be the subject: Learning English takes time.',
            'Can be the object of certain verbs: enjoy reading, finish studying',
            'After prepositions: interested in reading, good at cooking',
            'After "go" for activities: go swimming, go shopping',
          ],
        },
        {
          title: 'Động từ đi kèm to V (Verbs + Infinitive)',
          content:
            'Some verbs must be followed by an infinitive (to + V). Common examples include: want, need, decide, plan, hope, agree, offer, promise, refuse, learn.',
          examples: [
            { english: 'She decided to study abroad.', vietnamese: 'Cô ấy quyết định du học.' },
            { english: 'He agreed to help us.', vietnamese: 'Anh ấy đồng ý giúp chúng tôi.' },
            { english: 'They plan to visit Japan next year.', vietnamese: 'Họ dự định đến thăm Nhật Bản năm sau.' },
          ],
          keyPoints: [
            'Decision verbs: decide, choose → decided to leave',
            'Desire verbs: want, hope, wish, expect → want to come',
            'Promise/Offer: promise, offer, agree, refuse → agreed to go',
            'Other: need, plan, learn, afford, manage → managed to finish',
          ],
        },
        {
          title: 'Động từ đi kèm V-ing (Verbs + Gerund)',
          content:
            'Some verbs must be followed by a gerund (V-ing). Common examples include: enjoy, avoid, mind, finish, suggest, keep, practice, consider, deny, imagine.',
          examples: [
            { english: 'I enjoy listening to music.', vietnamese: 'Tôi thích nghe nhạc.' },
            { english: 'She avoided making mistakes.', vietnamese: 'Cô ấy đã tránh mắc lỗi.' },
            { english: 'He suggested going to the cinema.', vietnamese: 'Anh ấy đề nghị đi xem phim.' },
          ],
          keyPoints: [
            'Enjoy, like, love, hate → enjoy reading',
            'Avoid, mind, risk → avoided telling the truth',
            'Finish, stop, keep → kept talking',
            'Suggest, consider, deny, imagine → considered moving',
          ],
        },
        {
          title: 'Động từ đi kèm cả hai (Verbs + Infinitive or Gerund)',
          content:
            'Some verbs can be followed by either an infinitive or a gerund, but the meaning may change. With some verbs (like begin, start, continue) the meaning is similar; with others (like remember, stop, forget) the meaning is very different.',
          examples: [
            { english: 'I remember locking the door. (= I locked it, and I recall doing it)', vietnamese: 'Tôi nhớ đã khóa cửa.' },
            { english: 'Please remember to lock the door. (= Don\'t forget to do it)', vietnamese: 'Nhớ khóa cửa nhé.' },
            { english: 'She stopped smoking. (= She quit the habit)', vietnamese: 'Cô ấy đã bỏ hút thuốc.' },
          ],
          keyPoints: [
            'remember + V-ing = recall a past action; remember + to V = remember to do something',
            'stop + V-ing = quit a habit; stop + to V = stop in order to do something else',
            'forget + V-ing = forget something you did; forget + to V = forget to do something',
            'begin/start/continue + V-ing or to V = little or no difference in meaning',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct form: "She enjoys ___ in the park."',
          options: ['walk', 'to walk', 'walking', 'walked'],
          correctIndex: 2,
          explanation: '"Enjoy" is always followed by a gerund (V-ing): enjoys walking.',
        },
        {
          question: 'Which sentence uses the infinitive correctly?',
          options: [
            'She decided leaving early.',
            'She decided to leave early.',
            'She decided leave early.',
            'She decided to leaving early.',
          ],
          correctIndex: 1,
          explanation: '"Decide" is followed by an infinitive: decided to leave.',
        },
        {
          question: '"I stopped ___ and looked at the map." What form completes: stopped in order to look?',
          options: ['driving', 'to drive', 'drive', 'drove'],
          correctIndex: 1,
          explanation: '"Stop + to V" means stopping in order to do something else: stopped to drive (stopped what I was doing in order to drive).',
        },
        {
          question: 'Which verb can be followed by BOTH infinitive and gerund with LITTLE difference in meaning?',
          options: ['remember', 'stop', 'begin', 'forget'],
          correctIndex: 2,
          explanation: '"Begin" (like start, continue) can be followed by either form with little meaning difference: It began raining / It began to rain.',
        },
      ],
    },
  ],
};
