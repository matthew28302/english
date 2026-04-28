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
            'Thì hiện tại hoàn thành (Present Perfect) nối quá khứ với hiện tại. Mô tả hành động đã xảy ra vào thời điểm không xác định trong quá khứ, hoặc hành động bắt đầu trong quá khứ và tiếp tục đến hiện tại.',
          examples: [
            { english: 'I have visited Japan twice.', vietnamese: 'Tôi đã đến Nhật Bản hai lần.' },
            { english: 'She has lived here since 2015.', vietnamese: 'Cô ấy đã sống ở đây từ năm 2015.' },
            { english: 'They have just finished dinner.', vietnamese: 'Họ vừa ăn tối xong.' },
          ],
          keyPoints: [
            'Công thức: S + have/has + V3 (phân từ hai / past participle)',
            'Quá khứ không xác định: I have seen that movie. (khi nào? — không quan trọng)',
            'Dùng với since/for: has lived here since 2015 / for 9 years',
            'Từ nhận diện: already, yet, just, ever, never, since, for, recently',
          ],
        },
        {
          title: 'Quá khứ tiếp diễn (Past Continuous)',
          content:
            'Thì quá khứ tiếp diễn (Past Continuous) mô tả hành động đang xảy ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động đang xảy ra thì bị một hành động khác cắt ngang.',
          examples: [
            { english: 'I was reading when the phone rang.', vietnamese: 'Tôi đang đọc sách thì điện thoại reo.' },
            { english: 'They were playing football at 4 p.m. yesterday.', vietnamese: 'Họ đang chơi bóng đá lúc 4 giờ chiều hôm qua.' },
            { english: 'While she was cooking, he was cleaning the house.', vietnamese: 'Trong khi cô ấy nấu ăn, anh ấy dọn dẹp nhà cửa.' },
          ],
          keyPoints: [
            'Công thức: S + was/were + V-ing',
            'Hành động đang xảy ra tại thời điểm trong quá khứ: At 8 p.m., I was studying.',
            'Hành động bị cắt ngang: I was sleeping when the alarm went off.',
            'Hành động song song: While she was reading, he was watching TV.',
          ],
        },
        {
          title: 'Quá khứ hoàn thành (Past Perfect)',
          content:
            'Thì quá khứ hoàn thành (Past Perfect) diễn tả hành động đã hoàn thành trước một hành động hoặc thời điểm khác trong quá khứ. Nó thể hiện "quá khứ của quá khứ".',
          examples: [
            { english: 'She had left before I arrived.', vietnamese: 'Cô ấy đã đi trước khi tôi đến.' },
            { english: 'They had already eaten when we got there.', vietnamese: 'Họ đã ăn xong khi chúng tôi đến nơi.' },
            { english: 'I realized I had forgotten my wallet.', vietnamese: 'Tôi nhận ra mình đã quên ví.' },
          ],
          keyPoints: [
            'Công thức: S + had + V3 (phân từ hai / past participle)',
            'Dùng khi so sánh hai sự việc quá khứ: sự việc xảy ra trước dùng Past Perfect',
            'Từ nhận diện: already, just, before, after, by the time',
            'Thường đi kèm với Past Simple: had finished before she called',
          ],
        },
        {
          title: 'Tương lai gần (Be going to / Present Continuous for future)',
          content:
            '"Be going to" diễn tả kế hoạch, ý định, hoặc dự đoán dựa trên bằng chứng hiện tại. Thì hiện tại tiếp diễn (Present Continuous) có thể diễn tả kế hoạch đã chắc chắn trong tương lai.',
          examples: [
            { english: 'I am going to study medicine next year.', vietnamese: 'Tôi sẽ học y vào năm sau.' },
            { english: 'Look at those clouds! It is going to rain.', vietnamese: 'Nhìn những đám mây kia! Trời sắp mưa rồi.' },
            { english: 'We are flying to Da Nang tomorrow.', vietnamese: 'Chúng tôi sẽ bay đi Đà Nẵng ngày mai.' },
          ],
          keyPoints: [
            'be going to + V: kế hoạch / ý định → I\'m going to learn Japanese.',
            'be going to + V: dự đoán có bằng chứng → It\'s going to rain.',
            'Present Continuous: kế hoạch đã chắc chắn → I\'m meeting her at 3.',
            'will vs. going to: will = quyết định tại chỗ; going to = đã lên kế hoạch',
          ],
        },
        {
          title: 'Hiện tại hoàn thành tiếp diễn (Present Perfect Continuous)',
          content:
            'Thì hiện tại hoàn thành tiếp diễn (Present Perfect Continuous) nhấn mạnh thời gian kéo dài của hành động bắt đầu trong quá khứ và vẫn tiếp tục, hoặc vừa dừng lại với kết quả có thể thấy được.',
          examples: [
            { english: 'I have been waiting for two hours.', vietnamese: 'Tôi đã đợi hai tiếng rồi.' },
            { english: 'She has been working here since 2019.', vietnamese: 'Cô ấy đã làm việc ở đây từ năm 2019.' },
            { english: 'He is tired because he has been running.', vietnamese: 'Anh ấy mệt vì đã chạy bộ.' },
          ],
          keyPoints: [
            'Công thức: S + have/has + been + V-ing',
            'Nhấn mạnh thời gian kéo dài: have been studying for 3 hours',
            'Vừa kết thúc với kết quả rõ rệt: I\'m sweaty — I\'ve been exercising',
            'Dùng với for/since: have been living here for 5 years / since 2019',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct tense: "I ___ three countries this year."',
          options: ['visited', 'have visited', 'was visiting', 'had visited'],
          correctIndex: 1,
          explanation: 'Thì hiện tại hoàn thành (Present Perfect) được dùng cho trải nghiệm trong một khoảng thời gian chưa kết thúc ("this year" — năm nay chưa hết).',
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
          explanation: 'Thì quá khứ tiếp diễn (Past Continuous): was/were + V-ing. "I was watching" mô tả hành động đang xảy ra thì bị cắt ngang.',
        },
        {
          question: '"By the time we arrived, the movie ___ ." Choose the correct form.',
          options: ['started', 'has started', 'had started', 'was starting'],
          correctIndex: 2,
          explanation: 'Thì quá khứ hoàn thành (Past Perfect) — "had started" cho thấy phim đã bắt đầu trước khi chúng tôi đến — "quá khứ của quá khứ".',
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
          explanation: '"It is going to crash" là dự đoán dựa trên bằng chứng nhìn thấy (chiếc xe đang lao vào nguy hiểm). Các câu còn lại là kế hoạch / ý định.',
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
            'Chủ ngữ số ít đi với động từ số ít, chủ ngữ số nhiều đi với động từ số nhiều. Đây là quy tắc cơ bản nhất về sự hòa hợp chủ ngữ và động từ (Subject-Verb Agreement).',
          examples: [
            { english: 'The cat sleeps on the sofa.', vietnamese: 'Con mèo ngủ trên ghế sofa.' },
            { english: 'The cats sleep on the sofa.', vietnamese: 'Những con mèo ngủ trên ghế sofa.' },
            { english: 'My brother works in a bank.', vietnamese: 'Anh trai tôi làm việc ở ngân hàng.' },
          ],
          keyPoints: [
            'Chủ ngữ số ít → động từ số ít: He works. / She is. / It has.',
            'Chủ ngữ số nhiều → động từ số nhiều: They work. / We are. / They have.',
            'Đừng bị nhầm bởi cụm từ giữa chủ ngữ và động từ: The box of chocolates IS on the table.',
            'I → dùng dạng động từ số nhiều (I work, I am); you → dùng dạng động từ số nhiều',
          ],
        },
        {
          title: 'Chủ ngữ kết hợp với and (Subjects joined by "and")',
          content:
            'Khi hai hoặc nhiều chủ ngữ nối với nhau bằng "and", thường dùng động từ số nhiều. Tuy nhiên, nếu các chủ ngữ chỉ cùng một người hoặc vật, dùng động từ số ít.',
          examples: [
            { english: 'Tom and Mary are classmates.', vietnamese: 'Tom và Mary là bạn cùng lớp.' },
            { english: 'Bread and butter is my usual breakfast.', vietnamese: 'Bánh mì bơ là bữa sáng thường ngày của tôi.' },
            { english: 'The writer and teacher is speaking now.', vietnamese: 'Nhà văn kiêm giáo viên đang phát biểu.' },
          ],
          keyPoints: [
            'Hai chủ ngữ khác nhau → số nhiều: Tom and Mary are here.',
            'Cùng một người/vật → số ít: The writer and teacher is... (một người có hai vai trò)',
            'Cụm cố định (bread and butter, fish and chips) → số ít',
            'Each/every + số ít + and + số ít → động từ số ít',
          ],
        },
        {
          title: 'Each / Every + singular',
          content:
            'Khi "each" hoặc "every" đứng trước chủ ngữ số ít, động từ luôn ở dạng số ít — ngay cả khi hai hay nhiều danh từ được nối bằng "and".',
          examples: [
            { english: 'Every student has a textbook.', vietnamese: 'Mỗi học sinh đều có sách giáo khoa.' },
            { english: 'Each boy and each girl is required to attend.', vietnamese: 'Mỗi nam sinh và nữ sinh đều phải tham dự.' },
            { english: 'Every morning and every evening is beautiful here.', vietnamese: 'Mỗi buổi sáng và buổi tối ở đây đều đẹp.' },
          ],
          keyPoints: [
            'Every + danh từ số ít → động từ số ít: Every child needs love.',
            'Each + danh từ số ít → động từ số ít: Each room has a window.',
            'Each/every + N1 + and + N2 → động từ số ít: Each boy and girl is...',
            '"Each of" + danh từ số nhiều → động từ số ít: Each of the students is ready.',
          ],
        },
        {
          title: 'Số lượng + of + noun (Quantities + of + noun)',
          content:
            'Động từ hòa hợp với danh từ đứng sau "of", không hòa hợp với từ chỉ số lượng. Với phân số và phần trăm, động từ phụ thuộc vào danh từ đó là đếm được hay không đếm được.',
          examples: [
            { english: 'Most of the water is polluted.', vietnamese: 'Phần lớn nước bị ô nhiễm.' },
            { english: 'Most of the students are present.', vietnamese: 'Phần lớn học sinh có mặt.' },
            { english: 'Two-thirds of the land is unused.', vietnamese: 'Hai phần ba diện tích đất chưa sử dụng.' },
          ],
          keyPoints: [
            'Từ chỉ số lượng + of + danh từ không đếm được → động từ số ít: Most of the water is...',
            'Từ chỉ số lượng + of + danh từ số nhiều đếm được → động từ số nhiều: Most of the students are...',
            'Phân số / phần trăm theo cùng quy tắc: 50% of the money is / 50% of the people are',
            'A number of + số nhiều → số nhiều (nghĩa là nhiều); The number of + số nhiều → số ít',
          ],
        },
        {
          title: 'Danh từ tập hợp (Collective Nouns)',
          content:
            'Danh từ tập hợp (family, team, group, audience, class) có thể đi với động từ số ít hoặc số nhiều tùy thuộc vào việc nhóm hoạt động như một đơn vị hay từng cá nhân riêng biệt.',
          examples: [
            { english: 'My family is large.', vietnamese: 'Gia đình tôi đông đúc.' },
            { english: 'My family are arguing about the trip.', vietnamese: 'Gia đình tôi đang tranh cãi về chuyến đi.' },
            { english: 'The team has won the championship.', vietnamese: 'Đội đã giành chức vô địch.' },
          ],
          keyPoints: [
            'Hoạt động như một đơn vị → số ít: The team is winning. (hoạt động cùng nhau)',
            'Hoạt động riêng lẻ → số nhiều: The team are arguing. (ý kiến riêng biệt)',
            'Tiếng Anh-Mỹ thiên về dùng số ít; tiếng Anh-Anh cho phép cả hai',
            'Police / people luôn đi với động từ số nhiều: The police are coming.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct verb: "The list of items ___ on the desk."',
          options: ['are', 'is', 'were', 'have been'],
          correctIndex: 1,
          explanation: 'Chủ ngữ là "list" (số ít), không phải "items". Cụm "of items" chỉ là bổ nghĩa. Vì vậy động từ là "is".',
        },
        {
          question: '"Every man, woman, and child ___ given a gift." Choose the correct verb.',
          options: ['were', 'are', 'was', 'have been'],
          correctIndex: 2,
          explanation: '"Every" đứng trước danh từ số ít nối bằng "and" đi với động từ số ít: was given.',
        },
        {
          question: '"A number of students ___ absent today." Choose the correct verb.',
          options: ['is', 'was', 'are', 'has been'],
          correctIndex: 2,
          explanation: '"A number of" nghĩa là "nhiều" và đi với động từ số nhiều: are absent. (So sánh: "The number of students is 30.")',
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
          explanation: '"Police" luôn được coi là danh từ số nhiều và đi với động từ số nhiều: The police are coming.',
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
            '"Can" diễn tả khả năng ở hiện tại, sự cho phép không trang trọng, hoặc khả năng có thể xảy ra. "Could" diễn tả khả năng ở quá khứ, lời yêu cầu lịch sự, hoặc khả năng trong tương lai.',
          examples: [
            { english: 'She can speak three languages.', vietnamese: 'Cô ấy có thể nói ba ngôn ngữ.' },
            { english: 'Could you help me, please?', vietnamese: 'Bạn có thể giúp tôi được không?' },
            { english: 'I could swim when I was five.', vietnamese: 'Tôi có thể bơi khi tôi năm tuổi.' },
          ],
          keyPoints: [
            'can = khả năng hiện tại: I can drive.',
            'could = khả năng quá khứ: I could run fast when I was young.',
            'could = yêu cầu lịch sự: Could you open the window?',
            'can\'t = không thể hoặc cấm: It can\'t be true. / You can\'t park here.',
          ],
        },
        {
          title: 'may / might',
          content:
            '"May" và "might" diễn tả khả năng và sự cho phép. "May" chắc chắn hơn một chút và dùng để xin phép trang trọng. "Might" cho thấy xác suất thấp hơn.',
          examples: [
            { english: 'It may rain later this afternoon.', vietnamese: 'Chiều nay trời có thể mưa.' },
            { english: 'May I use your phone?', vietnamese: 'Tôi có thể dùng điện thoại của bạn không?' },
            { english: 'She might come to the party.', vietnamese: 'Cô ấy có thể sẽ đến bữa tiệc.' },
          ],
          keyPoints: [
            'may = khả năng (~50%): It may snow tomorrow.',
            'might = khả năng thấp hơn (~30%): She might come.',
            'may = xin phép trang trọng: May I leave early?',
            'may/might + have + V3 = khả năng trong quá khứ: She may have missed the bus.',
          ],
        },
        {
          title: 'must',
          content:
            '"Must" diễn tả nghĩa vụ mạnh (luật lệ, quy định) hoặc sự suy luận chắc chắn (deduction). Để diễn tả sự cấm đoán, dùng "must not" (mustn\'t).',
          examples: [
            { english: 'You must wear a seatbelt in the car.', vietnamese: 'Bạn phải thắt dây an toàn trong xe.' },
            { english: 'She must be very tired after the long trip.', vietnamese: 'Cô ấy chắc hẳn rất mệt sau chuyến đi dài.' },
            { english: 'You mustn\'t smoke in the hospital.', vietnamese: 'Bạn không được hút thuốc trong bệnh viện.' },
          ],
          keyPoints: [
            'must = nghĩa vụ (quyết định của người nói): I must study harder.',
            'must = suy luận chắc chắn: She must be at home — the lights are on.',
            'mustn\'t = cấm: You mustn\'t touch that.',
            'Don\'t have to ≠ mustn\'t: don\'t have to = không cần thiết; mustn\'t = bị cấm',
          ],
        },
        {
          title: 'should',
          content:
            '"Should" dùng để đưa lời khuyên, gợi ý, hoặc diễn tả kỳ vọng. Nó nhẹ hơn "must".',
          examples: [
            { english: 'You should see a doctor.', vietnamese: 'Bạn nên đi khám bác sĩ.' },
            { english: 'She should be here by now.', vietnamese: 'Cô ấy lẽ ra đã phải ở đây rồi.' },
            { english: 'Students should review their lessons regularly.', vietnamese: 'Học sinh nên ôn tập bài thường xuyên.' },
          ],
          keyPoints: [
            'should = lời khuyên / gợi ý: You should exercise more.',
            'should = kỳ vọng: The bus should arrive soon.',
            'shouldn\'t = khuyên không nên: You shouldn\'t eat too much sugar.',
            'should + have + V3 = hối tiếc / phê phán về quá khứ: You should have told me earlier.',
          ],
        },
        {
          title: 'will / would',
          content:
            '"Will" diễn tả sự chắc chắn trong tương lai, sự sẵn sàng, hoặc quyết định được đưa ra ngay lúc đó. "Would" dùng cho yêu cầu lịch sự, lời mời, và tình huống giả định.',
          examples: [
            { english: 'I will call you later.', vietnamese: 'Tôi sẽ gọi cho bạn sau.' },
            { english: 'Would you like some tea?', vietnamese: 'Bạn có muốn uống trà không?' },
            { english: 'She would help if she had time.', vietnamese: 'Cô ấy sẽ giúp nếu cô ấy có thời gian.' },
          ],
          keyPoints: [
            'will = chắc chắn trong tương lai: The sun will rise at 6 a.m.',
            'will = sự sẵn sàng: I\'ll help you with that.',
            'would = yêu cầu lịch sự: Would you mind closing the door?',
            'would = tình huống giả định: I would travel if I had money.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct modal: "___ you pass the salt, please?"',
          options: ['Can', 'Will', 'Could', 'Must'],
          correctIndex: 2,
          explanation: '"Could you..." là cách yêu cầu lịch sự. Lịch sự hơn "Can you...".',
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
          explanation: '"She must be the new teacher" là suy luận dựa trên bằng chứng (thấy cô ấy ở phòng giáo viên), không phải nghĩa vụ.',
        },
        {
          question: '"You ___ eat in the library — it\'s not allowed." Choose the correct modal.',
          options: ['don\'t have to', 'mustn\'t', 'shouldn\'t', 'might not'],
          correctIndex: 1,
          explanation: '"Mustn\'t" diễn tả sự cấm đoán — không được phép. "Don\'t have to" có nghĩa là không cần thiết (nhưng được phép).',
        },
        {
          question: '"You ___ have told me earlier! Now it\'s too late." Which modal expresses regret/criticism about the past?',
          options: ['must', 'should', 'can', 'would'],
          correctIndex: 1,
          explanation: '"Should have + V3" diễn tả sự hối tiếc hoặc phê phán về hành động trong quá khứ: Bạn lẽ ra nên nói cho tôi biết sớm hơn.',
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
            'Cấu trúc "as + tính từ/trạng từ + as" dùng để nói hai thứ ngang bằng nhau. Dạng phủ định là "not as...as" hoặc "not so...as".',
          examples: [
            { english: 'She is as tall as her brother.', vietnamese: 'Cô ấy cao bằng anh trai.' },
            { english: 'This book is not as interesting as that one.', vietnamese: 'Quyển sách này không hay bằng quyển kia.' },
            { english: 'He runs as fast as a professional athlete.', vietnamese: 'Anh ấy chạy nhanh như vận động viên chuyên nghiệp.' },
          ],
          keyPoints: [
            'as + tính từ/trạng từ + as: She is as smart as him.',
            'not as/so + tính từ/trạng từ + as: This is not as hard as I thought.',
            'Dùng dạng gốc (không dùng so sánh hơn): as tall as ✓, as taller as ✗',
            'Với danh từ: as many + danh từ số nhiều + as / as much + danh từ không đếm được + as',
          ],
        },
        {
          title: 'So sánh hơn (Comparative)',
          content:
            'So sánh hơn (Comparative) dùng để so sánh hai thứ. Với tính từ ngắn, thêm -er + than. Với tính từ dài, dùng more + tính từ + than.',
          examples: [
            { english: 'She is taller than her sister.', vietnamese: 'Cô ấy cao hơn chị gái.' },
            { english: 'This problem is more difficult than the last one.', vietnamese: 'Vấn đề này khó hơn vấn đề trước.' },
            { english: 'He works harder than anyone else in the team.', vietnamese: 'Anh ấy làm việc chăm chỉ hơn bất kỳ ai trong nhóm.' },
          ],
          keyPoints: [
            'Tính từ ngắn (1 âm tiết): tính từ + -er + than → taller, faster, older',
            'Tính từ dài (2+ âm tiết): more + tính từ + than → more beautiful, more expensive',
            'Bất quy tắc: good → better, bad → worse, far → farther/further',
            'Tính từ tận cùng -y: đổi y thành i + -er → happier, easier',
          ],
        },
        {
          title: 'So sánh nhất (Superlative)',
          content:
            'So sánh nhất (Superlative) dùng để so sánh ba thứ trở lên. Với tính từ ngắn, dùng the + tính từ + -est. Với tính từ dài, dùng the most + tính từ.',
          examples: [
            { english: 'Mount Everest is the highest mountain in the world.', vietnamese: 'Núi Everest là ngọn núi cao nhất thế giới.' },
            { english: 'She is the most intelligent student in the class.', vietnamese: 'Cô ấy là học sinh thông minh nhất lớp.' },
            { english: 'This is the best restaurant in town.', vietnamese: 'Đây là nhà hàng tốt nhất trong thành phố.' },
          ],
          keyPoints: [
            'Tính từ ngắn: the + tính từ + -est → the tallest, the smallest',
            'Tính từ dài: the most + tính từ → the most important',
            'Bất quy tắc: the best, the worst, the farthest/furthest',
            'Luôn dùng "the" trước dạng so sánh nhất',
          ],
        },
        {
          title: 'So sánh kép (Double Comparative)',
          content:
            'Cấu trúc so sánh kép "the + so sánh hơn..., the + so sánh hơn..." cho thấy hai sự thay đổi xảy ra cùng lúc — khi một thứ tăng, thứ kia cũng thay đổi theo.',
          examples: [
            { english: 'The harder you study, the better results you get.', vietnamese: 'Bạn càng học chăm chỉ, kết quả càng tốt.' },
            { english: 'The more you practice, the more confident you become.', vietnamese: 'Bạn càng luyện tập nhiều, bạn càng trở nên tự tin.' },
            { english: 'The earlier you start, the sooner you finish.', vietnamese: 'Bạn càng bắt đầu sớm, bạn càng hoàn thành nhanh.' },
          ],
          keyPoints: [
            'Cấu trúc: The + so sánh hơn + S + V, the + so sánh hơn + S + V',
            'Cả hai vế đều dùng dạng so sánh hơn (không dùng so sánh nhất)',
            'Tính từ ngắn: the + adj-er; Tính từ dài: the + more + adj',
            'Cũng dùng được với trạng từ: The faster you drive, the more dangerous it is',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct form: "This bag is ___ that one."',
          options: ['as heavy as', 'as heavier as', 'so heavy than', 'more heavy as'],
          correctIndex: 0,
          explanation: 'So sánh bằng dùng dạng gốc của tính từ: as + heavy + as.',
        },
        {
          question: 'What is the comparative form of "good"?',
          options: ['gooder', 'more good', 'better', 'best'],
          correctIndex: 2,
          explanation: '"Good" là tính từ bất quy tắc: good → better (so sánh hơn) → the best (so sánh nhất).',
        },
        {
          question: '"She is ___ student in the whole school." Choose the correct form.',
          options: ['the most smartest', 'the smartest', 'smartest', 'more smarter'],
          correctIndex: 1,
          explanation: 'Tính từ ngắn "smart" → so sánh nhất: the smartest. Không được ghép đôi: "most smartest" là sai.',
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
          explanation: 'Cấu trúc so sánh kép: The more you read, the more you know. Cả hai vế đều dùng "the + so sánh hơn".',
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
            'Liên từ đẳng lập (Coordinating Conjunctions) nối các từ, cụm từ hoặc mệnh đề cùng cấp. Nhớ FANBOYS: For, And, Nor, But, Or, Yet, So.',
          examples: [
            { english: 'I like tea and coffee.', vietnamese: 'Tôi thích trà và cà phê.' },
            { english: 'She was tired but happy.', vietnamese: 'Cô ấy mệt nhưng vui vẻ.' },
            { english: 'Study hard, or you will fail the exam.', vietnamese: 'Học chăm chỉ, nếu không bạn sẽ trượt kỳ thi.' },
          ],
          keyPoints: [
            'For = vì: He was late, for his car broke down.',
            'And = thêm vào: She speaks English and French.',
            'Nor = thêm vào (phủ định): She neither called nor wrote.',
            'But = tương phản: I\'m tired but happy.',
            'Or = lựa chọn: Tea or coffee?',
            'Yet = tương phản (giống but): She is strict yet fair.',
            'So = kết quả: It rained, so we stayed home.',
          ],
        },
        {
          title: 'Liên từ chính phụ (Subordinating Conjunctions)',
          content:
            'Liên từ chính phụ (Subordinating Conjunctions) nối mệnh đề phụ thuộc với mệnh đề độc lập. Chúng thể hiện các quan hệ như nguyên nhân, tương phản, thời gian, điều kiện và mục đích.',
          examples: [
            { english: 'Because it was raining, we stayed indoors.', vietnamese: 'Vì trời mưa, chúng tôi ở trong nhà.' },
            { english: 'Although she was tired, she kept working.', vietnamese: 'Mặc dù mệt, cô ấy vẫn tiếp tục làm việc.' },
            { english: 'I will wait until you come back.', vietnamese: 'Tôi sẽ đợi cho đến khi bạn trở lại.' },
          ],
          keyPoints: [
            'Nguyên nhân: because, since, as → Because it was cold, I wore a jacket.',
            'Tương phản: although, even though, while → Although he tried, he failed.',
            'Thời gian: when, while, before, after, until, since → After she left, I cried.',
            'Điều kiện: if, unless, provided that → Unless you study, you won\'t pass.',
          ],
        },
        {
          title: 'Liên từ tương quan (Correlative Conjunctions)',
          content:
            'Liên từ tương quan (Correlative Conjunctions) hoạt động thành cặp để nối các thành phần ngang nhau. Chúng phải đi kèm với cấu trúc song song.',
          examples: [
            { english: 'You can either have tea or coffee.', vietnamese: 'Bạn có thể chọn trà hoặc cà phê.' },
            { english: 'Neither John nor Mary was at the meeting.', vietnamese: 'Cả John lẫn Mary đều không có mặt tại cuộc họp.' },
            { english: 'She is not only intelligent but also hardworking.', vietnamese: 'Cô ấy không chỉ thông minh mà còn chăm chỉ.' },
          ],
          keyPoints: [
            'either...or → lựa chọn một trong hai: Either you leave or I will call the police.',
            'neither...nor → không cái này và cũng không cái kia: Neither Tom nor Jane came.',
            'not only...but also → thêm vào: She is not only kind but also generous.',
            'both...and → cả hai: Both my brother and my sister live in Hanoi.',
            'Hòa hợp động từ: với either/or và neither/nor, động từ hòa hợp với chủ ngữ gần hơn',
          ],
        },
      ],
      quiz: [
        {
          question: '"She is rich, ___ she lives a simple life." Choose the correct conjunction.',
          options: ['so', 'and', 'yet', 'for'],
          correctIndex: 2,
          explanation: '"Yet" đưa ra sự tương phản hoặc ngạc nhiên — giàu nhưng sống giản dị là điều không mong đợi.',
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
          explanation: '"Unless" có nghĩa là "nếu không" và là liên từ chính phụ. Các phương án khác có lỗi: "because of" cần danh từ, "although...but" là thừa, "since" cần mệnh đề.',
        },
        {
          question: '"Neither the teacher nor the students ___ aware of the change." Choose the correct verb.',
          options: ['is', 'was', 'were', 'has been'],
          correctIndex: 2,
          explanation: 'Với neither...nor, động từ hòa hợp với chủ ngữ gần hơn ("students" = số nhiều) → were.',
        },
        {
          question: 'Which correlative conjunction pair means "addition of two positive things"?',
          options: ['either...or', 'neither...nor', 'not only...but also', 'whether...or'],
          correctIndex: 2,
          explanation: '"Not only...but also" thêm hai điều tích cực: She is not only smart but also kind.',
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
            'Mệnh đề trạng ngữ thời gian cho biết khi nào một sự việc xảy ra. Chúng được bắt đầu bởi các liên từ chính phụ như when, while, before, after, until và since.',
          examples: [
            { english: 'When I arrived, the meeting had already started.', vietnamese: 'Khi tôi đến, cuộc họp đã bắt đầu rồi.' },
            { english: 'While she was cooking, he set the table.', vietnamese: 'Trong khi cô ấy nấu ăn, anh ấy bày bàn.' },
            { english: 'I will wait until you finish your work.', vietnamese: 'Tôi sẽ đợi cho đến khi bạn làm xong việc.' },
          ],
          keyPoints: [
            'when = vào thời điểm đó: When I was young, I loved cartoons.',
            'while = trong khoảng thời gian đó (hai hành động cùng lúc): While I studied, she slept.',
            'before/after = trình tự: After we ate, we went for a walk.',
            'until = đến khi: Wait until I return.',
            'since = từ thời điểm đó: I have been happy since I moved here.',
          ],
        },
        {
          title: 'Mệnh đề nguyên nhân (Adverbial Clauses of Reason)',
          content:
            'Mệnh đề trạng ngữ nguyên nhân giải thích lý do tại sao một sự việc xảy ra. Chúng được bắt đầu bởi because, since hoặc as.',
          examples: [
            { english: 'Because she was ill, she didn\'t go to school.', vietnamese: 'Vì cô ấy ốm nên không đi học.' },
            { english: 'Since you are here, let\'s start the meeting.', vietnamese: 'Vì bạn đã ở đây, chúng ta bắt đầu cuộc họp thôi.' },
            { english: 'As it was getting late, we decided to go home.', vietnamese: 'Vì trời đã muộn, chúng tôi quyết định về nhà.' },
          ],
          keyPoints: [
            'because = lý do mạnh nhất: I stayed home because I was sick.',
            'since/as = lý do đã được biết: Since you\'re here, help me.',
            '"Because" trả lời "tại sao?"; "since/as" gần như "vì đã vậy"',
            'Đừng nhầm "because" (mệnh đề) với "because of" (cụm danh từ)',
          ],
        },
        {
          title: 'Mệnh đề mục đích (Adverbial Clauses of Purpose)',
          content:
            'Mệnh đề trạng ngữ mục đích giải thích ý định đằng sau một hành động. Chúng được bắt đầu bởi "so that" hoặc "in order that" và thường dùng động từ khuyết thiếu (can, could, will, would) trong mệnh đề mục đích.',
          examples: [
            { english: 'She studies hard so that she can pass the exam.', vietnamese: 'Cô ấy học chăm chỉ để có thể qua kỳ thi.' },
            { english: 'He left early in order that he would arrive on time.', vietnamese: 'Anh ấy đi sớm để đến đúng giờ.' },
            { english: 'I saved money so that I could buy a house.', vietnamese: 'Tôi tiết kiệm tiền để có thể mua nhà.' },
          ],
          keyPoints: [
            'so that + can/will (hiện tại / tương lai): Study so that you can pass.',
            'so that + could/would (quá khứ): He ran so that he could catch the bus.',
            'in order that = dạng trang trọng hơn của so that',
            'Đừng nhầm với "in order to + V": I study in order to pass.',
          ],
        },
        {
          title: 'Mệnh đề kết quả (Adverbial Clauses of Result)',
          content:
            'Mệnh đề trạng ngữ kết quả mô tả hậu quả của một hành động hoặc tình huống. Chúng dùng cấu trúc "so...that" hoặc "such...that".',
          examples: [
            { english: 'The movie was so boring that I fell asleep.', vietnamese: 'Bộ phim chán quá đến nỗi tôi ngủ gục.' },
            { english: 'It was such a good book that I read it twice.', vietnamese: 'Đó là một quyển sách hay đến nỗi tôi đọc hai lần.' },
            { english: 'She spoke so fast that nobody could understand her.', vietnamese: 'Cô ấy nói nhanh đến nỗi không ai hiểu được.' },
          ],
          keyPoints: [
            'so + tính từ/trạng từ + that: She was so tired that she fell asleep immediately.',
            'such + (a/an) + tính từ + danh từ + that: It was such a cold day that we stayed inside.',
            'so + much/many/few/little + danh từ + that: There was so much rain that the street flooded.',
            '"so" bổ nghĩa cho tính từ/trạng từ; "such" bổ nghĩa cho cụm danh từ',
          ],
        },
      ],
      quiz: [
        {
          question: 'Choose the correct conjunction: "___ I was walking home, it started to rain."',
          options: ['Because', 'While', 'So that', 'Such'],
          correctIndex: 1,
          explanation: '"While" chỉ hai hành động đang xảy ra cùng lúc — đang đi bộ về nhà và trời bắt đầu mưa.',
        },
        {
          question: '"She spoke ___ quietly ___ nobody could hear her." Choose the correct pair.',
          options: ['such / that', 'so / that', 'such / as', 'so / as'],
          correctIndex: 1,
          explanation: '"So + trạng từ + that" là cấu trúc mệnh đề kết quả đúng: so quietly that nobody could hear her.',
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
          explanation: '"So that she could travel abroad" diễn tả mục đích / ý định của việc tiết kiệm tiền.',
        },
        {
          question: '"It was ___ a difficult test that most students failed." Choose the correct word.',
          options: ['so', 'such', 'very', 'too'],
          correctIndex: 1,
          explanation: '"Such + a + tính từ + danh từ + that": such a difficult test that most students failed.',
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
            'Câu điều kiện loại 0 (Zero Conditional) mô tả chân lý chung, sự thật khoa học và thói quen. Cả hai mệnh đề đều dùng thì hiện tại đơn (Present Simple). Nghĩa là "nếu điều này xảy ra, điều kia luôn xảy ra".',
          examples: [
            { english: 'If you heat water to 100°C, it boils.', vietnamese: 'Nếu bạn đun nước đến 100°C, nước sẽ sôi.' },
            { english: 'If it rains, the ground gets wet.', vietnamese: 'Nếu trời mưa, mặt đất sẽ ướt.' },
            { english: 'If you mix red and blue, you get purple.', vietnamese: 'Nếu bạn trộn đỏ và xanh, bạn sẽ có màu tím.' },
          ],
          keyPoints: [
            'Công thức: If + Present Simple, Present Simple',
            'Cả hai mệnh đề đều dùng Present Simple, có thể đổi thứ tự',
            'Dùng cho: sự thật, quy luật, thói quen, chân lý khoa học',
            '"When" có thể thay "if" mà không thay đổi nghĩa: When it rains, the ground gets wet.',
          ],
        },
        {
          title: 'Câu điều kiện loại 1 (First Conditional)',
          content:
            'Câu điều kiện loại 1 (First Conditional) mô tả tình huống có thể xảy ra trong tương lai. Nếu điều kiện được đáp ứng, kết quả rất có thể sẽ xảy ra.',
          examples: [
            { english: 'If it rains tomorrow, I will stay at home.', vietnamese: 'Nếu ngày mai mưa, tôi sẽ ở nhà.' },
            { english: 'If you study hard, you will pass the exam.', vietnamese: 'Nếu bạn học chăm chỉ, bạn sẽ qua kỳ thi.' },
            { english: 'I will call you if I have time.', vietnamese: 'Tôi sẽ gọi cho bạn nếu tôi có thời gian.' },
          ],
          keyPoints: [
            'Công thức: If + Present Simple, S + will + V',
            'Mệnh đề if dùng Present Simple (KHÔNG dùng thì tương lai!): If it rains ✓, If it will rain ✗',
            'Mệnh đề kết quả dùng will + động từ gốc',
            'Cũng có thể dùng: can, may, might, should, mệnh lệnh trong mệnh đề kết quả',
            'If you need help, call me. / If you finish early, you can leave.',
          ],
        },
        {
          title: 'Câu điều kiện loại 2 (Second Conditional)',
          content:
            'Câu điều kiện loại 2 (Second Conditional) mô tả tình huống không thật, giả định hoặc ít khả năng xảy ra ở hiện tại hoặc tương lai. Nó tưởng tượng điều gì sẽ xảy ra nếu điều gì đó (ít khả năng) là thật.',
          examples: [
            { english: 'If I had a million dollars, I would travel the world.', vietnamese: 'Nếu tôi có một triệu đô la, tôi sẽ đi du lịch vòng quanh thế giới.' },
            { english: 'If she were here, she would know what to do.', vietnamese: 'Nếu cô ấy ở đây, cô ấy sẽ biết phải làm gì.' },
            { english: 'I would buy a car if I had enough money.', vietnamese: 'Tôi sẽ mua xe nếu tôi có đủ tiền.' },
          ],
          keyPoints: [
            'Công thức: If + Past Simple, S + would + V',
            'Mệnh đề if dùng Past Simple (nhưng ám chỉ hiện tại / tương lai, KHÔNG phải quá khứ)',
            '"Were" được dùng cho tất cả các ngôi trong tiếng Anh trang trọng: If I were you, I would...',
            'Cũng có thể dùng could/might thay cho would: If I had time, I could help.',
            'Đây là tình huống giả định — tình huống KHÔNG có thật ở hiện tại',
          ],
        },
      ],
      quiz: [
        {
          question: '"If you heat ice, it ___ ." Choose the correct form for a zero conditional.',
          options: ['will melt', 'melts', 'melted', 'would melt'],
          correctIndex: 1,
          explanation: 'Câu điều kiện loại 0: If + Present Simple, Present Simple. "Melts" là dạng hiện tại đơn ngôi thứ ba số ít.',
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
          explanation: 'Câu điều kiện loại 1: If + Present Simple, will + V. Mệnh đề if phải dùng Present Simple, KHÔNG dùng will.',
        },
        {
          question: '"If I ___ you, I would apologize immediately." Choose the correct form for a second conditional.',
          options: ['am', 'was', 'were', 'will be'],
          correctIndex: 2,
          explanation: 'Câu điều kiện loại 2 dùng Past Simple trong mệnh đề if. "Were" là dạng đúng cho tất cả các ngôi trong tiếng Anh trang trọng: If I were you...',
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
          explanation: 'Câu điều kiện loại 2 mô tả tình huống giả định / không thật ở hiện tại hoặc tương lai: If I had a car, I would drive. (Hiện tại tôi không có xe.)',
        },
      ],
    },
  ],
};
