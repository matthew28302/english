import type { Stage } from './grammar-types';

export const stage1: Stage = {
  id: 'stage-1',
  level: 'A1-A2',
  title: 'Foundation',
  titleVi: 'Nền tảng',
  description: 'Nắm vững những kiến thức cơ bản nhất của ngữ pháp tiếng Anh — các loại từ, mạo từ, đại từ, các thì cơ bản và cấu trúc câu cốt lõi.',
  color: 'emerald',
  lessons: [
    // ─── Lesson 1: Các loại từ (Parts of Speech) ───────────────────────
    {
      id: 's1-l1',
      title: 'Parts of Speech',
      titleVi: 'Các loại từ',
      description: 'Hiểu 8 loại từ tạo nên nền tảng của mọi câu tiếng Anh.',
      subTopics: [
        {
          title: 'Danh từ (Noun)',
          content:
            'Danh từ (noun) là từ chỉ người, vật, nơi chốn hoặc ý tưởng. Danh từ có thể là danh từ chung (chỉ tên gọi chung) hoặc danh từ riêng (tên riêng), danh từ đếm được (có thể đếm số lượng) hoặc danh từ không đếm được.',
          examples: [
            { english: 'The cat is sleeping on the sofa.', vietnamese: 'Con mèo đang ngủ trên ghế sofa.' },
            { english: 'Hanoi is the capital of Vietnam.', vietnamese: 'Hà Nội là thủ đô của Việt Nam.' },
            { english: 'Honesty is the best policy.', vietnamese: 'Sự trung thực là chính sách tốt nhất.' },
          ],
          keyPoints: [
            'Danh từ chung (common nouns): dog, city, water — chỉ tên gọi chung',
            'Danh từ riêng (proper nouns): Mary, London, Monday — viết hoa',
            'Danh từ đếm được (countable nouns): apple, book → dùng được a/an và số nhiều -s',
            'Danh từ không đếm được (uncountable nouns): water, advice → không có dạng số nhiều, không dùng a/an',
          ],
        },
        {
          title: 'Động từ (Verb)',
          content:
            'Động từ (verb) là từ chỉ hành động, sự kiện hoặc trạng thái. Mỗi câu phải có ít nhất một động từ. Động từ thay đổi hình thức để thể hiện thì (thời gian), ngôi và số.',
          examples: [
            { english: 'She runs every morning.', vietnamese: 'Cô ấy chạy bộ mỗi sáng.' },
            { english: 'They are students at the university.', vietnamese: 'Họ là sinh viên tại trường đại học.' },
            { english: 'I have finished my homework.', vietnamese: 'Tôi đã làm xong bài tập về nhà.' },
          ],
          keyPoints: [
            'Động từ hành động (action verbs): run, eat, write — mô tả hành động',
            'Động từ nối (linking verbs): be, seem, become — nối chủ ngữ với mô tả',
            'Động từ trợ (helping verbs): have, do, will — hỗ trợ động từ chính',
            'Động từ thay đổi theo thì (tense): go → went → gone',
          ],
        },
        {
          title: 'Tính từ (Adjective)',
          content:
            'Tính từ (adjective) là từ mô tả hoặc bổ nghĩa cho danh từ. Tính từ cho biết thêm về kích thước, màu sắc, hình dáng, ý kiến hoặc nguồn gốc của danh từ. Tính từ thường đứng trước danh từ hoặc sau động từ "be".',
          examples: [
            { english: 'She has a beautiful dress.', vietnamese: 'Cô ấy có một chiếc váy đẹp.' },
            { english: 'The weather is cold today.', vietnamese: 'Hôm nay thời tiết lạnh.' },
            { english: 'He bought an expensive car.', vietnamese: 'Anh ấy đã mua một chiếc xe đắt tiền.' },
          ],
          keyPoints: [
            'Vị trí: trước danh từ (a big house) hoặc sau "be" (the house is big)',
            'Thứ tự: ý kiến → kích thước → tuổi → hình dáng → màu sắc → nguồn gốc (a nice small old round red French table)',
            'Tính từ KHÔNG thay đổi theo số nhiều: big dogs ✓, bigs dogs ✗',
          ],
        },
        {
          title: 'Trạng từ (Adverb)',
          content:
            'Trạng từ (adverb) là từ bổ nghĩa cho động từ, tính từ hoặc trạng từ khác. Trạng từ thường cho biết cách thức, thời gian, nơi chốn hoặc mức độ của hành động. Nhiều trạng từ được tạo bằng cách thêm -ly vào tính từ.',
          examples: [
            { english: 'She speaks English fluently.', vietnamese: 'Cô ấy nói tiếng Anh trôi chảy.' },
            { english: 'He always arrives early.', vietnamese: 'Anh ấy luôn đến sớm.' },
            { english: 'The test was extremely difficult.', vietnamese: 'Bài kiểm tra cực kỳ khó.' },
          ],
          keyPoints: [
            'Trạng từ cách thức (manner): slowly, carefully — trả lời "như thế nào?", thường có đuôi -ly',
            'Trạng từ tần suất (frequency): always, sometimes, never — trả lời "thường xuyên như thế nào?"',
            'Trạng từ mức độ (degree): very, extremely, quite — trả lời "đến mức nào?"',
            'Trạng từ thời gian & nơi chốn: yesterday, here, outside — trả lời "khi nào? ở đâu?"',
          ],
        },
        {
          title: 'Đại từ (Pronoun)',
          content:
            'Đại từ (pronoun) là từ thay thế danh từ để tránh lặp lại. Tiếng Anh có nhiều loại đại từ: nhân xưng (I, you, he), sở hữu (mine, yours), phản thân (myself), chỉ định (this, that) và nhiều loại khác.',
          examples: [
            { english: 'She likes her new job.', vietnamese: 'Cô ấy thích công việc mới của mình.' },
            { english: 'This is my book. That is yours.', vietnamese: 'Đây là sách của tôi. Kia là của bạn.' },
            { english: 'They enjoyed themselves at the party.', vietnamese: 'Họ đã tận hưởng bữa tiệc.' },
          ],
          keyPoints: [
            'Đại từ chủ ngữ (subject pronouns): I, you, he, she, it, we, they',
            'Đại từ tân ngữ (object pronouns): me, you, him, her, it, us, them',
            'Tính từ sở hữu vs. đại từ sở hữu: my book (tính từ sở hữu + danh từ) vs. mine (đại từ sở hữu, đứng một mình)',
            'Đại từ phải hòa hợp với danh từ mà nó thay thế',
          ],
        },
        {
          title: 'Giới từ (Preposition)',
          content:
            'Giới từ (preposition) là từ đứng trước danh từ hoặc đại từ để chỉ mối quan hệ với từ khác trong câu. Giới từ diễn tả thời gian, nơi chốn, phương hướng và các mối quan hệ khác.',
          examples: [
            { english: 'The book is on the table.', vietnamese: 'Quyển sách ở trên bàn.' },
            { english: 'We arrived at the airport at 6 a.m.', vietnamese: 'Chúng tôi đến sân bay lúc 6 giờ sáng.' },
            { english: 'She walked through the park.', vietnamese: 'Cô ấy đi bộ xuyên qua công viên.' },
          ],
          keyPoints: [
            'Thời gian: at (3 giờ), on (thứ Hai), in (tháng Giêng)',
            'Nơi chốn: at (cửa), on (tường), in (phòng)',
            'Phương hướng: to, into, through, across',
            'Giới từ luôn đứng trước danh từ hoặc đại từ',
          ],
        },
        {
          title: 'Liên từ (Conjunction)',
          content:
            'Liên từ (conjunction) là từ nối các từ, cụm từ hoặc mệnh đề. Liên từ đẳng lập (FANBOYS: for, and, nor, but, or, yet, so) nối các thành phần ngang hàng. Liên từ phụ thuộc (because, although, if) nối mệnh đề phụ với mệnh đề chính.',
          examples: [
            { english: 'I like tea and coffee.', vietnamese: 'Tôi thích trà và cà phê.' },
            { english: 'She was tired but happy.', vietnamese: 'Cô ấy mệt nhưng vui vẻ.' },
            { english: 'We stayed home because it was raining.', vietnamese: 'Chúng tôi ở nhà vì trời đang mưa.' },
          ],
          keyPoints: [
            'Liên từ đẳng lập (coordinating - FANBOYS): for, and, nor, but, or, yet, so',
            'Liên từ phụ thuộc (subordinating): because, although, if, when, while',
            'Liên từ tương quan (correlative): both...and, either...or, neither...nor',
          ],
        },
        {
          title: 'Thán từ (Interjection)',
          content:
            'Thán từ (interjection) là từ hoặc cụm từ diễn tả cảm xúc mạnh hoặc sự ngạc nhiên. Thán từ thường theo sau bởi dấu chấm than và độc lập về mặt ngữ pháp với phần còn lại của câu.',
          examples: [
            { english: 'Wow! That is amazing!', vietnamese: 'Chà! Thật tuyệt vời!' },
            { english: 'Oh no! I forgot my keys.', vietnamese: 'Ôi không! Tôi quên chìa khóa rồi.' },
            { english: 'Ouch! That hurts!', vietnamese: 'Á! Đau quá!' },
          ],
          keyPoints: [
            'Diễn tả cảm xúc: vui mừng, ngạc nhiên, tức giận, đau đớn, v.v.',
            'Thường đứng một mình hoặc ở đầu câu',
            'Thường theo sau bởi dấu ! hoặc dấu ,',
            'Độc lập về ngữ pháp — bỏ thán từ không làm thay đổi cấu trúc câu',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which part of speech is the word "beautiful" in: "She has a beautiful dress"?',
          options: ['Noun', 'Verb', 'Adjective', 'Adverb'],
          correctIndex: 2,
          explanation: '"Beautiful" mô tả danh từ "dress", nên nó là tính từ (adjective).',
        },
        {
          question: 'What type of word is "quickly" in: "She ran quickly"?',
          options: ['Adjective', 'Noun', 'Conjunction', 'Adverb'],
          correctIndex: 3,
          explanation: '"Quickly" bổ nghĩa cho động từ "ran" và cho biết cô ấy chạy như thế nào, nên nó là trạng từ (adverb).',
        },
        {
          question: 'Which of the following is a conjunction?',
          options: ['beautiful', 'under', 'because', 'quickly'],
          correctIndex: 2,
          explanation: '"Because" là liên từ phụ thuộc (subordinating conjunction) nối mệnh đề phụ với mệnh đề chính.',
        },
        {
          question: 'In the sentence "Wow! That is incredible!", what part of speech is "Wow"?',
          options: ['Adverb', 'Pronoun', 'Interjection', 'Adjective'],
          correctIndex: 2,
          explanation: '"Wow" diễn tả sự ngạc nhiên và cảm xúc, nên nó là thán từ (interjection).',
        },
      ],
    },

    // ─── Lesson 2: Mạo từ (Articles a/an/the) ──────────────────────────
    {
      id: 's1-l2',
      title: 'Articles (a / an / the)',
      titleVi: 'Mạo từ (a / an / the)',
      description: 'Học cách dùng mạo từ không xác định a/an, mạo từ xác định the, và khi nào không cần dùng mạo từ.',
      subTopics: [
        {
          title: 'Mạo từ không xác định (Indefinite Articles: a / an)',
          content:
            'Chúng ta dùng "a" trước âm phụ âm và "an" trước âm nguyên âm. Mạo từ không xác định chỉsomething không cụ thể — một trong nhiều. Chúng chỉ dùng với danh từ đếm được số ít.',
          examples: [
            { english: 'I bought a book yesterday.', vietnamese: 'Tôi đã mua một quyển sách hôm qua.' },
            { english: 'She is an honest person.', vietnamese: 'Cô ấy là một người trung thực.' },
            { english: 'Would you like a cup of tea?', vietnamese: 'Bạn có muốn một tách trà không?' },
          ],
          keyPoints: [
            '"a" trước âm phụ âm: a dog, a university /juː/',
            '"an" trước âm nguyên âm: an apple, an hour /aʊ/',
            'Chỉ dùng với danh từ đếm được số ít: a cat ✓, a water ✗',
            'Chỉ something chưa được người nghe biết cụ thể',
          ],
        },
        {
          title: 'Mạo từ xác định (Definite Article: the)',
          content:
            'Chúng ta dùng "the" khi người nghe biết rõ chúng ta đang nói về cái gì. Điều này có thể vì đã nhắc đến trước đó, vì chỉ có một, hoặc vì ngữ cảnh rõ ràng.',
          examples: [
            { english: 'I saw a cat. The cat was black.', vietnamese: 'Tôi đã thấy một con mèo. Con mèo đó màu đen.' },
            { english: 'The sun rises in the east.', vietnamese: 'Mặt trời mọc ở phía đông.' },
            { english: 'Please close the door.', vietnamese: 'Vui lòng đóng cửa lại.' },
          ],
          keyPoints: [
            'Dùng khi danh từ đã được biết hoặc đã nhắc đến trước đó',
            'Dùng cho sự vật duy nhất: the sun, the moon, the earth',
            'Dùng với so sánh nhất: the best, the tallest',
            'Có thể dùng với danh từ số ít, số nhiều và không đếm được',
          ],
        },
        {
          title: 'Trường hợp không dùng mạo từ (Zero Article)',
          content:
            'Đôi khi không cần dùng mạo từ. Điều này xảy ra với danh từ số nhiều và không đếm được dùng theo nghĩa chung, với hầu hết tên riêng, và trong một số cụm từ cố định.',
          examples: [
            { english: 'Dogs are loyal animals.', vietnamese: 'Chó là loài vật trung thành.' },
            { english: 'I love music and art.', vietnamese: 'Tôi yêu âm nhạc và nghệ thuật.' },
            { english: 'She goes to school by bus.', vietnamese: 'Cô ấy đi học bằng xe buýt.' },
          ],
          keyPoints: [
            'Không dùng mạo từ với danh từ số nhiều/không đếm được theo nghĩa chung: Cats are cute ✓',
            'Không dùng mạo từ với hầu hết tên riêng: Mary, Vietnam, Asia',
            'Không dùng mạo từ với bữa ăn: have breakfast, eat lunch',
            'Không dùng mạo từ trong cụm cố định: go to bed, at home, by car',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct article: "She is ___ engineer."',
          options: ['a', 'an', 'the', 'no article'],
          correctIndex: 1,
          explanation: '"Engineer" bắt đầu bằng âm nguyên âm /en/, nên ta dùng "an".',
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
          explanation: '"The sun" là đúng vì chỉ có một mặt trời — đây là sự vật duy nhất, nên dùng "the".',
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
          explanation: '"Water" là danh từ không đếm được dùng theo nghĩa chung, nên không cần mạo từ.',
        },
        {
          question: 'Choose the correct article: "He is ___ university student."',
          options: ['an', 'the', 'a', 'no article'],
          correctIndex: 2,
          explanation: '"University" bắt đầu bằng âm phụ âm /juː/, nên ta dùng "a", không phải "an".',
        },
      ],
    },

    // ─── Lesson 3: Đại từ chi tiết (Pronouns in Detail) ────────────────
    {
      id: 's1-l3',
      title: 'Pronouns in Detail',
      titleVi: 'Đại từ chi tiết',
      description: 'Khám phá tất cả các loại đại từ trong tiếng Anh — nhân xưng, sở hữu, phản thân, chỉ định, bất định và nghi vấn.',
      subTopics: [
        {
          title: 'Đại từ nhân xưng (Personal Pronouns)',
          content:
            'Đại từ nhân xưng thay thế danh từ cụ thể chỉ người hoặc vật. Chúng thay đổi hình thức tùy theo vai trò: chủ ngữ (người thực hiện hành động) hoặc tân ngữ (người nhận hành động).',
          examples: [
            { english: 'She is my sister.', vietnamese: 'Cô ấy là chị gái tôi.' },
            { english: 'The teacher gave them homework.', vietnamese: 'Giáo viên đã giao bài tập cho họ.' },
            { english: 'We went to the cinema last night.', vietnamese: 'Chúng tôi đã đi xem phim tối qua.' },
          ],
          keyPoints: [
            'Chủ ngữ (subject): I, you, he, she, it, we, they — đứng trước động từ',
            'Tân ngữ (object): me, you, him, her, it, us, them — đứng sau động từ/giới từ',
            '"You" giống nhau cho số ít, số nhiều, chủ ngữ và tân ngữ',
            '"It" dùng cho vật, động vật (đôi khi) và chủ ngữ phiếm chỉ',
          ],
        },
        {
          title: 'Đại từ sở hữu (Possessive Pronouns)',
          content:
            'Đại từ sở hữu chỉ sự sở hữu mà không cần danh từ đi sau. Chúng khác với tính từ sở hữu (my, your, his...) vì tính từ sở hữu phải đi kèm danh từ.',
          examples: [
            { english: 'This book is mine, not yours.', vietnamese: 'Quyển sách này là của tôi, không phải của bạn.' },
            { english: 'Their house is bigger than ours.', vietnamese: 'Nhà của họ lớn hơn nhà của chúng tôi.' },
            { english: 'Is this pen his or hers?', vietnamese: 'Cái bút này là của anh ấy hay của cô ấy?' },
          ],
          keyPoints: [
            'Tính từ sở hữu: my, your, his, her, its, our, their (+ danh từ)',
            'Đại từ sở hữu: mine, yours, his, hers, its, ours, theirs (đứng một mình)',
            '"His" và "its" giống nhau cho cả tính từ sở hữu và đại từ sở hữu',
            'Không dùng dấu phẩy: yours ✓, your\'s ✗',
          ],
        },
        {
          title: 'Đại từ phản thân (Reflexive Pronouns)',
          content:
            'Đại từ phản thân có đuôi -self/-selves và chỉ lại chủ ngữ của câu. Chúng được dùng khi tân ngữ chính là chủ ngữ, hoặc để nhấn mạnh.',
          examples: [
            { english: 'I cut myself while cooking.', vietnamese: 'Tôi bị cắt khi nấu ăn.' },
            { english: 'She taught herself to play the guitar.', vietnamese: 'Cô ấy tự học chơi đàn ghi-ta.' },
            { english: 'They enjoyed themselves at the beach.', vietnamese: 'Họ đã vui vẻ ở bãi biển.' },
          ],
          keyPoints: [
            'Các dạng: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves',
            'Dùng khi chủ ngữ và tân ngữ là cùng một người/vật: She saw herself in the mirror',
            'Dùng để nhấn mạnh: I did it myself (= tự làm, không cần giúp)',
            'Không dùng làm chủ ngữ: Myself did it ✗ → I did it myself ✓',
          ],
        },
        {
          title: 'Đại từ chỉ định (Demonstrative Pronouns)',
          content:
            'Đại từ chỉ định dùng để chỉ sự vật cụ thể. "This" và "these" chỉ vật ở gần người nói; "that" và "those" chỉ vật ở xa hơn.',
          examples: [
            { english: 'This is my favorite song.', vietnamese: 'Đây là bài hát yêu thích của tôi.' },
            { english: 'Those are the shoes I want to buy.', vietnamese: 'Đó là những đôi giày tôi muốn mua.' },
            { english: 'Is that your car outside?', vietnamese: 'Đó có phải xe của bạn ở ngoài không?' },
          ],
          keyPoints: [
            'Số ít gần: this / Số ít xa: that',
            'Số nhiều gần: these / Số nhiều xa: those',
            'Có thể là đại từ (đứng một mình) hoặc tính từ chỉ định (+ danh từ)',
            '"This" và "that" cũng có thể chỉ ý tưởng: That is a good idea!',
          ],
        },
        {
          title: 'Đại từ bất định (Indefinite Pronouns)',
          content:
            'Đại từ bất định chỉ người hoặc vật mà không cụ thể. Một số là số ít (everyone, nobody), một số là số nhiều (both, few), và một số có thể là cả hai (all, some, none).',
          examples: [
            { english: 'Everyone enjoyed the party.', vietnamese: 'Mọi người đều thích bữa tiệc.' },
            { english: 'I didn\'t see anyone at the door.', vietnamese: 'Tôi không thấy ai ở cửa cả.' },
            { english: 'Somebody left their umbrella here.', vietnamese: 'Ai đó đã quên chiếc ô ở đây.' },
          ],
          keyPoints: [
            'Số ít: everyone, somebody, anything, nobody, each (+ động từ số ít)',
            'Số nhiều: both, few, many, several (+ động từ số nhiều)',
            'Có thể cả hai: all, some, none, any (tùy ngữ cảnh)',
            'Dạng có -body/-one chỉ người; dạng có -thing chỉ vật',
          ],
        },
        {
          title: 'Đại từ nghi vấn (Interrogative Pronouns)',
          content:
            'Đại từ nghi vấn dùng để đặt câu hỏi. Chúng đứng vào vị trí của thông tin chưa biết mà người hỏi muốn biết.',
          examples: [
            { english: 'Who is that man?', vietnamese: 'Người đàn ông đó là ai?' },
            { english: 'What happened last night?', vietnamese: 'Đã xảy ra chuyện gì tối qua?' },
            { english: 'Which color do you prefer — red or blue?', vietnamese: 'Bạn thích màu nào — đỏ hay xanh?' },
          ],
          keyPoints: [
            'Who: hỏi về người (chủ ngữ hoặc tân ngữ)',
            'Whom: dạng tân ngữ trang trọng (To whom did you write?)',
            'What: hỏi về vật hoặc hành động',
            'Which: hỏi khi có lựa chọn giới hạn',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct pronoun: "The book on the table is ___ ."',
          options: ['my', 'mine', 'me', 'I'],
          correctIndex: 1,
          explanation: '"Mine" là đại từ sở hữu, đứng một mình (không cần danh từ đi sau). "My" là tính từ sở hữu, phải có danh từ đi kèm.',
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
          explanation: '"Herself" chỉ đúng lại chủ ngữ "she". Đại từ phản thân phải phù hợp với chủ ngữ.',
        },
        {
          question: '"___ of the students passed the test." Choose the correct indefinite pronoun for a limited group.',
          options: ['Everyone', 'Both', 'Each', 'Any'],
          correctIndex: 1,
          explanation: '"Both" chỉ chính xác hai người/vật và đi với động từ số nhiều. Đây là lựa chọn tốt nhất khi chỉ một nhóm giới hạn gồm hai người.',
        },
        {
          question: 'Which pronoun asks about a choice between options?',
          options: ['What', 'Who', 'Which', 'Whom'],
          correctIndex: 2,
          explanation: '"Which" dùng khi có tập hợp lựa chọn giới hạn, khác với "what" dùng khi câu hỏi mở.',
        },
      ],
    },

    // ─── Lesson 4: Từ hạn định (Determiners) ────────────────────────────
    {
      id: 's1-l4',
      title: 'Determiners',
      titleVi: 'Từ hạn định',
      description: 'Học cách dùng các từ hạn định như some/any, many/much, few/little, each/every, và both/all đúng cách.',
      subTopics: [
        {
          title: 'some / any',
          content:
            '"Some" dùng trong câu khẳng định và lời mời/yêu cầu lịch sự. "Any" dùng trong câu phủ định và câu hỏi. Cả hai đều dùng được với danh từ đếm được và không đếm được.',
          examples: [
            { english: 'I have some friends in London.', vietnamese: 'Tôi có một số bạn ở London.' },
            { english: 'There isn\'t any milk in the fridge.', vietnamese: 'Không có sữa nào trong tủ lạnh.' },
            { english: 'Would you like some coffee?', vietnamese: 'Bạn có muốn chút cà phê không?' },
          ],
          keyPoints: [
            'some → câu khẳng định: I need some time.',
            'any → câu phủ định & câu hỏi: Do you have any questions?',
            'some trong lời mời/yêu cầu lịch sự: Would you like some tea?',
            'Cả hai đều dùng được với danh từ đếm được và không đếm được',
          ],
        },
        {
          title: 'many / much',
          content:
            '"Many" dùng với danh từ đếm được (những thứ có thể đếm được). "Much" dùng với danh từ không đếm được (những thứ không thể đếm được). Cả hai đều phổ biến trong câu hỏi và câu phủ định.',
          examples: [
            { english: 'How many students are in the class?', vietnamese: 'Có bao nhiêu học sinh trong lớp?' },
            { english: 'She doesn\'t have much free time.', vietnamese: 'Cô ấy không có nhiều thời gian rảnh.' },
            { english: 'There are too many cars on the road.', vietnamese: 'Có quá nhiều xe trên đường.' },
          ],
          keyPoints: [
            'many + danh từ đếm được số nhiều: many books, many people',
            'much + danh từ không đếm được: much money, much water',
            'Phổ biến trong câu hỏi và phủ định: How many? / not much',
            'Trong câu khẳng định, nên dùng "a lot of" thay thế: a lot of books ✓, many books (ít tự nhiên hơn)',
          ],
        },
        {
          title: 'few / little',
          content:
            '"Few" và "a few" đi với danh từ đếm được; "little" và "a little" đi với danh từ không đếm được. "A few/a little" nghĩa là một chút (tích cực); "few/little" không có "a" nghĩa là không đủ (tiêu cực).',
          examples: [
            { english: 'She has a few good friends.', vietnamese: 'Cô ấy có một vài người bạn tốt.' },
            { english: 'Few people know the answer.', vietnamese: 'Ít người biết câu trả lời.' },
            { english: 'There is a little sugar left.', vietnamese: 'Còn một chút đường.' },
          ],
          keyPoints: [
            'a few + danh từ đếm được = một vài, số lượng ít (nghĩa tích cực)',
            'few + danh từ đếm được = không nhiều, không đủ (nghĩa tiêu cực)',
            'a little + danh từ không đếm được = một chút (nghĩa tích cực)',
            'little + danh từ không đếm được = không nhiều, không đủ (nghĩa tiêu cực)',
          ],
        },
        {
          title: 'each / every',
          content:
            '"Each" và "every" đều chỉ từng thành viên của một nhóm, nhưng "each" nhấn mạnh từng cá nhân riêng biệt, còn "every" nhấn mạnh nhóm như một tổng thể. Cả hai đều đi với động từ số ít.',
          examples: [
            { english: 'Each student received a certificate.', vietnamese: 'Mỗi học sinh nhận được một chứng chỉ.' },
            { english: 'Every room has a TV.', vietnamese: 'Mọi phòng đều có tivi.' },
            { english: 'Each of the children was given a gift.', vietnamese: 'Mỗi đứa trẻ đều được tặng một món quà.' },
          ],
          keyPoints: [
            'Cả hai đều đi với động từ số ít: each student is, every room has',
            'each → nhấn mạnh từng cá nhân (từ 2 trở lên); every → nhấn mạnh cả nhóm (từ 3 trở lên)',
            '"each" có thể làm đại từ: Each of them. "every" không thể đứng một mình.',
            '"Every" phổ biến với biểu thức thời gian: every day, every week',
          ],
        },
        {
          title: 'both / all',
          content:
            '"Both" chỉ hai người/vật. "All" chỉ từ ba trở lên, hoặc danh từ không đếm được. "Both" đi với động từ số nhiều; "all" có thể đi với danh từ số nhiều hoặc không đếm được.',
          examples: [
            { english: 'Both of my parents are teachers.', vietnamese: 'Cả hai bố mẹ tôi đều là giáo viên.' },
            { english: 'All the students passed the exam.', vietnamese: 'Tất cả học sinh đều qua bài thi.' },
            { english: 'All the money was spent.', vietnamese: 'Tất cả tiền đã được tiêu hết.' },
          ],
          keyPoints: [
            'both → chính xác hai: Both children are here.',
            'all → từ ba trở lên, hoặc không đếm được: All students / all water',
            'both + động từ số nhiều; all + động từ số nhiều hoặc số ít (với danh từ không đếm được)',
            'Vị trí: both/all + danh từ, hoặc both of/all of + danh từ',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct word: "Would you like ___ water?"',
          options: ['any', 'some', 'much', 'few'],
          correctIndex: 1,
          explanation: 'Trong lời mời lịch sự, ta dùng "some" dù đây là câu hỏi: "Would you like some water?"',
        },
        {
          question: 'Which is correct? "There is ___ milk left — we need to buy more."',
          options: ['few', 'a few', 'little', 'a little'],
          correctIndex: 2,
          explanation: '"Little" (không có "a") mang nghĩa tiêu cực — không đủ. "Milk" là danh từ không đếm được, nên dùng "little" chứ không phải "few". Ngữ cảnh "we need to buy more" xác nhận nghĩa tiêu cực.',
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
          explanation: '"Each of the" + danh từ số nhiều đi với động từ số ít. "Every" không thể theo sau bởi "of the" theo cách này.',
        },
        {
          question: '"___ of my brothers live in Hanoi." (I have 2 brothers)',
          options: ['All', 'Both', 'Every', 'Each'],
          correctIndex: 1,
          explanation: '"Both" chỉ chính xác hai người/vật. Vì người này có hai anh em, "both" là lựa chọn đúng.',
        },
      ],
    },

    // ─── Lesson 5: Giới từ (Prepositions) ──────────────────────────────
    {
      id: 's1-l5',
      title: 'Prepositions',
      titleVi: 'Giới từ',
      description: 'Nắm vững giới từ chỉ thời gian, nơi chốn, phương hướng và các kết hợp phổ biến với tính từ, danh từ, động từ.',
      subTopics: [
        {
          title: 'Giới từ thời gian (Prepositions of Time)',
          content:
            'Giới từ thời gian cho biết khi nào một sự việc xảy ra. Phổ biến nhất là "at" (giờ cụ thể), "on" (ngày/ngày tháng), và "in" (tháng, năm, mùa, buổi). Các giới từ quan trọng khác gồm "during", "for", và "since".',
          examples: [
            { english: 'The class starts at 8 o\'clock.', vietnamese: 'Lớp học bắt đầu lúc 8 giờ.' },
            { english: 'She was born on May 15th.', vietnamese: 'Cô ấy sinh ngày 15 tháng 5.' },
            { english: 'We usually go on holiday in summer.', vietnamese: 'Chúng tôi thường đi nghỉ mát vào mùa hè.' },
          ],
          keyPoints: [
            'at + giờ cụ thể: at 6 p.m., at midnight, at the moment',
            'on + ngày/ngày tháng: on Monday, on July 4th, on my birthday',
            'in + khoảng thời gian dài hơn: in January, in 2024, in the morning',
            'for + khoảng thời gian: for 3 years; since + mốc thời gian: since 2020',
          ],
        },
        {
          title: 'Giới từ nơi chốn (Prepositions of Place)',
          content:
            'Giới từ nơi chốn cho biết vị trí của sự vật. "At" dùng cho một điểm, "in" dùng cho không gian bao quanh, và "on" dùng cho bề mặt.',
          examples: [
            { english: 'She is waiting at the bus stop.', vietnamese: 'Cô ấy đang đợi ở trạm xe buýt.' },
            { english: 'The cat is in the box.', vietnamese: 'Con mèo đang ở trong hộp.' },
            { english: 'The painting is on the wall.', vietnamese: 'Bức tranh treo trên tường.' },
          ],
          keyPoints: [
            'at → một điểm/vị trí: at the door, at school, at home',
            'in → không gian bao quanh: in the room, in the car, in Hanoi',
            'on → bề mặt: on the table, on the floor, on page 5',
            'under, between, behind, next to, opposite → mô tả vị trí tương đối',
          ],
        },
        {
          title: 'Giới từ phương hướng (Prepositions of Direction)',
          content:
            'Giới từ phương hướng mô tả sự di chuyển — hướng đi của something. Bao gồm "to", "into", "through", "across", "along" và nhiều giới từ khác.',
          examples: [
            { english: 'She walked to the supermarket.', vietnamese: 'Cô ấy đi bộ đến siêu thị.' },
            { english: 'He jumped into the swimming pool.', vietnamese: 'Anh ấy nhảy vào bể bơi.' },
            { english: 'We drove through the tunnel.', vietnamese: 'Chúng tôi lái xe xuyên qua đường hầm.' },
          ],
          keyPoints: [
            'to → hướng đến: go to school, come to me',
            'into → di chuyển từ ngoài vào trong: walk into the room',
            'through → di chuyển từ bên này sang bên kia bên trong something',
            'across → di chuyển từ bên này sang bên kia trên bề mặt',
          ],
        },
        {
          title: 'Giới từ kết hợp (Prepositions with Adjectives/Nouns/Verbs)',
          content:
            'Nhiều tính từ, danh từ và động từ đi kèm với giới từ cụ thể. Các kết hợp này phải học thuộc — chúng không luôn theo quy luật logic.',
          examples: [
            { english: 'She is interested in art.', vietnamese: 'Cô ấy quan tâm đến nghệ thuật.' },
            { english: 'He depends on his parents.', vietnamese: 'Anh ấy phụ thuộc vào bố mẹ.' },
            { english: 'They are afraid of spiders.', vietnamese: 'Họ sợ nhện.' },
          ],
          keyPoints: [
            'Tính từ + giới từ: interested in, afraid of, good at, responsible for',
            'Danh từ + giới từ: reason for, solution to, interest in, demand for',
            'Động từ + giới từ: depend on, belong to, listen to, look for',
            'Các kết hợp này phải học thuộc — mỗi ngôn ngữ dùng giới từ khác nhau',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct preposition: "The meeting is ___ Monday ___ 9 a.m."',
          options: ['in / at', 'on / at', 'on / in', 'at / on'],
          correctIndex: 1,
          explanation: 'Ta dùng "on" cho ngày (Monday) và "at" cho giờ cụ thể (9 a.m.).',
        },
        {
          question: 'Which preposition is correct? "She has been working here ___ 2018."',
          options: ['for', 'since', 'from', 'during'],
          correctIndex: 1,
          explanation: '"Since" dùng với mốc thời gian bắt đầu (2018). "For" dùng với khoảng thời gian (for 6 years).',
        },
        {
          question: 'Choose the correct preposition: "The dog jumped ___ the lake."',
          options: ['through', 'across', 'into', 'on'],
          correctIndex: 2,
          explanation: '"Into" chỉ sự di chuyển từ ngoài vào trong — chú chó đi từ ngoài vào trong hồ.',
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
          explanation: '"Good at" là kết hợp đúng. Các kết hợp khác phải là: interested in, afraid of, responsible for.',
        },
      ],
    },

    // ─── Lesson 6: Vị trí từ trong câu (Word Order) ────────────────────
    {
      id: 's1-l6',
      title: 'Word Order',
      titleVi: 'Vị trí từ trong câu',
      description: 'Hiểu cấu trúc câu cơ bản trong tiếng Anh và vị trí của tính từ, trạng từ trong câu.',
      subTopics: [
        {
          title: 'Cấu trúc S-V-O (Subject-Verb-Object)',
          content:
            'Tiếng Anh tuân theo trật tự từ Chủ ngữ - Động từ - Tân ngữ (SVO) nghiêm ngặt. Chủ ngữ đứng trước, sau đó là động từ, rồi đến tân ngữ. Điều này khác với tiếng Việt, cũng dùng SVO nhưng vị trí các từ bổ nghĩa khác nhau.',
          examples: [
            { english: 'I (S) read (V) books (O).', vietnamese: 'Tôi (S) đọc (V) sách (O).' },
            { english: 'She (S) loves (V) music (O).', vietnamese: 'Cô ấy (S) yêu (V) âm nhạc (O).' },
            { english: 'They (S) built (V) a house (O).', vietnamese: 'Họ (S) xây (V) một ngôi nhà (O).' },
          ],
          keyPoints: [
            'Trật tự cơ bản: Chủ ngữ (Subject) → Động từ (Verb) → Tân ngữ (Object)',
            'Tân ngữ gián tiếp + Tân ngữ trực tiếp: She gave him (IO) a book (DO)',
            'Trạng ngữ (khi nào, ở đâu, như thế nào) thường nằm ở cuối: I study English at home every day',
            'Trạng ngữ thời gian có thể đặt ở đầu: Every day, I study English',
          ],
        },
        {
          title: 'Vị trí tính từ (Adjective Position)',
          content:
            'Tính từ trong tiếng Anh đứng TRƯỚC danh từ mà nó mô tả (vị trí định ngữ) hoặc SAU động từ nối như "be", "seem", "feel" (vị trí vị ngữ).',
          examples: [
            { english: 'She has a red car.', vietnamese: 'Cô ấy có một chiếc xe màu đỏ.' },
            { english: 'The car is red.', vietnamese: 'Chiếc xe màu đỏ.' },
            { english: 'He is a tall, handsome man.', vietnamese: 'Anh ấy là một người đàn ông cao, đẹp trai.' },
          ],
          keyPoints: [
            'Trước danh từ (vị trí định ngữ/attributive): a beautiful garden, an old man',
            'Sau động từ nối (vị trí vị ngữ/predicative): The garden is beautiful',
            'Một số tính từ chỉ đứng sau động từ: alone, asleep, afraid',
            'Khi có nhiều tính từ: ý kiến → kích thước → tuổi → màu sắc → nguồn gốc → chất liệu',
          ],
        },
        {
          title: 'Vị trí trạng từ (Adverb Position)',
          content:
            'Vị trí trạng từ phụ thuộc vào loại trạng từ. Trạng từ tần suất đứng trước động từ chính, trạng từ cách thức đứng sau động từ hoặc tân ngữ, và trạng từ thời gian thường nằm ở cuối câu.',
          examples: [
            { english: 'She always drinks coffee in the morning.', vietnamese: 'Cô ấy luôn uống cà phê vào buổi sáng.' },
            { english: 'He speaks English fluently.', vietnamese: 'Anh ấy nói tiếng Anh trôi chảy.' },
            { english: 'I will call you tomorrow.', vietnamese: 'Tôi sẽ gọi cho bạn ngày mai.' },
          ],
          keyPoints: [
            'Tần suất (always, often, never): trước động từ chính, sau "be" — She always comes; She is always late',
            'Cách thức (slowly, carefully): sau động từ hoặc tân ngữ — She sings beautifully',
            'Thời gian (yesterday, soon): thường ở cuối câu',
            'Mức độ (very, really): trước tính từ hoặc trạng từ mà nó bổ nghĩa — very cold',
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
          explanation: 'Tiếng Anh theo trật tự SVO + trạng ngữ: I (S) read (V) books (O) every day (trạng ngữ thời gian).',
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
          explanation: 'Thứ tự tính từ: ý kiến (beautiful) → kích thước/chiều dài (long) → danh từ (dress).',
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
          explanation: 'Trạng từ tần suất đứng sau "be": She is always late.',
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
          explanation: 'Trạng từ cách thức đứng sau động từ hoặc tân ngữ: He speaks English (tân ngữ) well (trạng từ cách thức).',
        },
      ],
    },

    // ─── Lesson 7: Các thì cơ bản (Basic Tenses) ───────────────────────
    {
      id: 's1-l7',
      title: 'Basic Tenses',
      titleVi: 'Các thì cơ bản',
      description: 'Nắm vững bốn thì cơ bản nhất của tiếng Anh: Hiện tại đơn, Hiện tại tiếp diễn, Quá khứ đơn và Tương lai đơn.',
      subTopics: [
        {
          title: 'Hiện tại đơn (Present Simple)',
          content:
            'Hiện tại đơn dùng cho thói quen, rutine, sự thật chung và tình trạng lâu dài. Với he/she/it, thêm -s hoặc -es vào động từ.',
          examples: [
            { english: 'I go to school every day.', vietnamese: 'Tôi đi học mỗi ngày.' },
            { english: 'She works in a hospital.', vietnamese: 'Cô ấy làm việc ở bệnh viện.' },
            { english: 'Water boils at 100°C.', vietnamese: 'Nước sôi ở 100°C.' },
          ],
          keyPoints: [
            'Công thức: S + V (I work) / S + V-s/es (She works) / S + don\'t/doesn\'t + V / Do/Does + S + V?',
            'Cách dùng: thói quen, rutine, sự thật chung, lịch trình',
            'Từ nhận biết: always, usually, often, sometimes, every day/week/month',
            'Ngôi thứ ba số ít: thêm -s/-es (works, watches, studies)',
          ],
        },
        {
          title: 'Hiện tại tiếp diễn (Present Continuous)',
          content:
            'Hiện tại tiếp diễn dùng cho hành động đang xảy ra ngay lúc nói, tình trạng tạm thời hoặc kế hoạch đã sắp xếp cho tương lai. Công thức: S + am/is/are + V-ing.',
          examples: [
            { english: 'I am studying English right now.', vietnamese: 'Tôi đang học tiếng Anh ngay bây giờ.' },
            { english: 'She is living in Ho Chi Minh City this month.', vietnamese: 'Cô ấy đang sống ở TP.HCM tháng này.' },
            { english: 'We are meeting our friends tomorrow.', vietnamese: 'Chúng tôi sẽ gặp bạn bè vào ngày mai.' },
          ],
          keyPoints: [
            'Công thức: S + am/is/are + V-ing (I am working / She is working)',
            'Cách dùng: hành động đang xảy ra, tình trạng tạm thời, kế hoạch tương lai đã xác định',
            'Từ nhận biết: now, right now, at the moment, currently, look!',
            'Động từ trạng thái (know, like, want, believe) KHÔNG dùng dạng tiếp diễn',
          ],
        },
        {
          title: 'Quá khứ đơn (Past Simple)',
          content:
            'Quá khứ đơn mô tả hành động đã hoàn thành trong quá khứ. Động từ quy tắc thêm -ed; động từ bất quy tắc có dạng đặc biệt. Công thức: S + V-ed/V2.',
          examples: [
            { english: 'I visited my grandmother last weekend.', vietnamese: 'Tôi đã thăm bà cuối tuần trước.' },
            { english: 'She went to the market yesterday.', vietnamese: 'Cô ấy đã đi chợ hôm qua.' },
            { english: 'They didn\'t enjoy the movie.', vietnamese: 'Họ không thích bộ phim đó.' },
          ],
          keyPoints: [
            'Công thức: S + V-ed / V2 (quy tắc: worked; bất quy tắc: went, saw, had)',
            'Phủ định: S + didn\'t + động từ nguyên mẫu (I didn\'t go)',
            'Nghi vấn: Did + S + động từ nguyên mẫu? (Did you go?)',
            'Từ nhận biết: yesterday, last week, ago, in 2020',
          ],
        },
        {
          title: 'Tương lai đơn (Future Simple)',
          content:
            'Tương lai đơn (will + động từ nguyên mẫu) dùng cho quyết định đưa ra tại thời điểm nói, dự đoán, lời hứa và đề nghị giúp đỡ.',
          examples: [
            { english: 'I will help you with your homework.', vietnamese: 'Tôi sẽ giúp bạn làm bài tập.' },
            { english: 'It will rain tomorrow.', vietnamese: 'Ngày mai trời sẽ mưa.' },
            { english: 'She will be a great doctor one day.', vietnamese: 'Một ngày nào đó cô ấy sẽ là một bác sĩ giỏi.' },
          ],
          keyPoints: [
            'Công thức: S + will + động từ nguyên mẫu (I will go) / S + won\'t + động từ nguyên mẫu',
            'Cách dùng: quyết định tức thời, dự đoán, lời hứa, đề nghị giúp',
            'Nghi vấn: Will + S + động từ nguyên mẫu? (Will you come?)',
            'Đừng nhầm với "be going to" (dự định đã lên kế hoạch)',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct form: "She ___ to work by bus every day."',
          options: ['go', 'goes', 'going', 'is going'],
          correctIndex: 1,
          explanation: 'Hiện tại đơn với "she" (ngôi thứ 3) cần thêm -es: "goes". "Every day" chỉ thói quen.',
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
          explanation: '"Is reading" là đúng — "read" là động từ hành động. "Know" và "want" là động từ trạng thái, không dùng dạng tiếp diễn.',
        },
        {
          question: 'Choose the correct past form: "They ___ a great time at the party last night."',
          options: ['have', 'had', 'has', 'having'],
          correctIndex: 1,
          explanation: '"Had" là dạng quá khứ của "have". "Last night" chỉ thì quá khứ đơn.',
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
          explanation: '"I will answer the phone for you" là quyết định đưa ra ngay lúc nói — một đề nghị tự phát.',
        },
      ],
    },

    // ─── Lesson 8: Động từ nguyên mẫu và danh động từ ──────────────────
    {
      id: 's1-l8',
      title: 'Infinitive & Gerund',
      titleVi: 'Động từ nguyên mẫu và danh động từ',
      description: 'Học sự khác biệt giữa động từ nguyên mẫu (to + V) và danh động từ (V-ing), và động từ nào đi kèm với dạng nào.',
      subTopics: [
        {
          title: 'Động từ nguyên mẫu (Infinitive: to + V)',
          content:
            'Động từ nguyên mẫu là dạng cơ bản của động từ thêm "to". Nó có thể đóng vai trò danh từ (chủ ngữ hoặc tân ngữ), tính từ hoặc trạng từ trong câu.',
          examples: [
            { english: 'To learn English is important.', vietnamese: 'Học tiếng Anh là quan trọng.' },
            { english: 'She wants to travel abroad.', vietnamese: 'Cô ấy muốn đi du lịch nước ngoài.' },
            { english: 'I have a lot of work to do.', vietnamese: 'Tôi có nhiều việc phải làm.' },
          ],
          keyPoints: [
            'Có thể làm chủ ngữ: To err is human.',
            'Có thể làm tân ngữ của một số động từ: want to go, need to study',
            'Có thể diễn tả mục đích: I came to help.',
            'Sau tính từ: It is hard to say.',
          ],
        },
        {
          title: 'Danh động từ (Gerund: V-ing)',
          content:
            'Danh động từ là dạng V-ing của động từ đóng vai trò như danh từ. Nó có thể làm chủ ngữ, tân ngữ hoặc bổ ngữ trong câu.',
          examples: [
            { english: 'Swimming is good exercise.', vietnamese: 'Bơi lội là bài tập tốt.' },
            { english: 'I enjoy reading novels.', vietnamese: 'Tôi thích đọc tiểu thuyết.' },
            { english: 'She is good at cooking.', vietnamese: 'Cô ấy giỏi nấu ăn.' },
          ],
          keyPoints: [
            'Có thể làm chủ ngữ: Learning English takes time.',
            'Có thể làm tân ngữ của một số động từ: enjoy reading, finish studying',
            'Sau giới từ: interested in reading, good at cooking',
            'Sau "go" chỉ hoạt động: go swimming, go shopping',
          ],
        },
        {
          title: 'Động từ đi kèm to V (Verbs + Infinitive)',
          content:
            'Một số động từ phải theo sau bởi động từ nguyên mẫu (to + V). Các ví dụ phổ biến gồm: want, need, decide, plan, hope, agree, offer, promise, refuse, learn.',
          examples: [
            { english: 'She decided to study abroad.', vietnamese: 'Cô ấy quyết định du học.' },
            { english: 'He agreed to help us.', vietnamese: 'Anh ấy đồng ý giúp chúng tôi.' },
            { english: 'They plan to visit Japan next year.', vietnamese: 'Họ dự định đến thăm Nhật Bản năm sau.' },
          ],
          keyPoints: [
            'Động từ chỉ quyết định: decide, choose → decided to leave',
            'Động từ chỉ mong muốn: want, hope, wish, expect → want to come',
            'Động từ chỉ hứa/đề nghị: promise, offer, agree, refuse → agreed to go',
            'Khác: need, plan, learn, afford, manage → managed to finish',
          ],
        },
        {
          title: 'Động từ đi kèm V-ing (Verbs + Gerund)',
          content:
            'Một số động từ phải theo sau bởi danh động từ (V-ing). Các ví dụ phổ biến gồm: enjoy, avoid, mind, finish, suggest, keep, practice, consider, deny, imagine.',
          examples: [
            { english: 'I enjoy listening to music.', vietnamese: 'Tôi thích nghe nhạc.' },
            { english: 'She avoided making mistakes.', vietnamese: 'Cô ấy đã tránh mắc lỗi.' },
            { english: 'He suggested going to the cinema.', vietnamese: 'Anh ấy đề nghị đi xem phim.' },
          ],
          keyPoints: [
            'Thích/không thích: enjoy, like, love, hate → enjoy reading',
            'Tránh/rủi ro: avoid, mind, risk → avoided telling the truth',
            'Hoàn thành/dừng/tiếp tục: finish, stop, keep → kept talking',
            'Đề nghị/xem xét: suggest, consider, deny, imagine → considered moving',
          ],
        },
        {
          title: 'Động từ đi kèm cả hai (Verbs + Infinitive or Gerund)',
          content:
            'Một số động từ có thể theo sau bởi cả động từ nguyên mẫu hoặc danh động từ, nhưng nghĩa có thể thay đổi. Với một số động từ (như begin, start, continue) nghĩa tương tự; với những động từ khác (như remember, stop, forget) nghĩa rất khác nhau.',
          examples: [
            { english: 'I remember locking the door. (= I locked it, and I recall doing it)', vietnamese: 'Tôi nhớ đã khóa cửa.' },
            { english: 'Please remember to lock the door. (= Don\'t forget to do it)', vietnamese: 'Nhớ khóa cửa nhé.' },
            { english: 'She stopped smoking. (= She quit the habit)', vietnamese: 'Cô ấy đã bỏ hút thuốc.' },
          ],
          keyPoints: [
            'remember + V-ing = nhớ lại hành động đã làm; remember + to V = nhớ phải làm gì đó',
            'stop + V-ing = bỏ thói quen; stop + to V = dừng lại để làm việc khác',
            'forget + V-ing = quên việc đã làm; forget + to V = quên phải làm gì đó',
            'begin/start/continue + V-ing hoặc to V = nghĩa gần như không khác',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct form: "She enjoys ___ in the park."',
          options: ['walk', 'to walk', 'walking', 'walked'],
          correctIndex: 2,
          explanation: '"Enjoy" luôn theo sau bởi danh động từ (V-ing): enjoys walking.',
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
          explanation: '"Decide" theo sau bởi động từ nguyên mẫu: decided to leave.',
        },
        {
          question: '"I stopped ___ and looked at the map." What form completes: stopped in order to look?',
          options: ['driving', 'to drive', 'drive', 'drove'],
          correctIndex: 1,
          explanation: '"Stop + to V" nghĩa là dừng lại để làm việc khác: stopped to drive (dừng lại để lái xe).',
        },
        {
          question: 'Which verb can be followed by BOTH infinitive and gerund with LITTLE difference in meaning?',
          options: ['remember', 'stop', 'begin', 'forget'],
          correctIndex: 2,
          explanation: '"Begin" (giống start, continue) có thể theo sau bởi cả hai dạng mà nghĩa gần như không khác: It began raining / It began to rain.',
        },
      ],
    },

    // ─── Lesson 9: Nhận diện loại từ (How to Identify Parts of Speech) ──
    {
      id: 's1-l9',
      title: 'Nhận diện loại từ',
      titleVi: 'Cách nhận diện loại từ trong câu',
      description: 'Học cách nhận diện từng loại từ trong câu tiếng Anh thông qua các dấu hiệu vị trí, hình thái và chức năng.',
      subTopics: [
        {
          title: 'Nhận diện danh từ (Identifying Nouns)',
          content:
            'Danh từ thường đứng sau mạo từ (a/an/the), sau tính từ sở hữu, sau giới từ; có dạng số nhiều thêm -s/-es; chỉ người, vật, nơi chốn hoặc ý tưởng. Nhiều danh từ có đuôi đặc trưng như -tion, -ment, -ness, -ity.',
          examples: [
            { english: 'The students are studying.', vietnamese: 'Các học sinh đang học.' },
            { english: 'She bought a book.', vietnamese: 'Cô ấy đã mua một quyển sách.' },
            { english: 'Happiness is important.', vietnamese: 'Hạnh phúc là quan trọng.' },
          ],
          keyPoints: [
            'Sau mạo từ (a/an/the): the students, a book',
            'Sau tính từ: big house, beautiful garden',
            'Sau giới từ: in the room, on the table',
            'Có đuôi đặc trưng: -tion (education), -ment (development), -ness (happiness), -ity (ability)',
          ],
        },
        {
          title: 'Nhận diện động từ (Identifying Verbs)',
          content:
            'Động từ chỉ hành động hoặc trạng thái; thay đổi hình thức theo thì; đứng sau chủ ngữ. Nhiều động từ có đuôi đặc trưng như -ize, -ify, -ate, -en.',
          examples: [
            { english: 'She runs every day.', vietnamese: 'Cô ấy chạy bộ mỗi ngày.' },
            { english: 'They are studying.', vietnamese: 'Họ đang học.' },
            { english: 'I have finished.', vietnamese: 'Tôi đã làm xong.' },
          ],
          keyPoints: [
            'Đứng sau chủ ngữ: She runs, They study',
            'Thay đổi hình thức theo thì (tense): go/went/gone',
            'Có đuôi đặc trưng: -ize (realize), -ify (simplify), -ate (create), -en (strengthen)',
            'Mỗi câu phải có ít nhất một động từ',
          ],
        },
        {
          title: 'Nhận diện tính từ (Identifying Adjectives)',
          content:
            'Tính từ đứng trước danh từ để bổ nghĩa; đứng sau to be; có thể thêm -er/-est để so sánh; trả lời câu hỏi "What kind?" (Loại nào?). Nhiều tính từ có đuôi đặc trưng như -ful, -less, -ous, -ive, -able.',
          examples: [
            { english: 'She has a beautiful dress.', vietnamese: 'Cô ấy có một chiếc váy đẹp.' },
            { english: 'The weather is cold.', vietnamese: 'Thời tiết lạnh.' },
            { english: 'He is taller than me.', vietnamese: 'Anh ấy cao hơn tôi.' },
          ],
          keyPoints: [
            'Trước danh từ: a big house, an old man',
            'Sau to be/seem/become: She is beautiful, He seems tired',
            'Có đuôi đặc trưng: -ful (beautiful), -less (careless), -ous (famous), -ive (active), -able (comfortable)',
            'Có dạng so sánh hơn/nhất: taller/tallest, more beautiful/most beautiful',
          ],
        },
        {
          title: 'Nhận diện trạng từ (Identifying Adverbs)',
          content:
            'Trạng từ bổ nghĩa cho động từ, tính từ hoặc trạng từ khác; nhiều trạng từ có đuôi -ly; trả lời câu hỏi "How?" (Như thế nào?). Trạng từ tần suất như always, often, sometimes, never chỉ mức độ thường xuyên.',
          examples: [
            { english: 'She speaks fluently.', vietnamese: 'Cô ấy nói trôi chảy.' },
            { english: 'He is very tall.', vietnamese: 'Anh ấy rất cao.' },
            { english: 'They always come early.', vietnamese: 'Họ luôn đến sớm.' },
          ],
          keyPoints: [
            'Bổ nghĩa cho động từ: run quickly, speak fluently',
            'Bổ nghĩa cho tính từ: very good, extremely difficult',
            'Nhiều từ có đuôi -ly: carefully, quickly, slowly (nhưng không phải tất cả: fast, hard cũng là trạng từ)',
            'Trạng từ tần suất: always, often, sometimes, never',
          ],
        },
        {
          title: 'Nhận diện đại từ (Identifying Pronouns)',
          content:
            'Đại từ thay thế danh từ để tránh lặp lại; đứng ở vị trí mà danh từ có thể đứng. Đại từ nhân xưng, đại từ sở hữu và đại từ phản thân là các loại phổ biến nhất.',
          examples: [
            { english: 'She is my sister.', vietnamese: 'Cô ấy là chị gái tôi.' },
            { english: 'This book is mine.', vietnamese: 'Quyển sách này là của tôi.' },
            { english: 'They enjoyed themselves.', vietnamese: 'Họ đã tận hưởng.' },
          ],
          keyPoints: [
            'Thay thế danh từ để tránh lặp: Mary → she, the book → it',
            'Đại từ nhân xưng: I, you, he, she, it, we, they',
            'Đại từ sở hữu: mine, yours, his, hers, ours, theirs',
            'Đại từ phản thân: myself, yourself, himself, herself, themselves',
          ],
        },
        {
          title: 'Nhận diện giới từ (Identifying Prepositions)',
          content:
            'Giới từ đứng trước danh từ/đại từ; chỉ mối quan hệ về thời gian, nơi chốn, phương hướng; thường là từ ngắn và không bao giờ thay đổi hình thức.',
          examples: [
            { english: 'The book is on the table.', vietnamese: 'Quyển sách ở trên bàn.' },
            { english: 'We arrived at 8 o\'clock.', vietnamese: 'Chúng tôi đến lúc 8 giờ.' },
            { english: 'She walked through the park.', vietnamese: 'Cô ấy đi bộ xuyên qua công viên.' },
          ],
          keyPoints: [
            'Luôn đứng trước danh từ/đại từ (tân ngữ của giới từ): on the table, in the room',
            'Chỉ thời gian: at, on, in (at 8 o\'clock, on Monday, in January)',
            'Chỉ nơi chốn: under, between, behind, next to, opposite',
            'Không bao giờ thay đổi hình thức (không có thì, số, giống)',
          ],
        },
        {
          title: 'Nhận diện liên từ (Identifying Conjunctions)',
          content:
            'Liên từ nối hai từ, cụm từ hoặc mệnh đề. Liên từ đẳng lập (FANBOYS) nối các thành phần ngang hàng. Liên từ phụ thuộc nối mệnh đề phụ với mệnh đề chính. Liên từ tương quan đi theo cặp.',
          examples: [
            { english: 'Tea and coffee are popular drinks.', vietnamese: 'Trà và cà phê là thức uống phổ biến.' },
            { english: 'Because it rained, we stayed home.', vietnamese: 'Vì trời mưa, chúng tôi ở nhà.' },
            { english: 'Although she was tired, she kept going.', vietnamese: 'Mặc dù cô ấy mệt, cô ấy vẫn tiếp tục.' },
          ],
          keyPoints: [
            'Liên từ đẳng lập (FANBOYS): for, and, nor, but, or, yet, so',
            'Liên từ phụ thuộc: because, although, if, when, while, since',
            'Liên từ tương quan: both...and, either...or, neither...nor, not only...but also',
            'Liên từ luôn nối ít nhất hai thành phần lại với nhau',
          ],
        },
        {
          title: 'Mẹo nhận diện nhanh trong câu (Quick Identification Tips)',
          content:
            'Khi phân tích câu, hãy làm theo quy trình: Tìm động từ trước → Tìm chủ ngữ → Xác định các từ bổ nghĩa. Quy trình này giúp bạn nhận diện loại từ nhanh chóng và chính xác.',
          examples: [
            { english: 'The tall boy quickly ran to the big school.', vietnamese: 'Cậu bé cao nhanh chóng chạy đến ngôi trường lớn.' },
            { english: 'She carefully opened the old wooden door.', vietnamese: 'Cô ấy cẩn thận mở cánh cửa gỗ cũ.' },
            { english: 'My best friend always helps me with homework.', vietnamese: 'Người bạn thân nhất của tôi luôn giúp tôi làm bài tập.' },
          ],
          keyPoints: [
            'Bước 1: Tìm động từ chính — từ chỉ hành động hoặc trạng thái (ran, opened, helps)',
            'Bước 2: Tìm chủ ngữ — ai/cái gì thực hiện hành động (boy, she, friend)',
            'Bước 3: Xác định tân ngữ — đối tượng nhận hành động (school, door, me)',
            'Bước 4: Các từ còn lại thường là tính từ (tall, big, old), trạng từ (quickly, carefully, always), giới từ (to, with)',
          ],
        },
      ],
      quiz: [
        {
          question: 'In "The students are studying", what part of speech is "students"?',
          options: ['Verb', 'Adjective', 'Noun', 'Adverb'],
          correctIndex: 2,
          explanation: '"Students" đứng sau mạo từ "the" và chỉ người, nên là danh từ (noun).',
        },
        {
          question: 'Which word is an adverb in: "She speaks fluently"?',
          options: ['She', 'speaks', 'fluently', 'none'],
          correctIndex: 2,
          explanation: '"Fluently" có đuôi -ly và bổ nghĩa cho động từ "speaks" (cho biết cách nói), nên là trạng từ (adverb).',
        },
        {
          question: 'In "She carefully opened the old wooden door", which word is a conjunction?',
          options: ['carefully', 'opened', 'old', 'none of these'],
          correctIndex: 3,
          explanation: 'Trong câu này không có liên từ (conjunction). Cả "carefully" (trạng từ), "opened" (động từ), và "old" (tính từ) đều không phải liên từ.',
        },
        {
          question: 'Which ending is typical for nouns?',
          options: ['-ly', '-ful', '-tion', '-ize'],
          correctIndex: 2,
          explanation: 'Đuôi -tion là đuôi đặc trưng của danh từ: education, information, communication. Các đuôi khác: -ly (trạng từ), -ful (tính từ), -ize (động từ).',
        },
      ],
    },
  ],
};
