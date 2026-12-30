/**
 * ============================================================
 * TẬP TIN DỮ LIỆU TRUNG TÂM — CHỈ CẦN CHỈNH SỬA TẠI ĐÂY
 * ============================================================
 * Bạn chỉ cần mở file này, thay tên, lời giới thiệu, link ảnh,
 * mã YouTube, file giọng đọc (.mp3/.wav) và số điện thoại/Zalo.
 * Lưu lại rồi mở file index.html là xong — không cần cài đặt gì!
 */

window.MC_DATA = {
  profile: {
    brandShort: 'MC',
    name: 'MC QUẾ',
    fullName: 'MC Quế — Người Dẫn Chương Trình',
    tagline: 'Chân thành · Năng lượng · Chỉnh chu',
    availability: 'Sẵn sàng nhận lịch dẫn chương trình',
    location: 'Hà Nội & các tỉnh lân cận',
    intro:
      'Xin chào quý đối tác và anh/chị tổ chức sự kiện! Là một người dẫn chương trình trẻ đầy nhiệt huyết, tôi luôn đặt sự chỉnh chu trong từng kịch bản, tinh thần học hỏi và năng lượng tích cực lên hàng đầu để mang đến những khoảnh khắc kết nối tự nhiên và đáng nhớ nhất cho mỗi chương trình.',
    // 3 ảnh nền mờ ở đầu trang (Hero). Để trống "" sẽ tự hiện nền sân khấu ánh vàng sang trọng.
    heroBackgrounds: ['', '', ''],
    // Ảnh chân dung chính. Điền link ảnh (hoặc 'images/chan-dung.jpg').
    portraitUrl: '',
    portraitCaption: 'Ảnh chân dung sân khấu / studio',
  },

  highlights: [
    {
      value: '3+',
      label: 'Chương trình đã dẫn',
      note: 'Tích lũy thực tế qua từng sân khấu',
    },
    {
      value: '100%',
      label: 'Tận tâm chuẩn bị',
      note: 'Nghiên cứu kỹ kịch bản & duyệt trước cùng ekip',
    },
    {
      value: 'Linh hoạt',
      label: 'Đa dạng phong cách',
      note: 'Trang trọng, trẻ trung hoặc giao lưu hoạt náo',
    },
    {
      value: 'Nhanh chóng',
      label: 'Phản hồi & hỗ trợ',
      note: 'Sẵn sàng trao đổi chi tiết qua Zalo / Điện thoại',
    },
  ],

  about: {
    heading: 'Mỗi sân khấu là một cơ hội để kết nối và hoàn thiện hơn mỗi ngày',
    paragraphs: [
      'Bắt đầu hành trình cầm mic từ niềm yêu thích được lắng nghe, kể chuyện và kết nối mọi người. Dù mới đi những bước đầu tiên với một số chương trình thực tế, tôi luôn coi trọng sự chuyên nghiệp từ những điều nhỏ nhất: đúng giờ, nắm vững timeline, phát âm rõ ràng và phối hợp ăn ý với bộ phận kỹ thuật – tổ chức.',
      'Thế mạnh của tôi là sự nhiệt tình, khả năng tiếp thu nhanh góp ý từ đạo diễn/BTC và phong thái dẫn tự nhiên, gần gũi. Tôi luôn sẵn sàng đồng hành cùng các câu lạc bộ, cửa hàng, doanh nghiệp trẻ và các sự kiện cộng đồng với mức chi phí hợp lý.',
    ],
    styles: [
      'Năng lượng & Trẻ trung',
      'Nhẹ nhàng & Gần gũi',
      'Chỉnh chu & Trang trọng',
    ],
    strengths: [
      {
        title: 'Biên tập & chuẩn bị lời dẫn',
        desc: 'Tự soạn hoặc tinh chỉnh kịch bản MC theo đúng tinh thần, thông điệp của từng sự kiện.',
      },
      {
        title: 'Phát âm rõ ràng, truyền cảm',
        desc: 'Chú trọng nhịp điệu, nhấn nhá và ngữ điệu linh hoạt phù hợp với đối tượng khán giả.',
      },
      {
        title: 'Phối hợp nhịp nhàng cùng ekip',
        desc: 'Bám sát cue sân khấu, tương tác tốt với âm thanh – ánh sáng và khách mời.',
      },
      {
        title: 'Linh hoạt xử lý tình huống',
        desc: 'Giữ tâm lý bình tĩnh, ứng biến tự nhiên để mạch chương trình luôn liền mạch.',
      },
    ],
  },

  eventCategories: ['Tất cả', 'Khai trương', 'Sự kiện trường học', 'Tiệc & Giao lưu'],

  events: [
    {
      id: 'khai-truong-mau',
      category: 'Khai trương',
      title: 'Lễ Khai Trương Cửa Hàng / Không Gian Trải Nghiệm',
      date: 'Tháng 11, 2026',
      role: 'MC dẫn chính',
      organizer: 'Tên đơn vị / thương hiệu',
      description:
        'Dẫn dắt phần đón khách, giới thiệu không gian, nghi thức cắt băng khai trương và hoạt động giao lưu – bốc thăm may mắn cùng khách mời.',
      highlights: ['Đón khách & khuấy động đầu giờ', 'Nghi thức cắt băng', 'Minigame tương tác'],
      photos: [
        { src: '', label: 'Ảnh toàn cảnh sân khấu' },
        { src: '', label: 'Khoảnh khắc cầm mic dẫn' },
        { src: '', label: 'Chụp lưu niệm cùng BTC' },
      ],
    },
    {
      id: 'workshop-mau',
      category: 'Sự kiện trường học',
      title: 'Chương Trình Workshop / Tọa Đàm Giao Lưu',
      date: 'Tháng 10, 2026',
      role: 'MC kết nối & điều phối',
      organizer: 'Tên CLB / Trường học',
      description:
        'Dẫn dắt mạch nội dung tọa đàm, giới thiệu diễn giả, điều phối phần hỏi đáp Q&A và giữ nhịp năng lượng xuyên suốt buổi chia sẻ.',
      highlights: ['Giới thiệu diễn giả', 'Điều phối phần Q&A', 'Tổng kết thông điệp'],
      photos: [
        { src: '', label: 'Phần mở đầu chương trình' },
        { src: '', label: 'Giao lưu cùng diễn giả' },
        { src: '', label: 'Khán giả & không khí hội trường' },
      ],
    },
    {
      id: 'tiec-giao-luu-mau',
      category: 'Tiệc & Giao lưu',
      title: 'Đêm Tiệc Giao Lưu / Sinh Nhật & Họp Mặt',
      date: 'Tháng 09, 2026',
      role: 'MC hoạt náo & dẫn chương trình',
      organizer: 'Nhóm / Gia đình / Doanh nghiệp',
      description:
        'Tạo bầu không khí ấm cúng, vui tươi; dẫn dắt phần khai tiệc, giới thiệu các tiết mục văn nghệ và tổ chức trò chơi gắn kết mọi người.',
      highlights: ['Khai tiệc ấm cúng', 'Kết nối tiết mục', 'Trò chơi gắn kết'],
      photos: [
        { src: '', label: 'Khoảnh khắc khai tiệc' },
        { src: '', label: 'Tương tác cùng khách mời' },
        { src: '', label: 'Ảnh kỷ niệm cuối chương trình' },
      ],
    },
  ],

  // Video YouTube: dán mã sau v= trên đường link YouTube vào `youtubeId`
  // Ví dụ: https://www.youtube.com/watch?v=dQw4w9WgXcQ  ==>  youtubeId: 'dQw4w9WgXcQ'
  videos: [
    {
      id: 'vid-1',
      title: 'Đoạn mở đầu chương trình (Chào đầu năng lượng)',
      eventType: 'Sự kiện',
      duration: '01:30',
      youtubeId: '',
      description: 'Cập nhật video reel mở đầu chương trình hoặc clip tự quay tại sân khấu.',
    },
    {
      id: 'vid-2',
      title: 'Dẫn dắt giao lưu & kết nối khán giả',
      eventType: 'Giao lưu / Minigame',
      duration: '02:15',
      youtubeId: '',
      description: 'Khoảnh khắc tương tác tự nhiên với khách mời và điều phối trò chơi.',
    },
    {
      id: 'vid-3',
      title: 'Video giới thiệu bản thân (Self-Intro Reel)',
      eventType: 'Giới thiệu',
      duration: '01:00',
      youtubeId: '',
      description: 'Clip ngắn giúp đối tác nhanh chóng hình dung giọng nói, phong thái và ngoại hình.',
    },
  ],

  // Mẫu giọng đọc: điền đường dẫn file .mp3 hoặc .wav (ví dụ: 'audio/demo1.mp3') vào `src`
  voices: [
    {
      id: 'voice-1',
      title: 'Mẫu giọng dẫn sự kiện (Trang trọng, rõ ràng)',
      duration: '00:45',
      mood: 'Trang trọng',
      src: '',
    },
    {
      id: 'voice-2',
      title: 'Mẫu giọng đọc giới thiệu / TVC ngắn',
      duration: '00:40',
      mood: 'Truyền cảm',
      src: '',
    },
    {
      id: 'voice-3',
      title: 'Mẫu giọng tươi vui, năng động',
      duration: '00:35',
      mood: 'Năng lượng',
      src: '',
    },
  ],

  services: [
    {
      icon: 'sparkles',
      title: 'Khai trương & Ra mắt',
      desc: 'Cửa hàng, showroom, spa, quán café, sự kiện mở bán và giới thiệu sản phẩm.',
    },
    {
      icon: 'graduation',
      title: 'Sự kiện Trường học & CLB',
      desc: 'Workshop, tọa đàm, giao lưu tân sinh viên, lễ tổng kết và hoạt động cộng đồng.',
    },
    {
      icon: 'party',
      title: 'Tiệc & Hoạt náo',
      desc: 'Sinh nhật, họp mặt, tiệc tri ân, tiệc tất niên (Year End Party) quy mô vừa & nhỏ.',
    },
    {
      icon: 'mic',
      title: 'Dẫn nội dung & Voice',
      desc: 'Quay video giới thiệu, MC bản tin ngắn, thu âm giọng đọc TVC / lời bình sự kiện.',
    },
  ],

  contact: {
    phone: '0900 000 000',
    phoneHref: 'tel:0900000000',
    email: 'ban.mc@example.com',
    zaloUrl: 'https://zalo.me/0900000000',
    zaloLabel: 'zalo.me/0900000000',
    facebookUrl: 'https://facebook.com',
    facebookLabel: 'facebook.com/ten-cua-ban',
  },
};
