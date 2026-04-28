import type { Stage } from './grammar-types';

export const stage2: Stage = {
  id: 'stage-2',
  level: 'A2-B1',
  title: 'Intermediate',
  titleVi: 'Trung cấp',
  description: 'Build on your foundation with more complex tenses, modal verbs, comparisons, conjunctions, and conditional sentences.',
  color: 'amber',
  lessons: [
    // ─── Lesson 1: Các thì tiếp theo (More Tenses) ─────────────────────
    {
      id: 's2-l1',
      title: 'More Tenses',
      titleVi: 'Các thì tiếp theo',
      description: 'Expand your tense knowledge with Present Perfect, Past Continuous, Past Perfect, Be going to, and Present Perfect Continuous.',
      subTopics: [
        {
          title: 'Hiện tại hoàn thành (Present Perfect)',
          content:
            'The Present Perfect connects the past to the present. It describes actions that happened at an unspecified time in the past, or actions that started in the past and continue to the present.',
          examples: [
            { english: 'I have visited Japan twice.', vietnamese: 'Tôi đã đến Nhật Bản hai lần.' },
            { english: 'She has lived here since 2015.', vietnamese: 'Cô ấy đã sống ở đây từ năm 2015.' },
            { english: 'They have just finished dinner.', vietnamese: 'Họ vừa ăn tối xong.' },
          ],
          keyPoints: [
            'Form: S + have/has + V3 (past participle)',
            'Unspecified past: I have seen that movie. (when? — not important)',
            'With since/for: has lived here since 2015 / for 9 years',
            'Signal words: already, yet, just, ever, never, since, for, recently',
          ],
        },
        {
          title: 'Quá khứ tiếp diễn (Past Continuous)',
          content:
            'The Past Continuous describes an action that was in progress at a specific time in the past, or an action that was interrupted by another action.',
          examples: [
            { english: 'I was reading when the phone rang.', vietnamese: 'Tôi đang đọc sách thì điện thoại reo.' },
            { english: 'They were playing football at 4 p.m. yesterday.', vietnamese: 'Họ đang chơi bóng đá lúc 4 giờ chiều hôm qua.' },
            { english: 'While she was cooking, he was cleaning the house.', vietnamese: 'Trong khi cô ấy nấu ăn, anh ấy dọn dẹp nhà cửa.' },
          ],
          keyPoints: [
            'Form: S + was/were + V-ing',
            'Action in progress at a past time: At 8 p.m., I was studying.',
            'Interrupted action: I was sleeping when the alarm went off.',
            'Parallel actions: While she was reading, he was watching TV.',
          ],
        },
        {
          title: 'Quá khứ hoàn thành (Past Perfect)',
          content:
            'The Past Perfect expresses an action that was completed before another action or time in the past. It shows the "past before the past".',
          examples: [
            { english: 'She had left before I arrived.', vietnamese: 'Cô ấy đã đi trước khi tôi đến.' },
            { english: 'They had already eaten when we got there.', vietnamese: 'Họ đã ăn xong khi chúng tôi đến nơi.' },
            { english: 'I realized I had forgotten my wallet.', vietnamese: 'Tôi nhận ra mình đã quên ví.' },
          ],
          keyPoints: [
            'Form: S + had + V3 (past participle)',
            'Used when comparing two past events: the earlier one uses Past Perfect',
            'Signal words: already, just, before, after, by the time',
            'Often paired with Past Simple: had finished before she called',
          ],
        },
        {
          title: 'Tương lai gần (Be going to / Present Continuous for future)',
          content:
            '"Be going to" expresses plans and intentions, or predictions based on present evidence. The Present Continuous can express fixed future arrangements.',
          examples: [
            { english: 'I am going to study medicine next year.', vietnamese: 'Tôi sẽ học y vào năm sau.' },
            { english: 'Look at those clouds! It is going to rain.', vietnamese: 'Nhìn những đám mây kia! Trời sắp mưa rồi.' },
            { english: 'We are flying to Da Nang tomorrow.', vietnamese: 'Chúng tôi sẽ bay đi Đà Nẵng ngày mai.' },
          ],
          keyPoints: [
            'be going to + V: plans/intentions → I\'m going to learn Japanese.',
            'be going to + V: predictions with evidence → It\'s going to rain.',
            'Present Continuous: fixed arrangements → I\'m meeting her at 3.',
            'will vs. going to: will = spontaneous; going to = planned',
          ],
        },
        {
          title: 'Hiện tại hoàn thành tiếp diễn (Present Perfect Continuous)',
          content:
            'The Present Perfect Continuous emphasizes the duration of an action that started in the past and is still continuing, or has recently stopped with visible results.',
          examples: [
            { english: 'I have been waiting for two hours.', vietnamese: 'Tôi đã đợi hai tiếng rồi.' },
            { english: 'She has been working here since 2019.', vietnamese: 'Cô ấy đã làm việc ở đây từ năm 2019.' },
            { english: 'He is tired because he has been running.', vietnamese: 'Anh ấy mệt vì đã chạy bộ.' },
          ],
          keyPoints: [
            'Form: S + have/has + been + V-ing',
            'Emphasizes duration: have been studying for 3 hours',
            'Recently finished with result: I\'m sweaty — I\'ve been exercising',
            'With for/since: have been living here for 5 years / since 2019',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct tense: "I ___ three countries this year."',
          options: ['visited', 'have visited', 'was visiting', 'had visited'],
          correctIndex: 1,
          explanation: 'Present Perfect is used for experiences in an unfinished time period ("this year").',
        },
        {
          question: 'Which sentence correctly uses the Past Continuous?',
          options: [
            'I was watch TV when she called.',
            'I was watching TV when she called.',
            'I watched TV when she was calling.',
            'I were watching TV when she called.',
          ],
          correctIndex: 1,
          explanation: 'Past Continuous: was/were + V-ing. "I was watching" describes the action in progress when it was interrupted.',
        },
        {
          question: '"By the time we arrived, the movie ___ ." Choose the correct form.',
          options: ['started', 'has started', 'had started', 'was starting'],
          correctIndex: 2,
          explanation: 'Past Perfect (had started) shows that the movie started before we arrived — the "past before the past".',
        },
        {
          question: 'Which sentence uses "be going to" for a prediction based on present evidence?',
          options: [
            'I am going to visit my grandmother next week.',
            'She is going to start a new job soon.',
            'Look at that car! It is going to crash!',
            'We are going to have dinner at 7.',
          ],
          correctIndex: 2,
          explanation: '"It is going to crash" is a prediction based on visible evidence (the car heading toward danger). The others are plans/intentions.',
        },
      ],
    },

    // ─── Lesson 2: Sự hòa hợp chủ ngữ và động từ (Subject-Verb Agreement) ──
    {
      id: 's2-l2',
      title: 'Subject-Verb Agreement',
      titleVi: 'Sự hòa hợp chủ ngữ và động từ',
      description: 'Learn the rules for making verbs agree with their subjects in number — singular or plural.',
      subTopics: [
        {
          title: 'Chủ ngữ số ít / số nhiều (Singular / Plural Subjects)',
          content:
            'A singular subject takes a singular verb, and a plural subject takes a plural verb. This is the most basic rule of subject-verb agreement.',
          examples: [
            { english: 'The cat sleeps on the sofa.', vietnamese: 'Con mèo ngủ trên ghế sofa.' },
            { english: 'The cats sleep on the sofa.', vietnamese: 'Những con mèo ngủ trên ghế sofa.' },
            { english: 'My brother works in a bank.', vietnamese: 'Anh trai tôi làm việc ở ngân hàng.' },
          ],
          keyPoints: [
            'Singular subject → singular verb: He works. / She is. / It has.',
            'Plural subject → plural verb: They work. / We are. / They have.',
            'Don\'t be confused by phrases between subject and verb: The box of chocolates IS on the table.',
            'I → plural verb form (I work, I am); you → plural verb form',
          ],
        },
        {
          title: 'Chủ ngữ kết hợp với and (Subjects joined by "and")',
          content:
            'When two or more subjects are joined by "and", they usually take a plural verb. However, if the subjects refer to the same person or thing, use a singular verb.',
          examples: [
            { english: 'Tom and Mary are classmates.', vietnamese: 'Tom và Mary là bạn cùng lớp.' },
            { english: 'Bread and butter is my usual breakfast.', vietnamese: 'Bánh mì bơ là bữa sáng thường ngày của tôi.' },
            { english: 'The writer and teacher is speaking now.', vietnamese: 'Nhà văn kiêm giáo viên đang phát biểu.' },
          ],
          keyPoints: [
            'Two different subjects → plural: Tom and Mary are here.',
            'Same person/thing → singular: The writer and teacher is... (one person with two roles)',
            'Fixed pairs (bread and butter, fish and chips) → singular',
            'Each/every + singular + and + singular → singular verb',
          ],
        },
        {
          title: 'Each / Every + singular',
          content:
            'When "each" or "every" comes before a singular subject, the verb is singular — even if two or more items are connected by "and".',
          examples: [
            { english: 'Every student has a textbook.', vietnamese: 'Mỗi học sinh đều có sách giáo khoa.' },
            { english: 'Each boy and each girl is required to attend.', vietnamese: 'Mỗi nam sinh và nữ sinh đều phải tham dự.' },
            { english: 'Every morning and every evening is beautiful here.', vietnamese: 'Mỗi buổi sáng và buổi tối ở đây đều đẹp.' },
          ],
          keyPoints: [
            'Every + singular noun → singular verb: Every child needs love.',
            'Each + singular noun → singular verb: Each room has a window.',
            'Each/every + N1 + and + N2 → singular verb: Each boy and girl is...',
            '"Each of" + plural noun → singular verb: Each of the students is ready.',
          ],
        },
        {
          title: 'Số lượng + of + noun (Quantities + of + noun)',
          content:
            'The verb agrees with the noun after "of", not with the quantifier. With fractions and percentages, the verb depends on whether the noun is countable or uncountable.',
          examples: [
            { english: 'Most of the water is polluted.', vietnamese: 'Phần lớn nước bị ô nhiễm.' },
            { english: 'Most of the students are present.', vietnamese: 'Phần lớn học sinh có mặt.' },
            { english: 'Two-thirds of the land is unused.', vietnamese: 'Hai phần ba diện tích đất chưa sử dụng.' },
          ],
          keyPoints: [
            'Quantifier + of + uncountable noun → singular verb: Most of the water is...',
            'Quantifier + of + plural countable noun → plural verb: Most of the students are...',
            'Fractions/percentages follow the same rule: 50% of the money is / 50% of the people are',
            'A number of + plural → plural (many); The number of + plural → singular',
          ],
        },
        {
          title: 'Danh từ tập hợp (Collective Nouns)',
          content:
            'Collective nouns (family, team, group, audience, class) can take either singular or plural verbs depending on whether the group acts as one unit or as individuals.',
          examples: [
            { english: 'My family is large.', vietnamese: 'Gia đình tôi đông đúc.' },
            { english: 'My family are arguing about the trip.', vietnamese: 'Gia đình tôi đang tranh cãi về chuyến đi.' },
            { english: 'The team has won the championship.', vietnamese: 'Đội đã giành chức vô địch.' },
          ],
          keyPoints: [
            'As one unit → singular: The team is winning. (acting together)',
            'As individuals → plural: The team are arguing. (individual opinions)',
            'American English prefers singular; British English allows both',
            'Police/people always plural: The police are coming.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct verb: "The list of items ___ on the desk."',
          options: ['are', 'is', 'were', 'have been'],
          correctIndex: 1,
          explanation: 'The subject is "list" (singular), not "items". The phrase "of items" is a modifier. So the verb is "is".',
        },
        {
          question: '"Every man, woman, and child ___ given a gift." Choose the correct verb.',
          options: ['were', 'are', 'was', 'have been'],
          correctIndex: 2,
          explanation: '"Every" before singular nouns joined by "and" takes a singular verb: was given.',
        },
        {
          question: '"A number of students ___ absent today." Choose the correct verb.',
          options: ['is', 'was', 'are', 'has been'],
          correctIndex: 2,
          explanation: '"A number of" means "many" and takes a plural verb: are absent. (Contrast: "The number of students is 30.")',
        },
        {
          question: 'Which sentence is correct?',
          options: [
            'The police is coming.',
            'The police are coming.',
            'The police comes.',
            'The police has come.',
          ],
          correctIndex: 1,
          explanation: '"Police" is always treated as a plural noun and takes a plural verb: The police are coming.',
        },
      ],
    },

    // ─── Lesson 3: Động từ khuyết thiếu (Modal Verbs) ──────────────────
    {
      id: 's2-l3',
      title: 'Modal Verbs',
      titleVi: 'Động từ khuyết thiếu',
      description: 'Understand how to use modal verbs to express ability, possibility, permission, obligation, advice, and predictions.',
      subTopics: [
        {
          title: 'can / could',
          content:
            '"Can" expresses present ability, informal permission, or possibility. "Could" expresses past ability, polite requests, or future possibility.',
          examples: [
            { english: 'She can speak three languages.', vietnamese: 'Cô ấy có thể nói ba ngôn ngữ.' },
            { english: 'Could you help me, please?', vietnamese: 'Bạn có thể giúp tôi được không?' },
            { english: 'I could swim when I was five.', vietnamese: 'Tôi có thể bơi khi tôi năm tuổi.' },
          ],
          keyPoints: [
            'can = present ability: I can drive.',
            'could = past ability: I could run fast when I was young.',
            'could = polite request: Could you open the window?',
            'can\'t = impossibility or prohibition: It can\'t be true. / You can\'t park here.',
          ],
        },
        {
          title: 'may / might',
          content:
            '"May" and "might" express possibility and permission. "May" is slightly more certain and is used for formal permission. "Might" suggests a lower probability.',
          examples: [
            { english: 'It may rain later this afternoon.', vietnamese: 'Chiều nay trời có thể mưa.' },
            { english: 'May I use your phone?', vietnamese: 'Tôi có thể dùng điện thoại của bạn không?' },
            { english: 'She might come to the party.', vietnamese: 'Cô ấy có thể sẽ đến bữa tiệc.' },
          ],
          keyPoints: [
            'may = possibility (~50%): It may snow tomorrow.',
            'might = weaker possibility (~30%): She might come.',
            'may = formal permission: May I leave early?',
            'may/might + have + V3 = past possibility: She may have missed the bus.',
          ],
        },
        {
          title: 'must',
          content:
            '"Must" expresses strong obligation (rules, laws) or logical certainty (deduction). For prohibition, use "must not" (mustn\'t).',
          examples: [
            { english: 'You must wear a seatbelt in the car.', vietnamese: 'Bạn phải thắt dây an toàn trong xe.' },
            { english: 'She must be very tired after the long trip.', vietnamese: 'Cô ấy chắc hẳn rất mệt sau chuyến đi dài.' },
            { english: 'You mustn\'t smoke in the hospital.', vietnamese: 'Bạn không được hút thuốc trong bệnh viện.' },
          ],
          keyPoints: [
            'must = obligation (speaker\'s authority): I must study harder.',
            'must = strong deduction: She must be at home — the lights are on.',
            'mustn\'t = prohibition: You mustn\'t touch that.',
            'Don\'t have to ≠ mustn\'t: don\'t have to = not necessary; mustn\'t = prohibited',
          ],
        },
        {
          title: 'should',
          content:
            '"Should" gives advice, recommendations, or expresses expectations. It is less strong than "must".',
          examples: [
            { english: 'You should see a doctor.', vietnamese: 'Bạn nên đi khám bác sĩ.' },
            { english: 'She should be here by now.', vietnamese: 'Cô ấy lẽ ra đã phải ở đây rồi.' },
            { english: 'Students should review their lessons regularly.', vietnamese: 'Học sinh nên ôn tập bài thường xuyên.' },
          ],
          keyPoints: [
            'should = advice/recommendation: You should exercise more.',
            'should = expectation: The bus should arrive soon.',
            'shouldn\'t = advice against: You shouldn\'t eat too much sugar.',
            'should + have + V3 = past regret/criticism: You should have told me earlier.',
          ],
        },
        {
          title: 'will / would',
          content:
            '"Will" expresses future certainty, willingness, or spontaneous decisions. "Would" is used for polite requests, offers, and hypothetical situations.',
          examples: [
            { english: 'I will call you later.', vietnamese: 'Tôi sẽ gọi cho bạn sau.' },
            { english: 'Would you like some tea?', vietnamese: 'Bạn có muốn uống trà không?' },
            { english: 'She would help if she had time.', vietnamese: 'Cô ấy sẽ giúp nếu cô ấy có thời gian.' },
          ],
          keyPoints: [
            'will = future certainty: The sun will rise at 6 a.m.',
            'will = willingness: I\'ll help you with that.',
            'would = polite request: Would you mind closing the door?',
            'would = hypothetical: I would travel if I had money.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct modal: "___ you pass the salt, please?"',
          options: ['Can', 'Will', 'Could', 'Must'],
          correctIndex: 2,
          explanation: '"Could you..." is a polite way to make a request. It is more polite than "Can you...".',
        },
        {
          question: 'Which sentence uses "must" for a logical deduction?',
          options: [
            'You must finish your homework.',
            'She must be the new teacher — I saw her in the staff room.',
            'You must not park here.',
            'I must go to the bank today.',
          ],
          correctIndex: 1,
          explanation: '"She must be the new teacher" is a deduction based on evidence (seeing her in the staff room), not an obligation.',
        },
        {
          question: '"You ___ eat in the library — it\'s not allowed." Choose the correct modal.',
          options: ['don\'t have to', 'mustn\'t', 'shouldn\'t', 'might not'],
          correctIndex: 1,
          explanation: '"Mustn\'t" expresses prohibition — it is not allowed. "Don\'t have to" would mean it\'s not necessary (but allowed).',
        },
        {
          question: '"You ___ have told me earlier! Now it\'s too late." Which modal expresses regret/criticism about the past?',
          options: ['must', 'should', 'can', 'would'],
          correctIndex: 1,
          explanation: '"Should have + V3" expresses regret or criticism about a past action: You should have told me earlier.',
        },
      ],
    },

    // ─── Lesson 4: So sánh (Comparison) ────────────────────────────────
    {
      id: 's2-l4',
      title: 'Comparison',
      titleVi: 'So sánh',
      description: 'Learn how to compare things using equal comparison, comparative, superlative, and double comparative structures.',
      subTopics: [
        {
          title: 'So sánh bằng (as...as)',
          content:
            'The "as + adjective/adverb + as" structure is used to say that two things are equal. The negative form is "not as...as" or "not so...as".',
          examples: [
            { english: 'She is as tall as her brother.', vietnamese: 'Cô ấy cao bằng anh trai.' },
            { english: 'This book is not as interesting as that one.', vietnamese: 'Quyển sách này không hay bằng quyển kia.' },
            { english: 'He runs as fast as a professional athlete.', vietnamese: 'Anh ấy chạy nhanh như vận động viên chuyên nghiệp.' },
          ],
          keyPoints: [
            'as + adj/adv + as: She is as smart as him.',
            'not as/so + adj/adv + as: This is not as hard as I thought.',
            'Use the base form (not comparative): as tall as ✓, as taller as ✗',
            'With nouns: as many + plural noun + as / as much + uncountable + as',
          ],
        },
        {
          title: 'So sánh hơn (Comparative)',
          content:
            'The comparative is used to compare two things. For short adjectives, add -er + than. For long adjectives, use more + adjective + than.',
          examples: [
            { english: 'She is taller than her sister.', vietnamese: 'Cô ấy cao hơn chị gái.' },
            { english: 'This problem is more difficult than the last one.', vietnamese: 'Vấn đề này khó hơn vấn đề trước.' },
            { english: 'He works harder than anyone else in the team.', vietnamese: 'Anh ấy làm việc chăm chỉ hơn bất kỳ ai trong nhóm.' },
          ],
          keyPoints: [
            'Short adjectives (1 syllable): adj + -er + than → taller, faster, older',
            'Long adjectives (2+ syllables): more + adj + than → more beautiful, more expensive',
            'Irregular: good → better, bad → worse, far → farther/further',
            'Adjectives ending in -y: change y to i + -er → happier, easier',
          ],
        },
        {
          title: 'So sánh nhất (Superlative)',
          content:
            'The superlative is used to compare three or more things. For short adjectives, use the + adj + -est. For long adjectives, use the most + adjective.',
          examples: [
            { english: 'Mount Everest is the highest mountain in the world.', vietnamese: 'Núi Everest là ngọn núi cao nhất thế giới.' },
            { english: 'She is the most intelligent student in the class.', vietnamese: 'Cô ấy là học sinh thông minh nhất lớp.' },
            { english: 'This is the best restaurant in town.', vietnamese: 'Đây là nhà hàng tốt nhất trong thành phố.' },
          ],
          keyPoints: [
            'Short adjectives: the + adj + -est → the tallest, the smallest',
            'Long adjectives: the most + adj → the most important',
            'Irregular: the best, the worst, the farthest/furthest',
            'Always use "the" before the superlative form',
          ],
        },
        {
          title: 'So sánh kép (Double Comparative)',
          content:
            'The double comparative structure "the + comparative..., the + comparative..." shows that two changes happen together — when one thing increases, another thing also changes.',
          examples: [
            { english: 'The harder you study, the better results you get.', vietnamese: 'Bạn càng học chăm chỉ, kết quả càng tốt.' },
            { english: 'The more you practice, the more confident you become.', vietnamese: 'Bạn càng luyện tập nhiều, bạn càng trở nên tự tin.' },
            { english: 'The earlier you start, the sooner you finish.', vietnamese: 'Bạn càng bắt đầu sớm, bạn càng hoàn thành nhanh.' },
          ],
          keyPoints: [
            'Structure: The + comparative + S + V, the + comparative + S + V',
            'Both clauses use the comparative form (not superlative)',
            'Short: the + adj-er; Long: the + more + adj',
            'Can also be used with adverbs: The faster you drive, the more dangerous it is',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct form: "This bag is ___ that one."',
          options: ['as heavy as', 'as heavier as', 'so heavy than', 'more heavy as'],
          correctIndex: 0,
          explanation: 'Equal comparison uses the base form: as + heavy + as.',
        },
        {
          question: 'What is the comparative form of "good"?',
          options: ['gooder', 'more good', 'better', 'best'],
          correctIndex: 2,
          explanation: '"Good" is irregular: good → better (comparative) → the best (superlative).',
        },
        {
          question: '"She is ___ student in the whole school." Choose the correct form.',
          options: ['the most smartest', 'the smartest', 'smartest', 'more smarter'],
          correctIndex: 1,
          explanation: 'Short adjective "smart" → superlative: the smartest. Never double up: "most smartest" is incorrect.',
        },
        {
          question: 'Complete: "___ you read, ___ you know."',
          options: [
            'The more / the more',
            'The most / the most',
            'More / more',
            'The more / the most',
          ],
          correctIndex: 0,
          explanation: 'Double comparative structure: The more you read, the more you know. Both parts use "the + comparative".',
        },
      ],
    },

    // ─── Lesson 5: Liên từ (Conjunctions) ──────────────────────────────
    {
      id: 's2-l5',
      title: 'Conjunctions',
      titleVi: 'Liên từ',
      description: 'Master coordinating, subordinating, and correlative conjunctions to connect ideas logically.',
      subTopics: [
        {
          title: 'Liên từ đẳng lập (Coordinating Conjunctions: FANBOYS)',
          content:
            'Coordinating conjunctions connect words, phrases, or clauses of equal rank. Remember FANBOYS: For, And, Nor, But, Or, Yet, So.',
          examples: [
            { english: 'I like tea and coffee.', vietnamese: 'Tôi thích trà và cà phê.' },
            { english: 'She was tired but happy.', vietnamese: 'Cô ấy mệt nhưng vui vẻ.' },
            { english: 'Study hard, or you will fail the exam.', vietnamese: 'Học chăm chỉ, nếu không bạn sẽ trượt kỳ thi.' },
          ],
          keyPoints: [
            'For = because: He was late, for his car broke down.',
            'And = addition: She speaks English and French.',
            'Nor = negative addition: She neither called nor wrote.',
            'But = contrast: I\'m tired but happy.',
            'Or = alternative: Tea or coffee?',
            'Yet = contrast (like but): She is strict yet fair.',
            'So = result: It rained, so we stayed home.',
          ],
        },
        {
          title: 'Liên từ chính phụ (Subordinating Conjunctions)',
          content:
            'Subordinating conjunctions connect a dependent clause to an independent clause. They show relationships such as cause, contrast, time, condition, and purpose.',
          examples: [
            { english: 'Because it was raining, we stayed indoors.', vietnamese: 'Vì trời mưa, chúng tôi ở trong nhà.' },
            { english: 'Although she was tired, she kept working.', vietnamese: 'Mặc dù mệt, cô ấy vẫn tiếp tục làm việc.' },
            { english: 'I will wait until you come back.', vietnamese: 'Tôi sẽ đợi cho đến khi bạn trở lại.' },
          ],
          keyPoints: [
            'Cause: because, since, as → Because it was cold, I wore a jacket.',
            'Contrast: although, even though, while → Although he tried, he failed.',
            'Time: when, while, before, after, until, since → After she left, I cried.',
            'Condition: if, unless, provided that → Unless you study, you won\'t pass.',
          ],
        },
        {
          title: 'Liên từ tương quan (Correlative Conjunctions)',
          content:
            'Correlative conjunctions work in pairs to connect equal elements. They must be followed by parallel structures.',
          examples: [
            { english: 'You can either have tea or coffee.', vietnamese: 'Bạn có thể chọn trà hoặc cà phê.' },
            { english: 'Neither John nor Mary was at the meeting.', vietnamese: 'Cả John lẫn Mary đều không có mặt tại cuộc họp.' },
            { english: 'She is not only intelligent but also hardworking.', vietnamese: 'Cô ấy không chỉ thông minh mà còn chăm chỉ.' },
          ],
          keyPoints: [
            'either...or → choice between two: Either you leave or I will call the police.',
            'neither...nor → not this and not that: Neither Tom nor Jane came.',
            'not only...but also → addition: She is not only kind but also generous.',
            'both...and → two things together: Both my brother and my sister live in Hanoi.',
            'Verb agreement: with either/or and neither/nor, the verb matches the nearer subject',
          ],
        },
      ],
      quiz: [
        {
          question: '"She is rich, ___ she lives a simple life." Choose the correct conjunction.',
          options: ['so', 'and', 'yet', 'for'],
          correctIndex: 2,
          explanation: '"Yet" introduces a contrast or surprise — being rich but living simply is unexpected.',
        },
        {
          question: 'Which sentence uses a subordinating conjunction correctly?',
          options: [
            'She stayed home because of she was sick.',
            'Although she was tired, but she continued.',
            'I will go unless it rains.',
            'Since the cold weather, I wore a coat.',
          ],
          correctIndex: 2,
          explanation: '"Unless" means "if not" and is a subordinating conjunction. The other options have errors: "because of" needs a noun, "although...but" is redundant, "since" needs a clause.',
        },
        {
          question: '"Neither the teacher nor the students ___ aware of the change." Choose the correct verb.',
          options: ['is', 'was', 'were', 'has been'],
          correctIndex: 2,
          explanation: 'With neither...nor, the verb agrees with the nearer subject ("students" = plural) → were.',
        },
        {
          question: 'Which correlative conjunction pair means "addition of two positive things"?',
          options: ['either...or', 'neither...nor', 'not only...but also', 'whether...or'],
          correctIndex: 2,
          explanation: '"Not only...but also" adds two positive things: She is not only smart but also kind.',
        },
      ],
    },

    // ─── Lesson 6: Mệnh đề trạng ngữ cơ bản ───────────────────────────
    {
      id: 's2-l6',
      title: 'Basic Adverbial Clauses',
      titleVi: 'Mệnh đề trạng ngữ cơ bản',
      description: 'Learn to use adverbial clauses of time, reason, purpose, and result to add detail and complexity to your sentences.',
      subTopics: [
        {
          title: 'Mệnh đề thời gian (Adverbial Clauses of Time)',
          content:
            'Adverbial clauses of time tell us when something happens. They are introduced by subordinating conjunctions such as when, while, before, after, until, and since.',
          examples: [
            { english: 'When I arrived, the meeting had already started.', vietnamese: 'Khi tôi đến, cuộc họp đã bắt đầu rồi.' },
            { english: 'While she was cooking, he set the table.', vietnamese: 'Trong khi cô ấy nấu ăn, anh ấy bày bàn.' },
            { english: 'I will wait until you finish your work.', vietnamese: 'Tôi sẽ đợi cho đến khi bạn làm xong việc.' },
          ],
          keyPoints: [
            'when = at that time: When I was young, I loved cartoons.',
            'while = during that time (two actions at once): While I studied, she slept.',
            'before/after = sequence: After we ate, we went for a walk.',
            'until = up to a point: Wait until I return.',
            'since = from that time: I have been happy since I moved here.',
          ],
        },
        {
          title: 'Mệnh đề nguyên nhân (Adverbial Clauses of Reason)',
          content:
            'Adverbial clauses of reason explain why something happens. They are introduced by because, since, or as.',
          examples: [
            { english: 'Because she was ill, she didn\'t go to school.', vietnamese: 'Vì cô ấy ốm nên không đi học.' },
            { english: 'Since you are here, let\'s start the meeting.', vietnamese: 'Vì bạn đã ở đây, chúng ta bắt đầu cuộc họp thôi.' },
            { english: 'As it was getting late, we decided to go home.', vietnamese: 'Vì trời đã muộn, chúng tôi quyết định về nhà.' },
          ],
          keyPoints: [
            'because = strongest reason: I stayed home because I was sick.',
            'since/as = reason that is already known: Since you\'re here, help me.',
            '"Because" answers "why?"; "since/as" is more like "given that"',
            'Don\'t confuse "because" (clause) with "because of" (noun phrase)',
          ],
        },
        {
          title: 'Mệnh đề mục đích (Adverbial Clauses of Purpose)',
          content:
            'Adverbial clauses of purpose explain the intention behind an action. They are introduced by "so that" or "in order that" and often use a modal verb (can, could, will, would) in the purpose clause.',
          examples: [
            { english: 'She studies hard so that she can pass the exam.', vietnamese: 'Cô ấy học chăm chỉ để có thể qua kỳ thi.' },
            { english: 'He left early in order that he would arrive on time.', vietnamese: 'Anh ấy đi sớm để đến đúng giờ.' },
            { english: 'I saved money so that I could buy a house.', vietnamese: 'Tôi tiết kiệm tiền để có thể mua nhà.' },
          ],
          keyPoints: [
            'so that + can/will (present/future reference): Study so that you can pass.',
            'so that + could/would (past reference): He ran so that he could catch the bus.',
            'in order that = more formal version of so that',
            'Don\'t confuse with "in order to + V": I study in order to pass.',
          ],
        },
        {
          title: 'Mệnh đề kết quả (Adverbial Clauses of Result)',
          content:
            'Adverbial clauses of result describe the consequence of an action or situation. They use "so...that" or "such...that" structures.',
          examples: [
            { english: 'The movie was so boring that I fell asleep.', vietnamese: 'Bộ phim chán quá đến nỗi tôi ngủ gục.' },
            { english: 'It was such a good book that I read it twice.', vietnamese: 'Đó là một quyển sách hay đến nỗi tôi đọc hai lần.' },
            { english: 'She spoke so fast that nobody could understand her.', vietnamese: 'Cô ấy nói nhanh đến nỗi không ai hiểu được.' },
          ],
          keyPoints: [
            'so + adj/adv + that: She was so tired that she fell asleep immediately.',
            'such + (a/an) + adj + noun + that: It was such a cold day that we stayed inside.',
            'so + much/many/few/little + noun + that: There was so much rain that the street flooded.',
            '"so" modifies adjectives/adverbs; "such" modifies noun phrases',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct conjunction: "___ I was walking home, it started to rain."',
          options: ['Because', 'While', 'So that', 'Such'],
          correctIndex: 1,
          explanation: '"While" indicates two actions happening at the same time — walking home and the rain starting.',
        },
        {
          question: '"She spoke ___ quietly ___ nobody could hear her." Choose the correct pair.',
          options: ['such / that', 'so / that', 'such / as', 'so / as'],
          correctIndex: 1,
          explanation: '"So + adverb + that" is the correct result clause structure: so quietly that nobody could hear her.',
        },
        {
          question: 'Which sentence expresses PURPOSE?',
          options: [
            'He was so tired that he went to bed early.',
            'She saved money so that she could travel abroad.',
            'Because it rained, we stayed home.',
            'When I arrived, they had already left.',
          ],
          correctIndex: 1,
          explanation: '"So that she could travel abroad" expresses the purpose/intention of saving money.',
        },
        {
          question: '"It was ___ a difficult test that most students failed." Choose the correct word.',
          options: ['so', 'such', 'very', 'too'],
          correctIndex: 1,
          explanation: '"Such + a + adjective + noun + that": such a difficult test that most students failed.',
        },
      ],
    },

    // ─── Lesson 7: Câu điều kiện loại 0, 1, 2 (Conditionals) ──────────
    {
      id: 's2-l7',
      title: 'Conditionals (Zero, First, Second)',
      titleVi: 'Câu điều kiện loại 0, 1, 2',
      description: 'Master the three most common conditional patterns: zero conditional (facts), first conditional (real possibilities), and second conditional (unreal/hypothetical).',
      subTopics: [
        {
          title: 'Câu điều kiện loại 0 (Zero Conditional)',
          content:
            'The zero conditional describes general truths, scientific facts, and habits. Both clauses use the Present Simple. It means "if this happens, that always happens".',
          examples: [
            { english: 'If you heat water to 100°C, it boils.', vietnamese: 'Nếu bạn đun nước đến 100°C, nước sẽ sôi.' },
            { english: 'If it rains, the ground gets wet.', vietnamese: 'Nếu trời mưa, mặt đất sẽ ướt.' },
            { english: 'If you mix red and blue, you get purple.', vietnamese: 'Nếu bạn trộn đỏ và xanh, bạn sẽ có màu tím.' },
          ],
          keyPoints: [
            'Form: If + Present Simple, Present Simple',
            'Both clauses can use Present Simple in any order',
            'Used for: facts, rules, habits, scientific truths',
            '"When" can replace "if" with no change in meaning: When it rains, the ground gets wet.',
          ],
        },
        {
          title: 'Câu điều kiện loại 1 (First Conditional)',
          content:
            'The first conditional describes real or possible situations in the future. If the condition is met, the result is likely to happen.',
          examples: [
            { english: 'If it rains tomorrow, I will stay at home.', vietnamese: 'Nếu ngày mai mưa, tôi sẽ ở nhà.' },
            { english: 'If you study hard, you will pass the exam.', vietnamese: 'Nếu bạn học chăm chỉ, bạn sẽ qua kỳ thi.' },
            { english: 'I will call you if I have time.', vietnamese: 'Tôi sẽ gọi cho bạn nếu tôi có thời gian.' },
          ],
          keyPoints: [
            'Form: If + Present Simple, S + will + V',
            'The if-clause uses Present Simple (NOT future tense!): If it rains ✓, If it will rain ✗',
            'The result clause uses will + base verb',
            'Can also use: can, may, might, should, imperative in the result clause',
            'If you need help, call me. / If you finish early, you can leave.',
          ],
        },
        {
          title: 'Câu điều kiện loại 2 (Second Conditional)',
          content:
            'The second conditional describes unreal, hypothetical, or unlikely situations in the present or future. It imagines what would happen if something (unlikely) were true.',
          examples: [
            { english: 'If I had a million dollars, I would travel the world.', vietnamese: 'Nếu tôi có một triệu đô la, tôi sẽ đi du lịch vòng quanh thế giới.' },
            { english: 'If she were here, she would know what to do.', vietnamese: 'Nếu cô ấy ở đây, cô ấy sẽ biết phải làm gì.' },
            { english: 'I would buy a car if I had enough money.', vietnamese: 'Tôi sẽ mua xe nếu tôi có đủ tiền.' },
          ],
          keyPoints: [
            'Form: If + Past Simple, S + would + V',
            'The if-clause uses Past Simple (but refers to present/future, NOT past)',
            '"Were" is used for all persons in formal English: If I were you, I would...',
            'Can also use could/might instead of would: If I had time, I could help.',
            'This is hypothetical — the situation is NOT real right now',
          ],
        },
      ],
      quiz: [
        {
          question: '"If you heat ice, it ___ ." Choose the correct form for a zero conditional.',
          options: ['will melt', 'melts', 'melted', 'would melt'],
          correctIndex: 1,
          explanation: 'Zero conditional: If + Present Simple, Present Simple. "Melts" is the 3rd person singular present form.',
        },
        {
          question: 'Which sentence is a correct first conditional?',
          options: [
            'If I will have time, I will help you.',
            'If I have time, I will help you.',
            'If I had time, I will help you.',
            'If I have time, I would help you.',
          ],
          correctIndex: 1,
          explanation: 'First conditional: If + Present Simple, will + V. The if-clause must use Present Simple, NOT will.',
        },
        {
          question: '"If I ___ you, I would apologize immediately." Choose the correct form for a second conditional.',
          options: ['am', 'was', 'were', 'will be'],
          correctIndex: 2,
          explanation: 'Second conditional uses Past Simple in the if-clause. "Were" is the correct form for all persons in formal English: If I were you...',
        },
        {
          question: 'Which conditional describes a hypothetical situation that is NOT real now?',
          options: [
            'Zero conditional',
            'First conditional',
            'Second conditional',
            'All of them',
          ],
          correctIndex: 2,
          explanation: 'The second conditional describes unreal/hypothetical present or future situations: If I had a car, I would drive. (I don\'t have a car now.)',
        },
      ],
    },
  ],
};
