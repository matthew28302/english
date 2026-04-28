import type { Stage } from './grammar-types';

export const stage3: Stage = {
  id: 'stage-3',
  color: 'rose',
  level: 'B1-B2',
  titleVi: 'Trung cấp',
  lessons: [
    // ===== LESSON 1: Câu bị động =====
    {
      id: 's3-l1',
      title: 'Passive Voice',
      titleVi: 'Câu bị động',
      subtopics: [
        {
          title: 'Passive Voice in Present Tenses',
          titleVi: 'Câu bị động các thì hiện tại',
          content: 'Câu bị động ở các thì hiện tại dùng khi muốn nhấn mạnh vào đối tượng nhận hành động thay vì người thực hiện. Cấu trúc chung: bổ trợ từ \'to be\' + phân từ hai (V3/ed) của động từ chính.',
          examples: [
            {
              english: 'The book is read by many students.',
              vietnamese: 'Cuốn sách được đọc bởi nhiều học sinh.',
            },
            {
              english: 'The letters are delivered every morning.',
              vietnamese: 'Các bức thư được giao mỗi sáng.',
            },
            {
              english: 'The report is being prepared by the team right now.',
              vietnamese: 'Báo cáo đang được chuẩn bị bởi nhóm ngay bây giờ.',
            },
            {
              english: 'The new bridge has been built since last year.',
              vietnamese: 'Cây cầu mới đã được xây từ năm ngoái.',
            },
          ],
          keyPoints: [
            'Hiện tại đơn: S + am/is/are + V3/ed',
            'Hiện tại tiếp diễn: S + am/is/are + being + V3/ed',
            'Hiện tại hoàn thành: S + have/has + been + V3/ed',
            'Chỉ dùng bị động khi muốn nhấn mạnh vào đối tượng nhận hành động',
          ],
        },
        {
          title: 'Passive Voice in Past Tenses',
          titleVi: 'Câu bị động các thì quá khứ',
          content: 'Tương tự thì hiện tại, câu bị động ở các thì quá khứ nhấn mạnh vào đối tượng nhận hành động trong quá khứ. Bổ trợ từ \'to be\' chia ở thì quá khứ (was/were).',
          examples: [
            {
              english: 'The painting was stolen last night.',
              vietnamese: 'Bức tranh đã bị đánh cắp đêm qua.',
            },
            {
              english: 'The windows were broken by the storm.',
              vietnamese: 'Các cửa sổ đã bị đập vỡ bởi cơn bão.',
            },
            {
              english: 'The car was being repaired when I arrived.',
              vietnamese: 'Chiếc xe đang được sửa khi tôi đến.',
            },
            {
              english: 'The project had been completed before the deadline.',
              vietnamese: 'Dự án đã được hoàn thành trước thời hạn.',
            },
          ],
          keyPoints: [
            'Quá khứ đơn: S + was/were + V3/ed',
            'Quá khứ tiếp diễn: S + was/were + being + V3/ed',
            'Quá khứ hoàn thành: S + had + been + V3/ed',
            'Lưu ý: "by + agent" có thể lược bỏ nếu không quan trọng',
          ],
        },
        {
          title: 'Passive Voice with Modal Verbs',
          titleVi: 'Câu bị động với động từ khuyết thiếu',
          content: 'Câu bị động với động từ khuyết thiếu: Động từ khuyết thiếu + be + V3/ed. Dùng khi muốn diễn tả nghĩa bị động kèm theo khả năng, sự bắt buộc, hoặc lời khuyên.',
          examples: [
            {
              english: 'The problem can be solved easily.',
              vietnamese: 'Vấn đề có thể được giải quyết dễ dàng.',
            },
            {
              english: 'The test must be finished in 60 minutes.',
              vietnamese: 'Bài kiểm tra phải được hoàn thành trong 60 phút.',
            },
            {
              english: 'This letter should be sent immediately.',
              vietnamese: 'Bức thư này nên được gửi ngay lập tức.',
            },
            {
              english: 'The result could have been announced earlier.',
              vietnamese: 'Kết quả lẽ ra có thể đã được công bố sớm hơn.',
            },
          ],
          keyPoints: [
            'Động từ khuyết thiếu + be + V3/ed (hiện tại)',
            'Động từ khuyết thiếu + have been + V3/ed (quá khứ)',
            'Các động từ khuyết thiếu phổ biến: can, could, must, should, may, might, will, would',
          ],
        },
        {
          title: 'Special Passive Constructions',
          titleVi: 'Câu bị động đặc biệt (double passive, verbs with two objects)',
          content: 'Một số cấu trúc bị động đặc biệt: câu bị động với động từ có hai tân ngữ (give, send, show...) và cấu trúc bị động kép (double passive) như \'is said to be\', \'is believed to have done\'.',
          examples: [
            {
              english: 'She was given a scholarship by the university.',
              vietnamese: 'Cô ấy đã được trường đại học trao một học bổng.',
            },
            {
              english: 'A scholarship was given to her by the university.',
              vietnamese: 'Một học bổng đã được trao cho cô ấy bởi trường đại học.',
            },
            {
              english: 'The house is said to be haunted.',
              vietnamese: 'Người ta nói ngôi nhà bị ma ám.',
            },
            {
              english: 'He is expected to arrive tomorrow.',
              vietnamese: 'Người ta dự kiến anh ấy sẽ đến vào ngày mai.',
            },
          ],
          keyPoints: [
            'Động từ có 2 tân ngữ (give, send, show, tell...): có 2 cách chuyển sang bị động',
            'Cách 1: Đổi tân ngữ chỉ người làm chủ ngữ',
            'Cách 2: Đổi tân ngữ chỉ vật làm chủ ngữ + keep "to + người"',
            'Double passive: S + is said/believed/reported + to V / to have V3',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chuyển sang câu bị động: "They are building a new hospital in the city."',
          options: [
            'A new hospital is being built in the city.',
            'A new hospital is built in the city.',
            'A new hospital was being built in the city.',
            'A new hospital has been built in the city.',
          ],
          correctIndex: 0,
          explanation: 'Câu hiện tại tiếp diễn → bị động: S + is/are + being + V3. "are building" → "is being built".',
        },
        {
          question: 'Chọn câu bị động đúng: "Someone has stolen my bicycle."',
          options: [
            'My bicycle has stolen.',
            'My bicycle has been stolen.',
            'My bicycle was stolen.',
            'My bicycle is stolen.',
          ],
          correctIndex: 1,
          explanation: 'Hiện tại hoàn thành bị động: S + has/have + been + V3. "has stolen" → "has been stolen".',
        },
        {
          question: 'Hoàn thành câu bị động: "The report _____ by the manager before the meeting." (quá khứ hoàn thành)',
          options: [
            'had been approved',
            'has been approved',
            'was approved',
            'is approved',
          ],
          correctIndex: 0,
          explanation: 'Quá khứ hoàn thành bị động: S + had + been + V3. Dấu hiệu "before" cho thấy hành động xảy ra trước hành động khác trong quá khứ.',
        },
        {
          question: 'Chuyển sang bị động với 2 tân ngữ: "They offered him a job."',
          options: [
            'He was offered a job.',
            'A job was offered him.',
            'He is offered a job.',
            'A job is offered to he.',
          ],
          correctIndex: 0,
          explanation: 'Với động từ có 2 tân ngữ, đổi tân ngữ chỉ người (him → he) làm chủ ngữ: "He was offered a job." hoặc "A job was offered to him."',
        },
      ],
    },

    // ===== LESSON 2: Câu tường thuật =====
    {
      id: 's3-l2',
      title: 'Reported Speech',
      titleVi: 'Câu tường thuật',
      subtopics: [
        {
          title: 'Tense Changes in Reported Speech',
          titleVi: 'Đổi thì (Tense changes)',
          content: 'Khi tường thuật lại câu nói của ai đó, thường cần lùi thì (tense backshift): Present Simple → Past Simple, Present Continuous → Past Continuous, Present Perfect → Past Perfect, will → would, can → could.',
          examples: [
            {
              english: '"I live in London." → He said he lived in London.',
              vietnamese: '"Tôi sống ở London." → Anh ấy nói anh ấy sống ở London.',
            },
            {
              english: '"I am studying French." → She said she was studying French.',
              vietnamese: '"Tôi đang học tiếng Pháp." → Cô ấy nói cô ấy đang học tiếng Pháp.',
            },
            {
              english: '"I have finished my homework." → He said he had finished his homework.',
              vietnamese: '"Tôi đã làm xong bài tập." → Anh ấy nói anh ấy đã làm xong bài tập.',
            },
            {
              english: '"I will call you tomorrow." → She said she would call me the next day.',
              vietnamese: '"Tôi sẽ gọi bạn ngày mai." → Cô ấy nói cô ấy sẽ gọi tôi ngày hôm sau.',
            },
          ],
          keyPoints: [
            'Present Simple → Past Simple',
            'Present Continuous → Past Continuous',
            'Present Perfect → Past Perfect',
            'Will → Would; Can → Could; May → Might',
            'Past Simple → Past Perfect (không bắt buộc)',
            'Lưu ý: thì quá khứ hoàn thành và quá khứ hoàn thành tiếp diễn không đổi',
          ],
        },
        {
          title: 'Pronoun and Adverb Changes',
          titleVi: 'Đổi đại từ và trạng từ',
          content: 'Ngoài việc lùi thì, cần đổi đại từ nhân xưng (I → he/she), trạng từ nơi chốn (here → there), và trạng từ thời gian (yesterday → the day before, tomorrow → the next day, now → then).',
          examples: [
            {
              english: '"I will help you." → He said he would help me.',
              vietnamese: '"Tôi sẽ giúp bạn." → Anh ấy nói anh ấy sẽ giúp tôi.',
            },
            {
              english: '"This is my book." → She said that was her book.',
              vietnamese: '"Đây là sách của tôi." → Cô ấy nói đó là sách của cô ấy.',
            },
            {
              english: '"I saw him here yesterday." → She said she had seen him there the day before.',
              vietnamese: '"Tôi đã thấy anh ấy ở đây hôm qua." → Cô ấy nói cô ấy đã thấy anh ấy ở đó ngày hôm trước.',
            },
          ],
          keyPoints: [
            'Đại từ nhân xưng: I → he/she; we → they; my → his/her',
            'Trạng từ chỉ nơi chốn: here → there; this → that',
            'Trạng từ chỉ thời gian: today → that day; yesterday → the day before; tomorrow → the next day; ago → before; now → then',
            'Lưu ý: nếu tường thuật cùng ngày/nơi thì không cần đổi',
          ],
        },
        {
          title: 'Reported Statements',
          titleVi: 'Câu tường thuật câu kể',
          content: 'Câu tường thuật câu kể dùng cấu trúc: S + said (that) + clause hoặc S + told + O + (that) + clause. Từ \'that\' có thể lược bỏ.',
          examples: [
            {
              english: '"I enjoy reading books." → He said (that) he enjoyed reading books.',
              vietnamese: '"Tôi thích đọc sách." → Anh ấy nói anh ấy thích đọc sách.',
            },
            {
              english: '"We went to the beach last weekend." → They said they had gone to the beach the previous weekend.',
              vietnamese: '"Chúng tôi đã đi biển cuối tuần trước." → Họ nói họ đã đi biển cuối tuần trước đó.',
            },
            {
              english: '"I have been working here for five years." → She said she had been working there for five years.',
              vietnamese: '"Tôi đã làm việc ở đây năm năm." → Cô ấy nói cô ấy đã làm việc ở đó năm năm.',
            },
          ],
          keyPoints: [
            'Công thức: S + said (that) + clause',
            'S + told + O + (that) + clause',
            '"That" có thể lược bỏ',
            'Nhớ lùi thì và đổi đại từ, trạng từ',
          ],
        },
        {
          title: 'Reported Questions',
          titleVi: 'Câu tường thuật câu hỏi',
          content: 'Câu tường thuật câu hỏi: Câu hỏi Wh- giữ nguyên từ hỏi, đổi trật tự từ thành câu kể. Câu hỏi Yes/No thêm if/whether, đổi trật tự từ.',
          examples: [
            {
              english: '"Where do you live?" → He asked me where I lived.',
              vietnamese: '"Bạn sống ở đâu?" → Anh ấy hỏi tôi sống ở đâu.',
            },
            {
              english: '"Are you coming to the party?" → She asked if I was coming to the party.',
              vietnamese: '"Bạn có đi dự tiệc không?" → Cô ấy hỏi tôi có đi dự tiệc không.',
            },
            {
              english: '"What time does the train leave?" → They asked what time the train left.',
              vietnamese: '"Tàu rời đi lúc mấy giờ?" → Họ hỏi tàu rời đi lúc mấy giờ.',
            },
            {
              english: '"Have you finished the report?" → The boss asked whether I had finished the report.',
              vietnamese: '"Bạn đã làm xong báo cáo chưa?" → Sếp hỏi tôi đã làm xong báo cáo chưa.',
            },
          ],
          keyPoints: [
            'Câu hỏi có từ để hỏi (Wh-): giữ nguyên từ để hỏi, đổi trật tự từ thành câu kể',
            'Câu hỏi Yes/No: thêm if/whether, đổi trật tự từ thành câu kể',
            'Dùng asked thay cho said',
            'Lưu ý: không dùng trợ động từ do/does/did trong câu tường thuật',
          ],
        },
        {
          title: 'Reported Commands and Requests',
          titleVi: 'Câu tường thuật câu mệnh lệnh/yêu cầu',
          content: 'Câu tường thuật câu mệnh lệnh/yêu cầu dùng cấu trúc: told/asked/ordered + O + to V (khẳng định) hoặc told/asked/ordered + O + not to V (phủ định).',
          examples: [
            {
              english: '"Close the door." → He told me to close the door.',
              vietnamese: '"Đóng cửa lại." → Anh ấy bảo tôi đóng cửa lại.',
            },
            {
              english: '"Don\'t touch the painting." → The guard told us not to touch the painting.',
              vietnamese: '"Đừng chạm vào bức tranh." → Vệ sĩ bảo chúng tôi đừng chạm vào bức tranh.',
            },
            {
              english: '"Please help me with this." → She asked me to help her with that.',
              vietnamese: '"Làm ơn giúp tôi việc này." → Cô ấy nhờ tôi giúp cô ấy việc đó.',
            },
          ],
          keyPoints: [
            'Mệnh lệnh khẳng định: told/ordered/asked + O + to V',
            'Mệnh lệnh phủ định: told/ordered/asked + O + not to V',
            'Yêu cầu lịch sự: asked + O + to V',
            'Khuyên: advised + O + to V / not to V',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chuyển sang câu tường thuật: "I am reading a novel," she said.',
          options: [
            'She said she was reading a novel.',
            'She said she is reading a novel.',
            'She said she has been reading a novel.',
            'She said she had read a novel.',
          ],
          correctIndex: 0,
          explanation: 'Hiện tại tiếp diễn → quá khứ tiếp diễn: "am reading" → "was reading".',
        },
        {
          question: 'Chuyển sang câu tường thuật: "Where are you going?" he asked.',
          options: [
            'He asked where I was going.',
            'He asked where am I going.',
            'He asked where was I going.',
            'He asked where I am going.',
          ],
          correctIndex: 0,
          explanation: 'Câu hỏi Wh-: giữ "where", đổi trật tự từ thành câu kể, lùi thì: "are you going" → "I was going".',
        },
        {
          question: 'Chuyển sang câu tường thuật: "Don\'t open the window," the teacher said.',
          options: [
            'The teacher told us not to open the window.',
            'The teacher told us don\'t open the window.',
            'The teacher told us to not open the window.',
            'The teacher said us not open the window.',
          ],
          correctIndex: 0,
          explanation: 'Mệnh lệnh phủ định: told + O + not to V. "not to" đứng liền nhau, không tách.',
        },
        {
          question: 'Trong câu tường thuật, "yesterday" đổi thành gì?',
          options: [
            'the day before',
            'the next day',
            'that day',
            'tomorrow',
          ],
          correctIndex: 0,
          explanation: 'yesterday → the day before (hoặc the previous day). tomorrow → the next day. today → that day.',
        },
      ],
    },

    // ===== LESSON 3: Mệnh đề quan hệ =====
    {
      id: 's3-l3',
      title: 'Relative Clauses',
      titleVi: 'Mệnh đề quan hệ',
      subtopics: [
        {
          title: 'Relative Pronouns',
          titleVi: 'Đại từ quan hệ (who, whom, which, that, whose)',
          content: 'Đại từ quan hệ thay thế danh từ đứng trước nó và nối mệnh đề quan hệ với mệnh đề chính: who (người, chủ ngữ), whom (người, tân ngữ), which (vật), that (người/vật), whose (sở hữu).',
          examples: [
            {
              english: 'The woman who lives next door is a doctor.',
              vietnamese: 'Người phụ nữ sống bên cạnh là bác sĩ.',
            },
            {
              english: 'The man whom I met yesterday is a famous actor.',
              vietnamese: 'Người đàn ông mà tôi gặp hôm qua là một diễn viên nổi tiếng.',
            },
            {
              english: 'The book which is on the table belongs to me.',
              vietnamese: 'Cuốn sách nằm trên bàn thuộc về tôi.',
            },
            {
              english: 'The student whose essay won the prize is very talented.',
              vietnamese: 'Học sinh mà bài luận của em ấy đoạt giải rất có tài.',
            },
          ],
          keyPoints: [
            'Who: thay thế người, làm chủ ngữ',
            'Whom: thay thế người, làm tân ngữ',
            'Which: thay thế vật/sự việc',
            'That: thay thế cả người và vật (dùng trong mệnh đề xác định)',
            'Whose: chỉ sự sở hữu (của người hoặc vật)',
          ],
        },
        {
          title: 'Defining Relative Clauses',
          titleVi: 'Mệnh đề quan hệ xác định (Defining)',
          content: 'Mệnh đề quan hệ xác định (defining) giới hạn nghĩa của danh từ đứng trước — không có nó thì câu không rõ nghĩa. Không dùng dấu phẩy. Có thể dùng \'that\'.',
          examples: [
            {
              english: 'The student who gets the highest score will receive a scholarship.',
              vietnamese: 'Học sinh đạt điểm cao nhất sẽ nhận học bổng.',
            },
            {
              english: 'The car that she bought last month is very expensive.',
              vietnamese: 'Chiếc xe mà cô ấy mua tháng trước rất đắt.',
            },
            {
              english: 'The restaurant where we had dinner was excellent.',
              vietnamese: 'Nhà hàng nơi chúng tôi ăn tối rất tuyệt.',
            },
          ],
          keyPoints: [
            'Xác định, giới hạn danh từ đứng trước — không có nó thì câu không rõ nghĩa',
            'Không dùng dấu phẩy ngăn cách',
            'Có thể dùng "that" thay cho who/whom/which',
            'Where: chỉ nơi chốn; When: chỉ thời gian; Why: chỉ lý do',
          ],
        },
        {
          title: 'Non-defining Relative Clauses',
          titleVi: 'Mệnh đề quan hệ không xác định (Non-defining)',
          content: 'Mệnh đề quan hệ không xác định (non-defining) cung cấp thông tin bổ sung — có thể lược bỏ mà câu vẫn rõ nghĩa. Phải dùng dấu phẩy. KHÔNG dùng \'that\'.',
          examples: [
            {
              english: 'My father, who is 60 years old, loves gardening.',
              vietnamese: 'Bố tôi, người 60 tuổi, thích làm vườn.',
            },
            {
              english: 'Paris, which is the capital of France, is a beautiful city.',
              vietnamese: 'Paris, thủ phủ của nước Pháp, là một thành phố đẹp.',
            },
            {
              english: 'Mr. Smith, whose son is in my class, is a teacher.',
              vietnamese: 'Ông Smith, con trai ông học cùng lớp tôi, là giáo viên.',
            },
          ],
          keyPoints: [
            'Cung cấp thông tin bổ sung — có thể lược bỏ mà câu vẫn rõ nghĩa',
            'Phải dùng dấu phẩy ngăn cách ( , ... , )',
            'KHÔNG dùng "that" trong mệnh đề không xác định',
            'Không thể lược bỏ đại từ quan hệ',
          ],
        },
        {
          title: 'Omission of Relative Pronouns',
          titleVi: 'Lược bỏ đại từ quan hệ (who/whom/which/that làm tân ngữ)',
          content: 'Có thể lược bỏ đại từ quan hệ khi nó làm tân ngữ trong mệnh đề xác định: The man (whom) I saw... Không lược bỏ khi làm chủ ngữ hoặc trong mệnh đề không xác định.',
          examples: [
            {
              english: 'The man (whom/that) I saw at the party is a singer.',
              vietnamese: 'Người đàn ông mà tôi thấy ở bữa tiệc là ca sĩ.',
            },
            {
              english: 'The book (which/that) she recommended was fascinating.',
              vietnamese: 'Cuốn sách mà cô ấy giới thiệu rất hấp dẫn.',
            },
            {
              english: 'The girl (who/that) you were talking to is my cousin.',
              vietnamese: 'Cô gái mà bạn đang nói chuyện là em họ tôi.',
            },
          ],
          keyPoints: [
            'Chỉ lược bỏ khi đại từ quan hệ làm TÂN NGỮ trong mệnh đề xác định',
            'KHÔNG lược bỏ khi đại từ quan hệ làm CHỦ NGỮ',
            'KHÔNG lược bỏ trong mệnh đề không xác định (có dấu phẩy)',
            'Whose không bao giờ được lược bỏ',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chọn đại từ quan hệ phù hợp: "The girl _____ bag was stolen is very upset."',
          options: ['who', 'whom', 'whose', 'which'],
          correctIndex: 2,
          explanation: '"whose" chỉ sự sở hữu: "cái túi của cô gái" → whose bag.',
        },
        {
          question: 'Tìm câu đúng với mệnh đề quan hệ không xác định:',
          options: [
            'My brother, that lives in London, is an engineer.',
            'My brother, who lives in London, is an engineer.',
            'My brother who lives in London, is an engineer.',
            'My brother who lives in London is an engineer.',
          ],
          correctIndex: 1,
          explanation: 'Mệnh đề không xác định: dùng dấu phẩy, KHÔNG dùng "that". Đáp án B đúng cấu trúc.',
        },
        {
          question: 'Trong câu nào có thể lược bỏ đại từ quan hệ?',
          options: [
            'The man who called you is my boss.',
            'The film which I watched last night was great.',
            'The woman who is standing there is my aunt.',
            'The car which is parked outside belongs to John.',
          ],
          correctIndex: 1,
          explanation: 'Chỉ lược bỏ khi đại từ quan hệ làm tân ngữ. "which" trong B là tân ngữ (I watched which → which làm tân ngữ). Các câu khác who/which làm chủ ngữ.',
        },
        {
          question: 'Chọn câu viết lại đúng: "I know a shop. It sells good coffee."',
          options: [
            'I know a shop who sells good coffee.',
            'I know a shop which sells good coffee.',
            'I know a shop whom sells good coffee.',
            'I know a shop whose sells good coffee.',
          ],
          correctIndex: 1,
          explanation: '"a shop" là vật → dùng "which" (hoặc "that"). "who/whom" chỉ dùng cho người.',
        },
      ],
    },

    // ===== LESSON 4: Rút gọn mệnh đề quan hệ =====
    {
      id: 's3-l4',
      title: 'Reduced Relative Clauses',
      titleVi: 'Rút gọn mệnh đề quan hệ',
      subtopics: [
        {
          title: 'Reduction with V-ing (Present Participle)',
          titleVi: 'Rút gọn bằng V-ing (present participle)',
          content: 'Khi mệnh đề quan hệ mang nghĩa chủ động, có thể rút gọn bằng V-ing (present participle): bỏ đại từ quan hệ + be, giữ V-ing. Nếu không có \'be\', đổi động từ thường thành V-ing.',
          examples: [
            {
              english: 'The man who is standing by the door is my uncle. → The man standing by the door is my uncle.',
              vietnamese: 'Người đàn ông đang đứng cạnh cửa là chú tôi.',
            },
            {
              english: 'The students who are studying in the library are very quiet. → The students studying in the library are very quiet.',
              vietnamese: 'Những học sinh đang học trong thư viện rất yên tĩnh.',
            },
            {
              english: 'The dog that is running across the field belongs to my neighbor. → The dog running across the field belongs to my neighbor.',
              vietnamese: 'Con chó đang chạy qua cánh đồng thuộc về hàng xóm tôi.',
            },
          ],
          keyPoints: [
            'Khi MĐQH mang nghĩa chủ động: bỏ đại từ quan hệ + be, giữ V-ing',
            'Nếu MĐQH không có "be" mà có động từ thường: đổi V thường thành V-ing',
            'Chỉ áp dụng khi MĐQH mang nghĩa chủ động (chủ ngữ thực hiện hành động)',
          ],
        },
        {
          title: 'Reduction with V-ed/Past Participle',
          titleVi: 'Rút gọn bằng V-ed/pIII (past participle)',
          content: 'Khi mệnh đề quan hệ mang nghĩa bị động, rút gọn bằng V3/ed (past participle): bỏ đại từ quan hệ + be, giữ V3/ed. Phân từ hai thể hiện nghĩa bị động.',
          examples: [
            {
              english: 'The vase which was broken yesterday cannot be repaired. → The vase broken yesterday cannot be repaired.',
              vietnamese: 'Lọ hoa bị vỡ hôm qua không thể sửa được.',
            },
            {
              english: 'The boy who was injured in the accident is now in hospital. → The boy injured in the accident is now in hospital.',
              vietnamese: 'Cậu bé bị thương trong tai nạn hiện đang ở bệnh viện.',
            },
            {
              english: 'The letter that was written in French was difficult to read. → The letter written in French was difficult to read.',
              vietnamese: 'Bức thư được viết bằng tiếng Pháp rất khó đọc.',
            },
          ],
          keyPoints: [
            'Khi MĐQH mang nghĩa bị động: bỏ đại từ quan hệ + be, giữ V3/ed',
            'V3/ed (past participle) thể hiện nghĩa bị động',
            'Dùng cho các thì bị động: was/were + V3, is/are + V3, has been + V3...',
          ],
        },
        {
          title: 'Reduction with To V (Infinitive)',
          titleVi: 'Rút gọn bằng to V (infinitive)',
          content: 'Dùng \'to V\' khi mệnh đề quan hệ đứng sau: the first, the last, the only, the second... hoặc khi mang nghĩa mục đích/bổn phận. Bị động: to be V3.',
          examples: [
            {
              english: 'He is the first man who reached the summit. → He is the first man to reach the summit.',
              vietnamese: 'Ông ấy là người đầu tiên chạm đỉnh núi.',
            },
            {
              english: 'I have a lot of work that I must do. → I have a lot of work to do.',
              vietnamese: 'Tôi có rất nhiều việc phải làm.',
            },
            {
              english: 'She was the last person who left the building. → She was the last person to leave the building.',
              vietnamese: 'Cô ấy là người cuối cùng rời tòa nhà.',
            },
          ],
          keyPoints: [
            'Dùng "to V" khi MĐQH đứng sau: the first, the last, the only, the second...',
            'Dùng "to V" khi MĐQH mang nghĩa mục đích hoặc bổn phận',
            'Bị động: to be V3 (The work to be done is important.)',
          ],
        },
      ],
      quiz: [
        {
          question: 'Rút gọn MĐQH: "The woman who is talking to the teacher is my mother."',
          options: [
            'The woman talking to the teacher is my mother.',
            'The woman talked to the teacher is my mother.',
            'The woman to talk to the teacher is my mother.',
            'The woman being talked to the teacher is my mother.',
          ],
          correctIndex: 0,
          explanation: 'MĐQH mang nghĩa chủ động (who is talking) → rút gọn bằng V-ing: "talking".',
        },
        {
          question: 'Rút gọn MĐQH: "The documents which were signed yesterday are ready."',
          options: [
            'The documents signing yesterday are ready.',
            'The documents signed yesterday are ready.',
            'The documents to sign yesterday are ready.',
            'The documents being signed yesterday are ready.',
          ],
          correctIndex: 1,
          explanation: 'MĐQH mang nghĩa bị động (which were signed) → rút gọn bằng V3/ed: "signed".',
        },
        {
          question: 'Rút gọn MĐQH: "She was the only student who passed the exam."',
          options: [
            'She was the only student passing the exam.',
            'She was the only student passed the exam.',
            'She was the only student to pass the exam.',
            'She was the only student being passed the exam.',
          ],
          correctIndex: 2,
          explanation: 'Sau "the only" → dùng "to V": "the only student to pass the exam".',
        },
        {
          question: 'Rút gọn đúng câu: "The car which was parked outside belongs to my dad."',
          options: [
            'The car parking outside belongs to my dad.',
            'The car parked outside belongs to my dad.',
            'The car to park outside belongs to my dad.',
            'The car being parking outside belongs to my dad.',
          ],
          correctIndex: 1,
          explanation: '"which was parked" → bị động → rút gọn bằng V3/ed: "parked".',
        },
      ],
    },

    // ===== LESSON 5: Câu điều kiện nâng cao =====
    {
      id: 's3-l5',
      title: 'Advanced Conditionals',
      titleVi: 'Câu điều kiện nâng cao',
      subtopics: [
        {
          title: 'Third Conditional',
          titleVi: 'Câu điều kiện loại 3 (Third Conditional)',
          content: 'Câu điều kiện loại 3 diễn tả điều kiện không thể xảy ra trong quá khứ. Mệnh đề If dùng quá khứ hoàn thành (had + V3), mệnh đề chính dùng would/could/might + have + V3. Thường dùng để tiếc nuối.',
          examples: [
            {
              english: 'If I had studied harder, I would have passed the exam.',
              vietnamese: 'Nếu tôi học chăm hơn, tôi đã thi đậu rồi.',
            },
            {
              english: 'If she had left earlier, she would have caught the train.',
              vietnamese: 'Nếu cô ấy đi sớm hơn, cô ấy đã bắt được tàu rồi.',
            },
            {
              english: 'If they had known about the storm, they would not have sailed.',
              vietnamese: 'Nếu họ biết về cơn bão, họ đã không ra khơi.',
            },
          ],
          keyPoints: [
            'Mệnh đề If: Had + V3/ed (quá khứ hoàn thành)',
            'Mệnh đề chính: would/could/might + have + V3/ed',
            'Diễn tả điều kiện không thể xảy ra trong quá khứ (thực tế đã không xảy ra)',
            'Dùng để tiếc nuối hoặc phỏng đoán về quá khứ',
          ],
        },
        {
          title: 'Mixed Conditionals',
          titleVi: 'Câu điều kiện hỗn hợp (Mixed Conditionals)',
          content: 'Câu điều kiện hỗn hợp kết hợp thì của hai mệnh đề khác loại: Loại 1: If + had V3 (quá khứ), would + V (hiện tại) — điều kiện quá khứ, kết quả hiện tại. Loại 2: If + V2/ed (hiện tại), would have V3 (quá khứ) — điều kiện hiện tại, kết quả quá khứ.',
          examples: [
            {
              english: 'If I had gone to medical school, I would be a doctor now.',
              vietnamese: 'Nếu tôi đã đi học y, giờ tôi đã là bác sĩ.',
            },
            {
              english: 'If she had taken the job, she would be living in Paris now.',
              vietnamese: 'Nếu cô ấy nhận công việc đó, giờ cô ấy đã sống ở Paris.',
            },
            {
              english: 'If he were more careful, he wouldn\'t have made that mistake.',
              vietnamese: 'Nếu anh ấy cẩn thận hơn, anh ấy đã không mắc lỗi đó.',
            },
            {
              english: 'If they hadn\'t missed the flight, they would be in Tokyo right now.',
              vietnamese: 'Nếu họ không lỡ chuyến bay, giờ họ đã ở Tokyo rồi.',
            },
          ],
          keyPoints: [
            'Loại hỗn hợp 1: If + Had + V3 (quá khứ), would + V (hiện tại) — điều kiện quá khứ, kết quả hiện tại',
            'Loại hỗn hợp 2: If + V2/ed (hiện tại), would have + V3 (quá khứ) — điều kiện hiện tại, kết quả quá khứ',
            'Loại 1: nguyên nhân ở quá khứ, hậu quả ở hiện tại',
            'Loại 2: nguyên nhân ở hiện tại (bản chất), hậu quả ở quá khứ',
          ],
        },
      ],
      quiz: [
        {
          question: 'Hoàn thành câu điều kiện loại 3: "If I _____ the invitation, I would have attended the wedding."',
          options: ['received', 'had received', 'have received', 'would receive'],
          correctIndex: 1,
          explanation: 'Câu điều kiện loại 3: If + had + V3. "had received" là đáp án đúng.',
        },
        {
          question: 'Chọn câu điều kiện hỗn hợp đúng: "Nếu tôi sinh ra ở Anh, giờ tôi đã nói tiếng Anh lưu loát."',
          options: [
            'If I had been born in England, I would speak English fluently.',
            'If I was born in England, I would have spoken English fluently.',
            'If I have been born in England, I will speak English fluently.',
            'If I am born in England, I would speak English fluently.',
          ],
          correctIndex: 0,
          explanation: 'Mixed conditional loại 1: If + had V3 (điều kiện quá khứ), would + V (kết quả hiện tại). "had been born" → "would speak".',
        },
        {
          question: '"If she were more confident, she would have performed better at the interview." Đây là loại câu điều kiện nào?',
          options: [
            'Câu điều kiện loại 2',
            'Câu điều kiện loại 3',
            'Câu điều kiện hỗn hợp (hiện tại → quá khứ)',
            'Câu điều kiện hỗn hợp (quá khứ → hiện tại)',
          ],
          correctIndex: 2,
          explanation: 'If + V2 (were = hiện tại) → would have V3 (quá khứ). Đây là mixed conditional loại 2: điều kiện ở hiện tại, kết quả ở quá khứ.',
        },
        {
          question: 'Chuyển sang câu điều kiện loại 3: "He didn\'t hurry, so he missed the train."',
          options: [
            'If he hurried, he wouldn\'t miss the train.',
            'If he had hurried, he wouldn\'t have missed the train.',
            'If he has hurried, he won\'t miss the train.',
            'If he had hurried, he wouldn\'t miss the train.',
          ],
          correctIndex: 1,
          explanation: 'Câu điều kiện loại 3: If + had V3, would have V3. "had hurried" → "wouldn\'t have missed".',
        },
      ],
    },

    // ===== LESSON 6: Đảo ngữ trong câu điều kiện =====
    {
      id: 's3-l6',
      title: 'Inversion in Conditionals',
      titleVi: 'Đảo ngữ trong câu điều kiện',
      subtopics: [
        {
          title: 'Inversion with If Type 1-2-3',
          titleVi: 'Đảo ngữ với If loại 1-2-3 (Should/Had/Were)',
          content: 'Trong văn trang trọng, có thể bỏ \'If\' và đảo trợ động từ lên trước chủ ngữ: Loại 1: Should + S + V; Loại 2: Were + S + to V; Loại 3: Had + S + V3.',
          examples: [
            {
              english: 'If you should need help, please call me. → Should you need help, please call me.',
              vietnamese: 'Nếu bạn cần giúp đỡ, xin hãy gọi cho tôi.',
            },
            {
              english: 'If I were you, I would accept the offer. → Were I you, I would accept the offer.',
              vietnamese: 'Nếu tôi là bạn, tôi sẽ nhận lời đề nghị.',
            },
            {
              english: 'If he had known the truth, he would have acted differently. → Had he known the truth, he would have acted differently.',
              vietnamese: 'Nếu anh ấy biết sự thật, anh ấy đã hành động khác.',
            },
            {
              english: 'If she were to arrive early, we could start on time. → Were she to arrive early, we could start on time.',
              vietnamese: 'Nếu cô ấy đến sớm, chúng tôi có thể bắt đầu đúng giờ.',
            },
          ],
          keyPoints: [
            'Loại 1: If + should → Should + S + V (kém chắc chắn)',
            'Loại 2: If + were → Were + S + to V / Were + S + ...',
            'Loại 3: If + had → Had + S + V3',
            'Sau khi bỏ "If", đảo trợ động từ lên trước chủ ngữ',
            'Dùng trong văn trang trọng, lịch sự',
          ],
        },
        {
          title: 'Inversion with Unless',
          titleVi: 'Đảo ngữ với Unless',
          content: 'Unless = If...not (trừ khi). Có thể diễn đạt lại bằng If + negative. Trong văn trang trọng có thể dùng: Should + S + not + V thay cho Unless.',
          examples: [
            {
              english: 'Unless you study hard, you will fail the exam. → Study hard, or you will fail the exam.',
              vietnamese: 'Trừ khi bạn học chăm, bạn sẽ trượt bài thi.',
            },
            {
              english: 'Unless she agrees, we cannot proceed. → Without her agreement, we cannot proceed.',
              vietnamese: 'Trừ khi cô ấy đồng ý, chúng tôi không thể tiến hành.',
            },
            {
              english: 'Unless he apologizes, I won\'t forgive him. → If he doesn\'t apologize, I won\'t forgive him.',
              vietnamese: 'Trừ khi anh ấy xin lỗi, tôi sẽ không tha thứ cho anh ấy.',
            },
          ],
          keyPoints: [
            'Unless = If...not (trừ khi)',
            'Unless thường không dùng trong câu điều kiện loại 1 mang tính xin phép',
            'Có thể paraphrase: Unless + affirmative = If + negative',
            'Văn trang trọng có thể đảo: Should + S + not + V (= Unless)',
          ],
        },
      ],
      quiz: [
        {
          question: 'Đảo ngữ câu điều kiện: "If I were rich, I would travel the world."',
          options: [
            'Were I rich, I would travel the world.',
            'Had I been rich, I would travel the world.',
            'Should I be rich, I would travel the world.',
            'Was I rich, I would travel the world.',
          ],
          correctIndex: 0,
          explanation: 'If loại 2 với "were" → đảo: Were + S + ... "Were I rich" là dạng đảo ngữ đúng.',
        },
        {
          question: 'Đảo ngữ câu điều kiện: "If she had arrived earlier, she would have seen the show."',
          options: [
            'Were she arrived earlier, she would have seen the show.',
            'Should she arrive earlier, she would have seen the show.',
            'Had she arrived earlier, she would have seen the show.',
            'Did she arrive earlier, she would have seen the show.',
          ],
          correctIndex: 2,
          explanation: 'If loại 3 với "had" → đảo: Had + S + V3. "Had she arrived" là dạng đảo ngữ đúng.',
        },
        {
          question: 'Đảo ngữ câu điều kiện loại 1: "If you should see Mary, tell her to call me."',
          options: [
            'Had you seen Mary, tell her to call me.',
            'Were you to see Mary, tell her to call me.',
            'Should you see Mary, tell her to call me.',
            'Did you see Mary, tell her to call me.',
          ],
          correctIndex: 2,
          explanation: 'If loại 1 với "should" → đảo: Should + S + V. "Should you see" là dạng đảo ngữ đúng.',
        },
        {
          question: '"_____ he known about the meeting, he would have attended."',
          options: ['If', 'Were', 'Should', 'Had'],
          correctIndex: 3,
          explanation: 'Đây là dạng đảo ngữ câu điều kiện loại 3: Had + S + V3. "Had he known" = "If he had known".',
        },
      ],
    },

    // ===== LESSON 7: Trạng từ nâng cao =====
    {
      id: 's3-l7',
      title: 'Advanced Adverbs',
      titleVi: 'Trạng từ nâng cao',
      subtopics: [
        {
          title: 'Types of Adverbs',
          titleVi: 'Phân loại trạng từ (manner, place, time, frequency, degree)',
          content: 'Trạng từ được phân loại theo chức năng: cách thức (manner — nhanh, chậm, đẹp...), nơi chốn (place — đây, đó, ngoài...), thời gian (time — hôm qua, ngay bây giờ...), tần suất (frequency — luôn, thường, không bao giờ...), mức độ (degree — rất, khá, cực kỳ...).',
          examples: [
            {
              english: 'She sings beautifully. (manner)',
              vietnamese: 'Cô ấy hát thật hay. (cách thức)',
            },
            {
              english: 'They are waiting outside. (place)',
              vietnamese: 'Họ đang đợi ở ngoài. (nơi chốn)',
            },
            {
              english: 'I will finish the report tomorrow. (time)',
              vietnamese: 'Tôi sẽ hoàn thành báo cáo vào ngày mai. (thời gian)',
            },
            {
              english: 'He always arrives on time. (frequency)',
              vietnamese: 'Anh ấy luôn đến đúng giờ. (tần suất)',
            },
            {
              english: 'She is extremely talented. (degree)',
              vietnamese: 'Cô ấy cực kỳ có tài. (mức độ)',
            },
          ],
          keyPoints: [
            'Manner (cách thức): nhanh, chậm, đẹp... → thường có đuôi -ly',
            'Place (nơi chốn): here, there, outside, upstairs...',
            'Time (thời gian): now, yesterday, soon, already...',
            'Frequency (tần suất): always, usually, often, sometimes, never...',
            'Degree (mức độ): very, quite, extremely, rather, almost...',
          ],
        },
        {
          title: 'Order of Adverbs',
          titleVi: 'Thứ tự trạng từ (manner - place - time)',
          content: 'Khi có nhiều trạng từ cùng xuất hiện trong câu, thứ tự chuẩn là: Cách thức → Nơi chốn → Thời gian. Ví dụ: She sang beautifully (cách thức) at the concert (nơi chốn) last night (thời gian).',
          examples: [
            {
              english: 'She sang beautifully at the concert last night.',
              vietnamese: 'Cô ấy hát rất hay tại buổi hòa nhạc tối qua.',
            },
            {
              english: 'He worked quietly in his office all day.',
              vietnamese: 'Anh ấy làm việc yên tĩnh trong văn phòng cả ngày.',
            },
            {
              english: 'They played happily in the garden yesterday.',
              vietnamese: 'Họ chơi vui vẻ trong vườn hôm qua.',
            },
          ],
          keyPoints: [
            'Thứ tự chuẩn: Manner → Place → Time (cách thức → nơi chốn → thời gian)',
            'Trạng từ tần suất đứng trước động từ thường, sau trợ động từ "to be"',
            'Trạng từ mức độ đứng trước tính từ/trạng từ mà nó bổ nghĩa',
            'Có thể đảo thời gian lên đầu câu để nhấn mạnh',
          ],
        },
        {
          title: 'Adverbs with Adjectives and Nouns',
          titleVi: 'Trạng từ với tính từ/danh từ',
          content: 'Trạng từ bổ nghĩa cho tính từ và danh từ: rất (very) + tính từ, khá (quite) + tính từ, hầu như (almost) + danh từ số nhiều. Vị trí: đứng trước từ loại mà nó bổ nghĩa.',
          examples: [
            {
              english: 'She is incredibly brave.',
              vietnamese: 'Cô ấy vô cùng dũng cảm.',
            },
            {
              english: 'He is a very successful businessman.',
              vietnamese: 'Anh ấy là một doanh nhân rất thành công.',
            },
            {
              english: 'The exam was surprisingly easy.',
              vietnamese: 'Bài thi một cách ngạc nhiên là dễ.',
            },
            {
              english: 'Almost everyone attended the meeting.',
              vietnamese: 'Hầu như mọi người đều tham dự cuộc họp.',
            },
          ],
          keyPoints: [
            'Trạng từ mức độ bổ nghĩa cho tính từ: very good, extremely important',
            'Trạng từ bổ nghĩa cho danh từ: almost everyone, quite a shock',
            'Lưu ý: hard/hardly, late/lately, high/highly là các cặp từ khác nghĩa',
            'Hardly = hầu như không; Lately = gần đây; Highly = rất, cao độ',
          ],
        },
      ],
      quiz: [
        {
          question: 'Sắp xếp đúng thứ tự trạng từ: "She danced (beautifully / in the hall / last night)."',
          options: [
            'She danced beautifully in the hall last night.',
            'She danced last night beautifully in the hall.',
            'She danced in the hall beautifully last night.',
            'She danced last night in the hall beautifully.',
          ],
          correctIndex: 0,
          explanation: 'Thứ tự: Manner → Place → Time. beautifully (manner) → in the hall (place) → last night (time).',
        },
        {
          question: 'Chọn trạng từ loại tần suất: ',
          options: ['quickly', 'outside', 'rarely', 'very'],
          correctIndex: 2,
          explanation: 'Rarely = hiếm khi, là trạng từ tần suất. Quickly = cách thức, outside = nơi chốn, very = mức độ.',
        },
        {
          question: 'Chọn câu đúng: ',
          options: [
            'She is a very intelligent student.',
            'She is a much intelligent student.',
            'She is an extremely intelligent student.',
            'Both A and C are correct.',
          ],
          correctIndex: 3,
          explanation: '"very" và "extremely" đều là trạng từ mức độ bổ nghĩa cho tính từ "intelligent". "much" không đứng trước tính từ thông thường.',
        },
        {
          question: 'Từ "hardly" có nghĩa là gì?',
          options: ['một cách chăm chỉ', 'hầu như không', 'gần đây', 'muộn'],
          correctIndex: 1,
          explanation: 'Hardly = hầu như không. Lưu ý: hard = chăm chỉ, hardly = hầu như không (khác nghĩa hoàn toàn).',
        },
      ],
    },

    // ===== LESSON 8: Cụm động từ =====
    {
      id: 's3-l8',
      title: 'Phrasal Verbs',
      titleVi: 'Cụm động từ',
      subtopics: [
        {
          title: 'Separable Phrasal Verbs',
          titleVi: 'Cụm động từ tách được (Separable)',
          content: 'Cụm động từ tách được (separable): tân ngữ có thể đứng giữa động từ và giới từ/trạng từ. Ví dụ: turn on the light = turn the light on. Nếu tân ngữ là đại từ thì PHẢI đứng giữa: turn it on (không nói: turn on it).',
          examples: [
            {
              english: 'Please turn on the light. / Please turn the light on.',
              vietnamese: 'Làm ơn bật đèn.',
            },
            {
              english: 'She picked up the children from school. / She picked the children up from school.',
              vietnamese: 'Cô ấy đón bọn trẻ từ trường học.',
            },
            {
              english: 'They put off the meeting until next week. / They put the meeting off until next week.',
              vietnamese: 'Họ hoãn cuộc họp đến tuần sau.',
            },
          ],
          keyPoints: [
            'Tân ngữ có thể đứng giữa động từ và tiểu từ, hoặc sau tiểu từ',
            'Tân ngữ là đại từ (it, them, him, her...) → BẮT BUỘC đứng giữa: turn it on (không nói: turn on it)',
            'Các cụm từ tách được phổ biến: turn on/off, pick up, put off, take off, give up, throw away, look up...',
          ],
        },
        {
          title: 'Inseparable Phrasal Verbs',
          titleVi: 'Cụm động từ không tách được (Inseparable)',
          content: 'Cụm động từ không tách được (inseparable): tân ngữ LUÔN đứng sau cụm động từ, không thể chèn vào giữa. Ví dụ: look after the children (không nói: look the children after).',
          examples: [
            {
              english: 'She looks after her younger brother. (NOT: looks her younger brother after)',
              vietnamese: 'Cô ấy chăm sóc em trai.',
            },
            {
              english: 'I ran into an old friend at the mall. (NOT: ran an old friend into)',
              vietnamese: 'Tôi tình cờ gặp một người bạn cũ ở trung tâm thương mại.',
            },
            {
              english: 'He came across some interesting information. (NOT: came some interesting information across)',
              vietnamese: 'Anh ấy tình cờ tìm thấy một số thông tin thú vị.',
            },
          ],
          keyPoints: [
            'Tân ngữ LUÔN đứng sau cụm động từ, không thể tách',
            'Dùng đại từ cũng đứng sau: look after him (không: look him after)',
            'Các cụm từ không tách được: look after, run into, come across, get over, look forward to, break down...',
          ],
        },
        {
          title: 'Common Phrasal Verbs',
          titleVi: 'Cụm động từ thông dụng',
          content: 'Các cụm động từ thông dụng trong tiếng Anh: bring up (nuôi dưỡng, nêu ra), give up (từ bỏ), look after (chăm sóc), put off (trì hoãn), take off (cất cánh, cởi ra), turn on (bật), turn off (tắt), carry out (thực hiện), come across (tình cờ gặp), get along (hòa thuận).',
          examples: [
            {
              english: 'She brought up three children on her own.',
              vietnamese: 'Cô ấy tự mình nuôi lớn ba đứa con.',
            },
            {
              english: 'He gave up smoking last year.',
              vietnamese: 'Anh ấy bỏ hút thuốc năm ngoái.',
            },
            {
              english: 'Could you look after my cat while I\'m away?',
              vietnamese: 'Bạn có thể chăm sóc mèo của tôi khi tôi vắng mặt không?',
            },
            {
              english: 'The plane took off on time despite the fog.',
              vietnamese: 'Máy bay cất cánh đúng giờ dù có sương mù.',
            },
            {
              english: 'We need to work out a solution before the deadline.',
              vietnamese: 'Chúng tôi cần tìm ra giải pháp trước thời hạn.',
            },
          ],
          keyPoints: [
            'Bring up = nuôi dưỡng, nêu ra (vấn đề)',
            'Give up = từ bỏ',
            'Look after = chăm sóc',
            'Put off = trì hoãn',
            'Take off = cất cánh, tháo bỏ',
            'Turn on/off = bật/tắt',
            'Work out = tìm ra giải pháp, tập thể dục',
            'Look forward to = mong đợi (lưu ý: theo sau bằng V-ing)',
          ],
        },
      ],
      quiz: [
        {
          question: 'Chọn câu đúng với cụm động từ tách được "turn on":',
          options: [
            'Turn on it, please.',
            'Turn it on, please.',
            'Turn on it please.',
            'Please it turn on.',
          ],
          correctIndex: 1,
          explanation: 'Tân ngữ là đại từ "it" → BẮT BUỘC đứng giữa động từ và tiểu từ: "turn it on".',
        },
        {
          question: '"Look after" là cụm động từ:',
          options: [
            'Tách được (separable)',
            'Không tách được (inseparable)',
            'Cả hai đều được',
            'Không có tân ngữ',
          ],
          correctIndex: 1,
          explanation: 'Look after = chăm sóc, là cụm động từ không tách được. Tân ngữ luôn đứng sau: "look after the children" (không nói: "look the children after").',
        },
        {
          question: 'Hoàn thành: "She _____ smoking and feels much healthier now."',
          options: ['gave up', 'gave in', 'gave away', 'gave out'],
          correctIndex: 0,
          explanation: 'Give up = từ bỏ. "gave up smoking" = bỏ hút thuốc. Give in = nhượng bộ; give away = phân phát; give out = phát ra.',
        },
        {
          question: '"We are looking forward _____ from you."',
          options: ['to hear', 'to hearing', 'hear', 'hearing'],
          correctIndex: 1,
          explanation: 'Look forward to + V-ing (mong đợi). "to" ở đây là giới từ, không phải不定式 nên theo sau là V-ing.',
        },
      ],
    },
  ],
};
