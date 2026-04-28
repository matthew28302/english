import type { Stage } from './grammar-types';

export const stage4: Stage = {
  id: 'stage-4',
  color: 'violet',
  level: 'B2-C1',
  titleVi: 'Nâng cao',
  lessons: [
    // ===== LESSON 1: Động từ khuyết thiếu ở quá khứ =====
    {
      id: 's4-l1',
      title: 'Past Modal Verbs',
      titleVi: 'Động từ khuyết thiếu ở quá khứ',
      subtopics: [
        {
          title: 'Could have + V3',
          titleVi: 'Could have + V3',
          content: 'Could have + V3 diễn tả khả năng trong quá khứ nhưng thực tế không xảy ra: \'lẽ ra có thể\'. Cũng dùng để phỏng đoán về quá khứ. Dạng phủ định: couldn\'t have + V3 = chắc chắn đã không thể.',
          examples: [
            {
              english: 'I could have gone to the party, but I decided to stay home.',
              vietnamese: 'Tôi lẽ ra có thể đi dự tiệc, nhưng tôi quyết định ở nhà.',
            },
            {
              english: 'She could have won the race if she had trained harder.',
              vietnamese: 'Cô ấy lẽ ra có thể thắng cuộc đua nếu cô ấy tập luyện chăm hơn.',
            },
            {
              english: 'The accident could have been avoided.',
              vietnamese: 'Tai nạn lẽ ra có thể được tránh khỏi.',
            },
          ],
          keyPoints: [
            'Could have + V3 = lẽ ra đã có thể (nhưng không xảy ra)',
            'Diễn tả khả năng trong quá khứ nhưng thực tế không xảy ra',
            'Cũng dùng để phỏng đoán về quá khứ (khả năng có thể xảy ra)',
            'Dạng phủ định: couldn\'t have + V3 = không thể nào đã...',
          ],
        },
        {
          title: 'Might have + V3',
          titleVi: 'Might have + V3',
          content: 'Might have + V3 diễn tả phỏng đoán về quá khứ với mức độ không chắc chắn: \'có thể đã\'. Khác với could have: might have thiên về phỏng đoán, could have thiên về khả năng không thực hiện.',
          examples: [
            {
              english: 'She might have left her phone at the office.',
              vietnamese: 'Cô ấy có thể đã để quên điện thoại ở văn phòng.',
            },
            {
              english: 'I might have forgotten to lock the door.',
              vietnamese: 'Tôi có thể đã quên khóa cửa.',
            },
            {
              english: 'They might have taken the wrong train.',
              vietnamese: 'Họ có thể đã đi nhầm tàu.',
            },
          ],
          keyPoints: [
            'Might have + V3 = có thể đã... (phỏng đoán quá khứ, ít chắc chắn hơn may have)',
            'Dùng khi không chắc chắn điều gì đã xảy ra trong quá khứ',
            'Khác với could have: might have thiên về phỏng đoán, could have thiên về khả năng không thực hiện',
            'Dạng phủ định: might not have + V3 = có thể đã không...',
          ],
        },
        {
          title: 'Should have + V3',
          titleVi: 'Should have + V3',
          content: 'Should have + V3 diễn tả sự hối tiếc hoặc phàn nàn về quá khứ: \'lẽ ra nên (nhưng đã không làm)\'. Shouldn\'t have + V3 = \'lẽ ra không nên (nhưng đã làm)\' — chỉ trích.',
          examples: [
            {
              english: 'You should have told me about the problem earlier.',
              vietnamese: 'Bạn lẽ ra nên nói cho tôi biết về vấn đề sớm hơn.',
            },
            {
              english: 'She should have studied more before the exam.',
              vietnamese: 'Cô ấy lẽ ra nên học nhiều hơn trước bài thi.',
            },
            {
              english: 'We shouldn\'t have spent so much money on that trip.',
              vietnamese: 'Chúng tôi lẽ ra không nên tiêu nhiều tiền cho chuyến đi đó.',
            },
          ],
          keyPoints: [
            'Should have + V3 = lẽ ra nên (nhưng đã không làm) — tiếc nuối, phàn nàn',
            'Shouldn\'t have + V3 = lẽ ra không nên (nhưng đã làm) — chỉ trích',
            'Rất hay dùng để diễn tả sự hối tiếc hoặc lời khuyên về quá khứ',
            'Khác với ought to have + V3 (cùng nghĩa, trang trọng hơn)',
          ],
        },
        {
          title: 'Must have + V3',
          titleVi: 'Must have + V3',
          content: 'Must have + V3 diễn tả suy luận logic chắc chắn về quá khứ: \'chắc hẳn đã\'. Dùng khi có bằng chứng rõ ràng. KHÔNG dùng mustn\'t have — dùng can\'t have + V3 cho suy luận phủ định.',
          examples: [
            {
              english: 'You must have been exhausted after the marathon.',
              vietnamese: 'Chắc hẳn bạn đã kiệt sức sau cuộc marathon.',
            },
            {
              english: 'She must have forgotten about the meeting.',
              vietnamese: 'Chắc hẳn cô ấy đã quên mất cuộc họp.',
            },
            {
              english: 'The ground is wet. It must have rained last night.',
              vietnamese: 'Mặt đất ướt. Chắc hẳn đêm qua đã mưa.',
            },
          ],
          keyPoints: [
            'Must have + V3 = chắc hẳn đã... (suy luận logic chắc chắn về quá khứ)',
            'Dùng khi có bằng chứng rõ ràng để kết luận về quá khứ',
            'KHÔNG dùng mustn\'t have → dùng can\'t have + V3 cho suy luận phủ định',
            'Can\'t have + V3 = chắc hẳn đã không... (suy luận phủ định)',
          ],
        },
        {
          title: 'Would have + V3',
          titleVi: 'Would have + V3',
          content: 'Would have + V3 diễn tả kết quả giả định trong quá khứ: \'lẽ ra đã\'. Thường đi kèm câu điều kiện loại 3 hoặc but + lý do thực tế.',
          examples: [
            {
              english: 'I would have helped you, but I didn\'t know about the problem.',
              vietnamese: 'Tôi lẽ ra đã giúp bạn, nhưng tôi không biết về vấn đề đó.',
            },
            {
              english: 'She would have accepted the offer if the salary had been higher.',
              vietnamese: 'Cô ấy lẽ ra đã nhận lời đề nghị nếu lương cao hơn.',
            },
            {
              english: 'We would have arrived on time, but the traffic was terrible.',
              vietnamese: 'Chúng tôi lẽ ra đã đến đúng giờ, nhưng giao thông quá tệ.',
            },
          ],
          keyPoints: [
            'Would have + V3 = lẽ ra đã... (kết quả giả định trong quá khứ)',
            'Thường đi kèm với câu điều kiện loại 3 hoặc but + lý do thực tế',
            'Diễn tả điều chắc chắn đã xảy ra nếu điều kiện khác đi',
            'Dùng trong câu điều kiện loại 3 mệnh đề chính',
          ],
        },
        {
          title: 'Needn\'t have + V3',
          titleVi: 'Needn\'t have + V3',
          content: 'Needn\'t have + V3 diễn tả hành động đã làm nhưng thực tế không cần thiết: \'đã không cần phải... (nhưng đã làm — thừa)\'. Khác với didn\'t need to: không cần và có thể đã không làm.',
          examples: [
            {
              english: 'You needn\'t have brought so much food. There was plenty at the party.',
              vietnamese: 'Bạn đã không cần mang nhiều thức ăn thế. Ở bữa tiệc có rất nhiều.',
            },
            {
              english: 'She needn\'t have worried. Everything turned out fine.',
              vietnamese: 'Cô ấy đã không cần lo lắng. Mọi thứ đã ổn.',
            },
            {
              english: 'We needn\'t have hurried. The train was delayed.',
              vietnamese: 'Chúng tôi đã không cần vội. Tàu bị trễ.',
            },
          ],
          keyPoints: [
            'Needn\'t have + V3 = đã không cần phải... (nhưng đã làm — thừa thãi)',
            'Diễn tả hành động đã làm nhưng thực tế không cần thiết',
            'Khác với didn\'t need to + V: không cần và có thể đã không làm',
            'Needn\'t have = đã làm thừa; didn\'t need to = không cần (không rõ có làm hay không)',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chọn đáp án đúng: "She _____ the exam. She studied very hard but the questions were too difficult."',
          options: ['should have passed', 'could have passed', 'must have passed', 'needn\'t have passed'],
          correctIndex: 1,
          explanation: 'Could have passed = lẽ ra có thể đậu (nhưng thực tế không). Should have = lẽ ra nên; must have = chắc hẳn đã; không phù hợp ngữ cảnh.',
        },
        {
          question: '"The ground is wet. It _____ last night."',
          options: ['must rain', 'must have rained', 'should have rained', 'could rain'],
          correctIndex: 1,
          explanation: 'Must have + V3 = suy luận chắc chắn về quá khứ. Mặt đất ướt → chắc hẳn đã mưa: "must have rained".',
        },
        {
          question: '"You _____ all those clothes. We have a washing machine at home." (Bạn đã mang quần áo đi giặt ở tiệm — thừa)',
          options: ['shouldn\'t have washed', 'needn\'t have washed', 'couldn\'t have washed', 'mustn\'t have washed'],
          correctIndex: 1,
          explanation: 'Needn\'t have + V3 = đã không cần phải làm (nhưng đã làm — thừa). "needn\'t have washed" = đã không cần giặt (ở tiệm).',
        },
        {
          question: '"I _____ you, but I didn\'t have your number." (Lẽ ra tôi đã gọi)',
          options: ['should call', 'would have called', 'must have called', 'might have called'],
          correctIndex: 1,
          explanation: 'Would have + V3 = lẽ ra đã... (kết quả giả định). "Would have called" = lẽ ra đã gọi, nhưng không có số điện thoại.',
        },
      ],
    },

    // ===== LESSON 2: Mệnh đề danh từ =====
    {
      id: 's4-l2',
      title: 'Noun Clauses',
      titleVi: 'Mệnh đề danh từ',
      subtopics: [
        {
          title: 'That-clause',
          titleVi: 'Mệnh đề danh từ với That',
          content: 'Mệnh đề danh từ với \'that\' (that-clause) có thể làm chủ ngữ, tân ngữ, hoặc bổ ngữ. Từ \'that\' có thể lược bỏ khi làm tân ngữ, nhưng không được bỏ khi làm chủ ngữ.',
          examples: [
            {
              english: 'That she passed the exam surprised everyone.',
              vietnamese: 'Việc cô ấy thi đậu đã làm mọi người ngạc nhiên.',
            },
            {
              english: 'I believe that honesty is the best policy.',
              vietnamese: 'Tôi tin rằng trung thực là chính sách tốt nhất.',
            },
            {
              english: 'The problem is that we don\'t have enough time.',
              vietnamese: 'Vấn đề là chúng tôi không có đủ thời gian.',
            },
          ],
          keyPoints: [
            'That-clause có thể làm chủ ngữ, tân ngữ, hoặc bổ ngữ',
            'Làm chủ ngữ: That + S + V + ... (trang trọng), thường dùng "It is ... that..."',
            'Làm tân ngữ: S + V + that + S + V (that thường có thể lược bỏ sau tân ngữ)',
            'Làm bổ ngữ: S + be + that + clause',
          ],
        },
        {
          title: 'Wh-clause',
          titleVi: 'Mệnh đề danh từ với Wh-words (what, where, when, why, how, whether/if)',
          content: 'Mệnh đề danh từ với từ hỏi (wh-clause) dùng what (những gì), where (nơi mà), when (khi nào), why (tại sao), how (như thế nào), whether/if (có...hay không). Trật tự từ: S + V (không đảo như câu hỏi).',
          examples: [
            {
              english: 'What he said made me angry.',
              vietnamese: 'Những gì anh ấy nói đã làm tôi tức giận.',
            },
            {
              english: 'I don\'t know where she has gone.',
              vietnamese: 'Tôi không biết cô ấy đã đi đâu.',
            },
            {
              english: 'Whether we go or not depends on the weather.',
              vietnamese: 'Việc chúng tôi đi hay không phụ thuộc vào thời tiết.',
            },
            {
              english: 'Can you explain how this machine works?',
              vietnamese: 'Bạn có thể giải thích cách máy này hoạt động không?',
            },
          ],
          keyPoints: [
            'Wh-clause: what (những gì), where (nơi mà), when (khi nào), why (tại sao), how (như thế nào)',
            'Whether/if: có...hay không (whether trang trọng hơn, dùng khi có "or not")',
            'Trật tự từ trong noun clause: S + V (không đảo như câu hỏi)',
            'Wh-clause có thể làm chủ ngữ, tân ngữ, bổ ngữ',
          ],
        },
        {
          title: 'Noun Clause as Subject, Object, and Complement',
          titleVi: 'Mệnh đề danh từ làm chủ ngữ, tân ngữ, bổ ngữ',
          content: 'Mệnh đề danh từ có thể đóng vai trò chủ ngữ (đứng đầu câu), tân ngữ (sau động từ), hoặc bổ ngữ (sau động từ to be). Khi làm chủ ngữ, thường dùng cấu trúc \'It is...that...\' cho tự nhiên hơn.',
          examples: [
            {
              english: 'That the earth revolves around the sun is a scientific fact. (subject)',
              vietnamese: 'Việc trái đất quay quanh mặt trời là một sự kiện khoa học. (chủ ngữ)',
            },
            {
              english: 'I realize that I made a mistake. (object)',
              vietnamese: 'Tôi nhận ra rằng tôi đã mắc sai lầm. (tân ngữ)',
            },
            {
              english: 'The truth is that nobody knows the answer. (complement)',
              vietnamese: 'Sự thật là không ai biết câu trả lời. (bổ ngữ)',
            },
          ],
          keyPoints: [
            'Chủ ngữ: That-clause đứng đầu câu (trang trọng) hoặc "It is...that..." (thông dụng)',
            'Tân ngữ: sau các động từ think, believe, know, realize, hope, discover...',
            'Bổ ngữ: sau động từ "be" (The fact/reason/truth is that...)',
            'That-clause làm tân ngữ có thể lược bỏ "that"; làm chủ ngữ thì không',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chọn câu đúng với mệnh đề danh từ làm chủ ngữ:',
          options: [
            'What she said was very interesting.',
            'What did she say was very interesting.',
            'What she said it was very interesting.',
            'What she says were very interesting.',
          ],
          correctIndex: 0,
          explanation: 'Noun clause làm chủ ngữ: trật tự S + V (không đảo), không cần đại từ lặp lại. "What she said" (chủ ngữ số ít) + "was".',
        },
        {
          question: 'Hoàn thành: "I don\'t know _____ he will come or not."',
          options: ['that', 'whether', 'what', 'which'],
          correctIndex: 1,
          explanation: 'Khi có "or not" → dùng "whether" (không dùng "if" trong trường hợp này). "whether he will come or not" = có đến hay không.',
        },
        {
          question: 'Mệnh đề danh từ trong câu "The problem is that we lack funding" đóng vai trò gì?',
          options: ['Chủ ngữ (Subject)', 'Tân ngữ (Object)', 'Bổ ngữ (Complement)', 'Định ngữ (Modifier)'],
          correctIndex: 2,
          explanation: '"that we lack funding" đứng sau "is" bổ nghĩa cho chủ ngữ "the problem" → bổ ngữ (subject complement).',
        },
        {
          question: 'Chọn cách viết lại đúng: "That he survived the crash is a miracle."',
          options: [
            'It is a miracle that he survived the crash.',
            'It is a miracle he survived the crash is a miracle.',
            'A miracle is that he survived the crash.',
            'Both A and C are correct.',
          ],
          correctIndex: 3,
          explanation: 'Cả A và C đều đúng. A: cấu trúc "It is + N + that-clause". C: bổ ngữ đứng sau "be".',
        },
      ],
    },

    // ===== LESSON 3: Câu giả định và cấu trúc đặc biệt =====
    {
      id: 's4-l3',
      title: 'Subjunctive & Special Structures',
      titleVi: 'Câu giả định và cấu trúc đặc biệt',
      subtopics: [
        {
          title: 'It\'s (high) time + S + V-ed',
          titleVi: 'It\'s (high) time + S + V-ed',
          content: 'It\'s (high/about) time + S + V2/ed: đã đến lúc ai đó phải làm gì (nhưng chưa làm). V2/ed ở đây là giả định (subjunctive), không phải thì quá khứ. It\'s time + to V: đã đến lúc làm gì (chung chung).',
          examples: [
            {
              english: 'It\'s time you went to bed.',
              vietnamese: 'Đã đến lúc bạn đi ngủ rồi.',
            },
            {
              english: 'It\'s high time we left for the airport.',
              vietnamese: 'Đã đến lúc chúng tôi phải xuất phát đến sân bay rồi.',
            },
            {
              english: 'It\'s about time she found a job.',
              vietnamese: 'Đã đến lúc cô ấy tìm việc làm rồi.',
            },
          ],
          keyPoints: [
            'It\'s (high/about) time + S + V2/ed: đã đến lúc ai đó phải làm gì (nhưng chưa làm)',
            'V2/ed ở đây KHÔNG phải thì quá khứ mà là giả định (subjunctive)',
            'It\'s time + to V: đã đến lúc làm gì (chủ động, chung chung)',
            'It\'s time + S + V2/ed: nhấn mạnh việc nên đã làm (hối tiếc/giục giã)',
          ],
        },
        {
          title: 'Would rather + S + V',
          titleVi: 'Would rather + S + V',
          content: 'Would rather + S + V2/ed: muốn ai đó làm gì (giả định, trái thực tế hiện tại). Would rather + S + hadn\'t + V3: muốn ai đó đã không làm gì (quá khứ). Would rather + V-bare: thà làm gì (cùng chủ ngữ).',
          examples: [
            {
              english: 'I would rather you came tomorrow instead of today.',
              vietnamese: 'Tôi muốn bạn đến ngày mai thay vì hôm nay.',
            },
            {
              english: 'She would rather he didn\'t know about the secret.',
              vietnamese: 'Cô ấy muốn anh ấy không biết về bí mật đó.',
            },
            {
              english: 'I\'d rather you stayed here with me.',
              vietnamese: 'Tôi muốn bạn ở lại đây với tôi.',
            },
          ],
          keyPoints: [
            'Would rather + S + V2/ed: muốn ai đó làm gì (giả định, trái với thực tế hiện tại)',
            'Would rather + S + hadn\'t + V3: muốn ai đó đã không làm gì (quá khứ)',
            'Would rather + V-bare: thà làm gì (cùng chủ ngữ): I\'d rather stay home.',
            'Would rather + V-bare + than + V-bare: thà làm A hơn B',
          ],
        },
        {
          title: 'As if / As though',
          titleVi: 'As if / As though (như thể là)',
          content: 'As if / As though (như thể là): + V2/ed (giả định trái hiện tại, dùng \'were\' cho mọi ngôi), + had V3 (giả định trái quá khứ), + hiện tại (có thể xảy ra thật). As if và as though hoàn toàn đồng nghĩa.',
          examples: [
            {
              english: 'She acts as if she were the boss.',
              vietnamese: 'Cô ấy cư xử như thể cô ấy là sếp.',
            },
            {
              english: 'He talks as though he knew everything.',
              vietnamese: 'Anh ấy nói chuyện như thể anh ấy biết mọi thứ.',
            },
            {
              english: 'It looks as if it is going to rain.',
              vietnamese: 'Trời trông như thể sắp mưa.',
            },
            {
              english: 'She looked as if she had seen a ghost.',
              vietnamese: 'Cô ấy trông như thể đã thấy ma.',
            },
          ],
          keyPoints: [
            'As if / As though + V2/ed (giả định trái với hiện tại): dùng "were" cho tất cả các ngôi',
            'As if / As though + had + V3 (giả định trái với quá khứ)',
            'As if / As though + hiện tại (có thể xảy ra thật): dùng thì bình thường',
            'As if và as though hoàn toàn đồng nghĩa, có thể thay thế cho nhau',
          ],
        },
        {
          title: 'Subjunctive after verbs of request',
          titleVi: 'Động từ yêu cầu + that + S + V-bare (suggest, recommend, insist, demand, require)',
          content: 'Sau các động từ yêu cầu/giới thiệu (suggest, recommend, insist, demand, require, propose) + that + S + V-bare (nguyên mẫu không \'to\'). Bị động: that + S + be + V3. Phủ định: that + S + not + V-bare.',
          examples: [
            {
              english: 'The doctor suggested that she take more rest.',
              vietnamese: 'Bác sĩ đề nghị cô ấy nghỉ ngơi nhiều hơn.',
            },
            {
              english: 'I insist that he be present at the meeting.',
              vietnamese: 'Tôi yêu cầu anh ấy phải có mặt tại cuộc họp.',
            },
            {
              english: 'The manager demanded that the report be submitted by Friday.',
              vietnamese: 'Quản lý yêu cầu báo cáo phải được nộp trước thứ Sáu.',
            },
            {
              english: 'They recommended that we not park here.',
              vietnamese: 'Họ khuyến cáo chúng tôi không đỗ xe ở đây.',
            },
          ],
          keyPoints: [
            'S + suggest/recommend/insist/demand/require/propose + that + S + V-bare',
            'V-bare = động từ nguyên mẫu không "to" (giống ngôi nào cũng vậy)',
            'Dạng bị động: that + S + be + V3',
            'Phủ định: that + S + not + V-bare (không dùng don\'t/doesn\'t)',
            'Dùng sau tính từ: It is essential/necessary/important that + S + V-bare',
          ],
        },
      ],
      quiz: [
        {
          question: 'Hoàn thành: "It\'s high time you _____ smoking."',
          options: ['stop', 'stopped', 'stopping', 'to stop'],
          correctIndex: 1,
          explanation: 'It\'s (high) time + S + V2/ed (giả định). "stopped" là dạng đúng.',
        },
        {
          question: '"I would rather you _____ me the truth yesterday."',
          options: ['tell', 'told', 'had told', 'would tell'],
          correctIndex: 2,
          explanation: 'Would rather + S + had V3 (quá khứ): muốn ai đó đã làm gì trong quá khứ. "had told" = lẽ ra nên nói thật.',
        },
        {
          question: 'Chọn câu giả định đúng: "The teacher insisted that every student _____ on time."',
          options: ['is', 'was', 'be', 'were'],
          correctIndex: 2,
          explanation: 'Insist that + S + V-bare (giả định). Mọi ngôi đều dùng "be" (không "is/am/are"). "every student be on time" là đúng.',
        },
        {
          question: 'Hoàn thành: "She looks as if she _____ a ghost." (Cô ấy vừa thấy ma — giả định không thật)',
          options: ['saw', 'sees', 'had seen', 'has seen'],
          correctIndex: 2,
          explanation: 'As if + had V3 khi giả định trái với quá khứ. "had seen" = như thể đã thấy (trái với thực tế — thực tế không có ma).',
        },
      ],
    },

    // ===== LESSON 4: Đảo ngữ nâng cao =====
    {
      id: 's4-l4',
      title: 'Advanced Inversion',
      titleVi: 'Đảo ngữ nâng cao',
      subtopics: [
        {
          title: 'Inversion with Negative Adverbs',
          titleVi: 'Đảo ngữ với trạng từ phủ định (Never, Rarely, Seldom, Hardly, No sooner)',
          content: 'Khi câu bắt đầu bằng trạng từ phủ định (Never, Rarely, Seldom, Hardly, No sooner), đảo trợ động từ lên trước chủ ngữ. Hardly had S + V3 + when...: vừa mới...thì. No sooner had S + V3 + than...: vừa mới...thì.',
          examples: [
            {
              english: 'Never have I seen such a beautiful sunset.',
              vietnamese: 'Chưa bao giờ tôi thấy một hoàng hôn đẹp như vậy.',
            },
            {
              english: 'Rarely does she complain about anything.',
              vietnamese: 'Hiếm khi cô ấy phàn nàn về bất cứ điều gì.',
            },
            {
              english: 'Hardly had I arrived when the phone rang.',
              vietnamese: 'Tôi vừa đến thì điện thoại reo.',
            },
            {
              english: 'No sooner had she left than it started to rain.',
              vietnamese: 'Cô ấy vừa đi thì trời bắt đầu mưa.',
            },
          ],
          keyPoints: [
            'Never/Rarely/Seldom + trợ động từ + S + V (đảo trợ động từ)',
            'Hardly + had + S + V3 + when + S + V2: vừa mới...thì',
            'No sooner + had + S + V3 + than + S + V2: vừa mới...thì',
            'Not only + trợ động từ + S + V, but S + also + V: không những...mà còn',
          ],
        },
        {
          title: 'Inversion with So/Such...that',
          titleVi: 'Đảo ngữ với so sánh (So...that, Such...that)',
          content: 'Đảo ngữ với so...that và such...that để nhấn mạnh: So + adj/adv + trợ động từ + S + that...; Such + (a/an) + N + trợ động từ + S + that... Cấu trúc này trang trọng, thường dùng trong văn viết.',
          examples: [
            {
              english: 'So beautiful was the sunset that we stood there in awe.',
              vietnamese: 'Hoàng hôn đẹp đến nỗi chúng tôi đứng đó kinh ngạc.',
            },
            {
              english: 'Such was her anger that she couldn\'t speak.',
              vietnamese: 'Sự tức giận của cô lớn đến nỗi cô không thể nói.',
            },
            {
              english: 'So quickly did he run that nobody could catch him.',
              vietnamese: 'Anh ấy chạy nhanh đến nỗi không ai bắt được.',
            },
          ],
          keyPoints: [
            'So + adj/adv + trợ động từ + S + V + that...: quá...đến nỗi',
            'Such + (a/an) + N + trợ động từ + S + V + that...: quá...đến nỗi',
            'Đảo "so/such" lên đầu câu để nhấn mạnh',
            'Cấu trúc này trang trọng, thường dùng trong văn viết',
          ],
        },
        {
          title: 'Inversion with Here/There/Up/Down',
          titleVi: 'Đảo ngữ với here/there/up/down',
          content: 'Đảo ngữ với here/there/up/down + V + S (khi S là danh từ): Here comes the bus! Nếu S là đại từ thì KHÔNG đảo: Here it comes. Dùng chủ yếu trong văn nói và miêu tả sinh động.',
          examples: [
            {
              english: 'Here comes the bus!',
              vietnamese: 'Xe buýt đến rồi!',
            },
            {
              english: 'There goes the last train.',
              vietnamese: 'Chuyến tàu cuối đi rồi.',
            },
            {
              english: 'Up went the balloon into the sky.',
              vietnamese: 'Khí cầu bay lên bầu trời.',
            },
            {
              english: 'Down fell the leaves in the autumn wind.',
              vietnamese: 'Lá rơi xuống trong gió thu.',
            },
          ],
          keyPoints: [
            'Here/There/Up/Down + V + S (đảo toàn bộ khi S là danh từ)',
            'Here/There + V + S: diễn tả hành động đang xảy ra',
            'Nếu S là đại từ: KHÔNG đảo — Here it comes (không: Here comes it)',
            'Dùng chủ yếu trong văn nói và miêu tả sinh động',
          ],
        },
        {
          title: 'Inversion with Only',
          titleVi: 'Đảo ngữ với only (Only then, Only when, Only after)',
          content: 'Đảo ngữ với only + then/when/after/later/by: Only + trợ động từ + S + V trong mệnh đề chính. Only when/by + V-ing: chỉ khi nào/bằng cách nào mới. Chỉ đảo ở mệnh đề chính, không đảo ở mệnh đề phụ.',
          examples: [
            {
              english: 'Only then did I understand what she meant.',
              vietnamese: 'Chỉ đến lúc đó tôi mới hiểu ý cô ấy.',
            },
            {
              english: 'Only when he arrived did the meeting begin.',
              vietnamese: 'Chỉ khi anh ấy đến, cuộc họp mới bắt đầu.',
            },
            {
              english: 'Only after finishing the test can you leave the room.',
              vietnamese: 'Chỉ sau khi làm xong bài kiểm tra, bạn mới có thể rời phòng.',
            },
          ],
          keyPoints: [
            'Only + then/when/after + trợ động từ + S + V',
            'Only later + trợ động từ + S + V: chỉ sau đó mới',
            'Only by + V-ing + trợ động từ + S + V: chỉ bằng cách...mới',
            'Đảo trợ động từ trong mệnh đề chính (không đảo trong mệnh đề phụ after/when)',
          ],
        },
      ],
      quiz: [
        {
          question: 'Đảo ngữ đúng: "Never _____ such terrible service."',
          options: [
            'I have experienced',
            'have I experienced',
            'I did experience',
            'did I experienced',
          ],
          correctIndex: 1,
          explanation: 'Never + trợ động từ + S + V: "Never have I experienced" — đảo trợ động từ "have" lên trước chủ ngữ.',
        },
        {
          question: 'Chọn câu đảo ngữ đúng với "so...that": "The soup was so hot that I couldn\'t eat it."',
          options: [
            'So hot the soup was that I couldn\'t eat it.',
            'So hot was the soup that I couldn\'t eat it.',
            'So was the soup hot that I couldn\'t eat it.',
            'So hot that I couldn\'t eat it the soup was.',
          ],
          correctIndex: 1,
          explanation: 'So + adj + trợ động từ + S + that...: "So hot was the soup that..."',
        },
        {
          question: '"No sooner had the teacher entered the room _____ the students stopped talking."',
          options: ['that', 'when', 'than', 'then'],
          correctIndex: 2,
          explanation: 'No sooner...than (vừa mới...thì). Cặp từ cố định: No sooner + had S V3 + than + S V2.',
        },
        {
          question: 'Chọn câu đúng với đảo ngữ "only":',
          options: [
            'Only when you finish can you leave.',
            'Only when you finish you can leave.',
            'Only when do you finish can you leave.',
            'Only when you finish you leave can.',
          ],
          correctIndex: 0,
          explanation: 'Only when + mệnh đề phụ + trợ động từ + S + V (chỉ đảo ở mệnh đề chính). "can you leave" = đảo trợ động từ.',
        },
      ],
    },

    // ===== LESSON 5: Câu chẻ =====
    {
      id: 's4-l5',
      title: 'Cleft Sentences',
      titleVi: 'Câu chẻ',
      subtopics: [
        {
          title: 'It is/was...that...',
          titleVi: 'Câu chẻ với It is/was...that...',
          content: 'Câu chẻ với It is/was + focus + that/who + phần còn lại. Dùng để nhấn mạnh một phần của câu (người, vật, nơi chốn, thời gian). Who: nhấn mạnh người; That: nhấn mạnh cả người và vật.',
          examples: [
            {
              english: 'It was John who broke the window.',
              vietnamese: 'Chính John đã làm vỡ cửa sổ.',
            },
            {
              english: 'It is the manager that makes the final decision.',
              vietnamese: 'Chính quản lý là người ra quyết định cuối cùng.',
            },
            {
              english: 'It was in Paris that they first met.',
              vietnamese: 'Chính ở Paris là nơi họ lần đầu gặp nhau.',
            },
          ],
          keyPoints: [
            'It is/was + focus + that/who + rest of sentence',
            'Dùng để nhấn mạnh một phần của câu (người, vật, nơi chốn, thời gian)',
            'Who: nhấn mạnh người; That: nhấn mạnh cả người và vật',
            'Khi nhấn mạnh tân ngữ: It was the book that I bought yesterday.',
          ],
        },
        {
          title: 'What...is/was...',
          titleVi: 'Câu chẻ với What...is/was...',
          content: 'Câu chẻ với What + S + V + is/was + focus. Nhấn mạnh thông tin ở cuối câu. Phần \'What + S + V\' làm chủ ngữ. Động từ sau is/was có thể là V-bare, to V, hoặc danh từ.',
          examples: [
            {
              english: 'What I need is a good night\'s sleep.',
              vietnamese: 'Điều tôi cần là một giấc ngủ ngon.',
            },
            {
              english: 'What bothers me is his attitude.',
              vietnamese: 'Điều làm tôi bực mình là thái độ của anh ấy.',
            },
            {
              english: 'What she wants is to be left alone.',
              vietnamese: 'Điều cô ấy muốn là được để yên.',
            },
          ],
          keyPoints: [
            'What + S + V + is/was + focus',
            'Nhấn mạnh thông tin ở cuối câu (sau is/was)',
            'Phần "What + S + V" làm chủ ngữ (danh từ clause)',
            'Động từ sau "is/was" có thể là V-bare, to V, hoặc danh từ/cụm danh từ',
          ],
        },
        {
          title: 'Cleft Sentences for Emphasis',
          titleVi: 'Câu chẻ dùng để nhấn mạnh',
          content: 'Câu chẻ dùng để nhấn mạnh: It wasn\'t until...that... (mãi cho đến khi...mới...), It is/was + N + that (nhấn mạnh danh từ), What + S + V + is (nhấn mạnh hành động/sự việc). Dùng trong văn nói và viết để tạo nhấn mạnh.',
          examples: [
            {
              english: 'I didn\'t realize the importance of family until I became a parent. → It wasn\'t until I became a parent that I realized the importance of family.',
              vietnamese: 'Mãi cho đến khi làm cha mẹ, tôi mới nhận ra tầm quan trọng của gia đình.',
            },
            {
              english: 'She bought a new car last week. → It was a new car that she bought last week.',
              vietnamese: 'Chính là một chiếc xe mới mà cô ấy đã mua tuần trước.',
            },
            {
              english: 'I hate waiting in long lines. → What I hate is waiting in long lines.',
              vietnamese: 'Điều tôi ghét là phải xếp hàng dài.',
            },
          ],
          keyPoints: [
            'It wasn\'t until...that...: mãi cho đến khi...mới... (nhấn mạnh thời điểm)',
            'It is/was + N + that: nhấn mạnh danh từ',
            'What + S + V + is: nhấn mạnh hành động hoặc sự việc',
            'Dùng trong văn nói và viết để tạo sự nhấn mạnh, thu hút sự chú ý',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chuyển thành câu chẻ nhấn mạnh "Mary": "Mary sent the email."',
          options: [
            'It was Mary who sent the email.',
            'It was the email who Mary sent.',
            'It is Mary that was sent the email.',
            'What Mary sent was the email.',
          ],
          correctIndex: 0,
          explanation: 'Nhấn mạnh chủ ngữ "Mary": It was + Mary + who + sent the email.',
        },
        {
          question: 'Hoàn thành câu chẻ: "What I really want _____ a peaceful life."',
          options: ['are', 'is', 'were', 'have been'],
          correctIndex: 1,
          explanation: '"What I really want" = điều tôi muốn (danh từ đơn số) → động từ "is". "a peaceful life" là tân ngữ đơn số.',
        },
        {
          question: 'Chuyển: "I didn\'t know her name until she told me." → câu chẻ:',
          options: [
            'It wasn\'t until she told me that I knew her name.',
            'It was until she told me that I didn\'t know her name.',
            'It wasn\'t until she told me I knew her name.',
            'What I didn\'t know was her name until she told me.',
          ],
          correctIndex: 0,
          explanation: 'Câu chẻ với "It wasn\'t until...that...": "It wasn\'t until she told me that I knew her name."',
        },
        {
          question: '"It was in the library that I found the book." Nhấn mạnh điều gì?',
          options: ['Người tìm sách', 'Cuốn sách', 'Nơi tìm thấy sách', 'Thời gian tìm sách'],
          correctIndex: 2,
          explanation: '"in the library" là nơi chốn được nhấn mạnh: chính ở thư viện là nơi tôi tìm thấy cuốn sách.',
        },
      ],
    },

    // ===== LESSON 6: Cấu trúc song song =====
    {
      id: 's4-l6',
      title: 'Parallel Structure',
      titleVi: 'Cấu trúc song song',
      subtopics: [
        {
          title: 'Parallel with and/or/but',
          titleVi: 'Song song với and/or/but',
          content: 'Cấu trúc song song với and/or/but: các thành phần nối phải cùng dạng ngữ pháp. Danh từ + and + danh từ; V-ing + and + V-ing; tính từ + and + tính từ. Không song song gây hiểu lầm.',
          examples: [
            {
              english: 'She likes reading, writing, and swimming. (V-ing, V-ing, V-ing)',
              vietnamese: 'Cô ấy thích đọc, viết, và bơi.',
            },
            {
              english: 'He is intelligent, hardworking, and kind. (adj, adj, adj)',
              vietnamese: 'Anh ấy thông minh, chăm chỉ, và tốt bụng.',
            },
            {
              english: 'They can stay or leave. (V, V)',
              vietnamese: 'Họ có thể ở lại hoặc rời đi.',
            },
          ],
          keyPoints: [
            'Các thành phần nối bằng and/or/but phải cùng dạng ngữ pháp',
            'Danh từ + and + danh từ; V-ing + and + V-ing; tính từ + and + tính từ',
            'Việc không song song gây hiểu lầm và câu kém mạch lạc',
            'Sai: She likes reading, to write, and swim. → Đúng: reading, writing, and swimming.',
          ],
        },
        {
          title: 'Parallel with Correlative Conjunctions',
          titleVi: 'Song song với both...and / not only...but also / either...or / neither...nor',
          content: 'Cấu trúc song song với liên từ tương quan (both...and, not only...but also, either...or, neither...nor): A và B phải cùng dạng ngữ pháp. Chủ ngữ: neither A nor B → động từ chia theo B (nguyên tắc gần).',
          examples: [
            {
              english: 'Both the teacher and the students were excited.',
              vietnamese: 'Cả giáo viên lẫn học sinh đều hào hứng.',
            },
            {
              english: 'She is not only talented but also hardworking.',
              vietnamese: 'Cô ấy không chỉ có tài mà còn chăm chỉ.',
            },
            {
              english: 'You can either come with us or stay here.',
              vietnamese: 'Bạn có thể đi cùng chúng tôi hoặc ở lại đây.',
            },
            {
              english: 'Neither the manager nor the employees knew about the change.',
              vietnamese: 'Cả quản lý lẫn nhân viên đều không biết về sự thay đổi.',
            },
          ],
          keyPoints: [
            'Both A and B: cả A lẫn B (A, B cùng dạng)',
            'Not only A but also B: không chỉ A mà còn B (A, B cùng dạng)',
            'Either A or B: hoặc A hoặc B (A, B cùng dạng)',
            'Neither A nor B: không A mà cũng không B (A, B cùng dạng)',
            'Chủ ngữ: Neither A nor B → động từ chia theo B (nguyên tắc gần)',
          ],
        },
        {
          title: 'Parallel in Lists and Comparisons',
          titleVi: 'Song song trong danh sách và so sánh',
          content: 'Cấu trúc song song trong danh sách (tất cả các mục phải cùng dạng) và so sánh (so sánh cái gì với cái cùng loại). Sai: \'intelligence and to be kind\' → Đúng: \'intelligence and kindness\'.',
          examples: [
            {
              english: 'The new model is faster, lighter, and more efficient than the old one.',
              vietnamese: 'Mẫu mới nhanh hơn, nhẹ hơn, và hiệu quả hơn mẫu cũ.',
            },
            {
              english: 'He enjoys hiking in the mountains and swimming in the ocean.',
              vietnamese: 'Anh ấy thích đi bộ đường dài trên núi và bơi ở đại dương.',
            },
            {
              english: 'Running a marathon requires strength, endurance, and determination.',
              vietnamese: 'Chạy marathon đòi hỏi sức mạnh, sức bền, và quyết tâm.',
            },
          ],
          keyPoints: [
            'Trong danh sách: tất cả các mục phải cùng dạng (đều là N, V-ing, to V...)',
            'Trong so sánh: so sánh cái gì với cái cùng loại',
            'So sánh hơn: faster, lighter, more efficient → phải song song cấu trúc',
            'Sai: She is known for her intelligence and to be kind. → Đúng: intelligence and kindness',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chọn câu có cấu trúc song song đúng:',
          options: [
            'He enjoys swimming, running, and to ride bikes.',
            'He enjoys swimming, running, and riding bikes.',
            'He enjoys to swim, running, and riding bikes.',
            'He enjoys swimming, to run, and riding bikes.',
          ],
          correctIndex: 1,
          explanation: 'Tất cả phải cùng dạng V-ing: swimming, running, riding. Các đáp án khác trộn lẫn V-ing và to V.',
        },
        {
          question: '"Neither the cats nor the dog _____ allowed outside." (Động từ chia theo nguyên tắc gần)',
          options: ['is', 'are', 'was', 'were'],
          correctIndex: 0,
          explanation: 'Neither A nor B → động từ chia theo B (nguyên tắc gần nhất). B = "the dog" (số ít) → "is". Nếu là "Neither the dog nor the cats" → "are".',
        },
        {
          question: 'Sửa lỗi song song: "She is not only beautiful but also a great singer."',
          options: [
            'She is not only beautiful but also sings greatly.',
            'She is not only beautiful but also great at singing.',
            'She is not only a beauty but also a great singer.',
            'Both B and C are correct.',
          ],
          correctIndex: 3,
          explanation: 'Cả B (adj + adj phrase) và C (N + N) đều đúng cấu trúc song song. Nguyên bản sai vì trộn adj (beautiful) với N (singer).',
        },
        {
          question: 'Chọn câu có cấu trúc song song đúng:',
          options: [
            'The course requires writing essays, to give presentations, and participating in discussions.',
            'The course requires writing essays, giving presentations, and participating in discussions.',
            'The course requires to write essays, giving presentations, and participating in discussions.',
            'The course requires writing essays, give presentations, and participating in discussions.',
          ],
          correctIndex: 1,
          explanation: 'Tất cả cùng dạng V-ing: writing, giving, participating. Các đáp án khác trộn lẫn các dạng khác nhau.',
        },
      ],
    },

    // ===== LESSON 7: Dấu câu nâng cao =====
    {
      id: 's4-l7',
      title: 'Advanced Punctuation',
      titleVi: 'Dấu câu nâng cao',
      subtopics: [
        {
          title: 'Semicolon (;)',
          titleVi: 'Chấm phẩy (Semicolon)',
          content: 'Dấu chấm phẩy (;) nối hai câu độc lập có quan hệ chặt chẽ, thay vì dùng dấu chấm. Dùng trước conjunctive adverbs (however, therefore, moreover...). Phân tách các mục trong danh sách phức tạp.',
          examples: [
            {
              english: 'I have a big test tomorrow; I can\'t go out tonight.',
              vietnamese: 'Ngày mai tôi có bài kiểm tra quan trọng; tối nay tôi không thể đi chơi.',
            },
            {
              english: 'She speaks three languages: English, French, and Spanish; however, she writes only in English.',
              vietnamese: 'Cô ấy nói ba ngôn ngữ: tiếng Anh, tiếng Pháp và tiếng Tây Ban Nha; tuy nhiên, cô ấy chỉ viết bằng tiếng Anh.',
            },
            {
              english: 'Some people prefer coffee; others prefer tea.',
              vietnamese: 'Một số người thích cà phê; những người khác thích trà.',
            },
          ],
          keyPoints: [
            'Nối hai câu độc lập có quan hệ chặt chẽ (thay vì dùng dấu chấm + câu mới)',
            'Dùng trước conjunctive adverbs: however, therefore, moreover, nevertheless, thus...',
            'Phân tách các mục trong danh sách khi mục đã chứa dấu phẩy',
            'KHÔNG dùng sau dependent clause đứng trước independent clause (dùng dấu phẩy)',
          ],
        },
        {
          title: 'Colon (:)',
          titleVi: 'Hai chấm (Colon)',
          content: 'Dấu hai chấm (:) dùng để giới thiệu danh sách, lời giải thích, hoặc định nghĩa. Phải đứng sau một câu hoàn chỉnh. Dùng trong thư trang trọng (Dear Sir:) và chia tỷ lệ (3:1).',
          examples: [
            {
              english: 'There are three primary colors: red, blue, and yellow.',
              vietnamese: 'Có ba màu cơ bản: đỏ, xanh dương, và vàng.',
            },
            {
              english: 'The rule is simple: treat others as you wish to be treated.',
              vietnamese: 'Quy tắc rất đơn giản: đối xử với người khác như bạn muốn được đối xử.',
            },
            {
              english: 'She had one goal in mind: to win the championship.',
              vietnamese: 'Cô ấy có một mục tiêu trong đầu: giành chức vô địch.',
            },
          ],
          keyPoints: [
            'Dùng trước danh sách, giải thích, hoặc lời trích dẫn',
            'Dùng sau một câu hoàn chỉnh để giới thiệu thông tin chi tiết',
            'KHÔNG dùng colon giữa động từ và tân ngữ, giữa giới từ và tân ngữ',
            'Trong thư tín trang trọng: Dear Sir/Madam: (dùng colon, không dùng phẩy)',
          ],
        },
        {
          title: 'Dash (—)',
          titleVi: 'Dấu gạch ngang (Dash)',
          content: 'Dấu gạch ngang (—) dùng để nhấn mạnh thông tin bổ sung, thay thế dấu phẩy hoặc dấu ngoặc đơn. Dấu gạch ngang dài (em dash) phổ biến hơn dấu gạch ngang ngắn (en dash) trong văn viết.',
          examples: [
            {
              english: 'She finally decided — after much deliberation — to accept the job.',
              vietnamese: 'Cô ấy cuối cùng đã quyết định — sau nhiều cân nhắc — nhận công việc.',
            },
            {
              english: 'The result was exactly what we expected — a complete disaster.',
              vietnamese: 'Kết quả đúng như chúng tôi mong đợi — một thảm họa hoàn toàn.',
            },
            {
              english: 'Three students — Tom, Jane, and Alex — were absent today.',
              vietnamese: 'Ba học sinh — Tom, Jane và Alex — vắng mặt hôm nay.',
            },
          ],
          keyPoints: [
            'Em dash (—): nhấn mạnh hoặc ngắt đột ngột, thay thế dấu ngoặc đơn hoặc dấu phẩy',
            'Dùng để bổ sung thông tin hoặc giải thích',
            'Dùng trước tóm tắt hoặc kết luận bất ngờ',
            'Ngoặc đơn () ít nhấn mạnh; dấu phẩy ít nhấn mạnh hơn; dash nhấn mạnh nhất',
          ],
        },
        {
          title: 'Parentheses ()',
          titleVi: 'Dấu ngoặc đơn (Parentheses)',
          content: 'Dấu ngoặc đơn (( )) dùng để thêm thông tin bổ sung không thiết yếu, giải thích thuật ngữ, hoặc thêm thông tin tham chiếu. Nội dung trong ngoặc không ảnh hưởng ngữ pháp câu.',
          examples: [
            {
              english: 'The conference (which was held in Vienna) attracted over 500 participants.',
              vietnamese: 'Hội nghị (được tổ chức tại Vienna) đã thu hút hơn 500 người tham dự.',
            },
            {
              english: 'He received a bonus ($5,000) for his outstanding performance.',
              vietnamese: 'Anh ấy nhận được tiền thưởng (5.000 đô la) vì thành tích xuất sắc.',
            },
            {
              english: 'The results (see Table 3) confirm our hypothesis.',
              vietnamese: 'Kết quả (xem Bảng 3) xác nhận giả thuyết của chúng tôi.',
            },
          ],
          keyPoints: [
            'Bổ sung thông tin phụ (có thể bỏ qua mà câu vẫn hoàn chỉnh)',
            'Dùng để thêm giải thích, tham chiếu, viết tắt, hoặc số liệu',
            'Dấu chấm câu: nếu nội dung trong ngoặc thuộc câu → dấu chấm ở ngoài ngoặc',
            'Nếu nội dung trong ngoặc là câu riêng → dấu chấm ở trong ngoặc',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chọn dấu câu phù hợp: "She studied very hard _____ she still failed the exam."',
          options: [';', ':', '—', '()'],
          correctIndex: 0,
          explanation: 'Hai câu độc lập có quan hệ đối lập → dùng dấu chấm phẩy (;). "She studied very hard; she still failed the exam."',
        },
        {
          question: 'Dấu nào dùng trước một danh sách giải thích?',
          options: ['Semicolon (;)', 'Colon (:)', 'Dash (—)', 'Parentheses ()'],
          correctIndex: 1,
          explanation: 'Colon (:) dùng trước danh sách hoặc giải thích. Ví dụ: "There are three options: A, B, and C."',
        },
        {
          question: 'Chọn câu dùng dash đúng:',
          options: [
            'The answer — as you might expect — was no.',
            'The answer as — you might expect — was no.',
            'The answer — as you might — expect was no.',
            'The answer as you might expect — was no.',
          ],
          correctIndex: 0,
          explanation: 'Dash bao quanh cụm bổ sung thông tin: "as you might expect". Đặt dash ở hai đầu cụm từ bổ nghĩa.',
        },
        {
          question: 'Khi nào dùng dấu chấm phẩy thay vì dấu phẩy?',
          options: [
            'Khi nối hai dependent clauses',
            'Khi nối hai independent clauses không có conjunction',
            'Trước một danh sách',
            'Sau lời chào trong thư',
          ],
          correctIndex: 1,
          explanation: 'Semicolon dùng để nối hai independent clauses (câu độc lập) khi không dùng conjunction (and, but, so...).',
        },
      ],
    },
  ],
};
