/**
 * ============================================================
 * TẬP TIN DỮ LIỆU TRUNG TÂM — CHỈ CẦN CHỈNH SỬA TẠI ĐÂY
 * ============================================================
 * Toàn bộ 8 ảnh (public/imgs/opt) và 4 video (public/vds) đã được
 * tối ưu WebP (-sm cho thẻ trang, -lg khi mở Lightbox) và gộp
 * trực tiếp vào từng chương trình tương ứng — không lặp lại.
 * Lưu ý: `fullSrc` là tùy chọn; khi thêm ảnh mới chỉ cần điền `src`.
 */

window.MC_DATA = {
  profile: {
    brandShort: "Q",
    name: "MC NGUYỆT QUẾ",
    fullName: "MC Nguyệt Quế — Portfolio Người Dẫn Chương Trình",
    tagline: "Chân thành · Năng lượng · Chỉnh chu",
    availability: "Sẵn sàng nhận lịch dẫn chương trình",
    location: "Hà Nội & các tỉnh lân cận",
    intro:
      "MC Nguyệt Quế thân chào quý đối tác, khách hàng! Với kinh nghiệm dẫn dắt nhiều thể loại sự kiện như chính luận, workshop, cuộc thi, đại nhạc hội, khai trương, Year End Party..., MC Nguyệt Quế rất hân hạnh được đồng hành và làm việc cùng quý đối tác, khách hàng!",
    portraitUrl: "public/imgs/opt/img1-sm.webp",
    portraitFullUrl: "public/imgs/opt/img1-lg.webp",
    portraitFocus: "center 18%",
    portraitCaption: "MC Nguyệt Quế trên sân khấu Year End Party",
  },

  eventCategories: [
    "Tất cả",
    "Tiệc doanh nghiệp (YEP)",
    "Tọa đàm & Workshop",
    "Nghi lễ & Chính luận",
  ],

  events: [
    {
      id: "yep-hoang-chau",
      category: "Tiệc doanh nghiệp (YEP)",
      title: "Year End Party — Công ty Cổ phần Ẩm thực Hoàng Châu",
      date: "Cuối năm 2025 – 2026",
      role: "MC dẫn chính",
      organizer: "Công ty CP Ẩm thực Hoàng Châu · Bảo Sơn Event",
      description:
        "Dẫn dắt trọn vẹn đêm tiệc tổng kết cuối năm: từ phần chào đầu giàu năng lượng, giới thiệu đại biểu, vinh danh tập thể đến nghi thức nâng ly khai tiệc ấm cúng và rực rỡ.",
      highlights: [
        "Chào đầu & Khai mạc",
        "Vinh danh cuối năm",
        "Nghi thức nâng ly khai tiệc",
      ],
      videos: [
        {
          title: "Chào đầu & Khai mạc",
          duration: "02:16",
          aspect: "16:9",
          src: "public/vds/2aOboRNAToojA6B8WkEjpzBWTkRNvEEoF9TfCo7s.mp4",
          poster: "public/imgs/opt/vid-yep-open.webp",
          youtubeId: "",
        },
        {
          title: "Nghi thức nâng ly khai tiệc",
          duration: "01:15",
          aspect: "16:9",
          src: "public/vds/2aOboRNAUL3k3lfCf69lEZCfze6lPf9GkGtn3Y5g.mp4",
          poster: "public/imgs/opt/vid-yep-toast.webp",
          youtubeId: "",
        },
      ],
      photos: [
        {
          src: "public/imgs/opt/img3-sm.webp",
          fullSrc: "public/imgs/opt/img3-lg.webp",
          focus: "center 25%",
          label: "Dẫn dắt trên sân khấu chính Year End Party",
        },
        {
          src: "public/imgs/opt/img1-sm.webp",
          fullSrc: "public/imgs/opt/img1-lg.webp",
          focus: "center 18%",
          label: "Rạng rỡ kết nối cùng khách mời doanh nghiệp",
        },
      ],
    },
    {
      id: "yep-vina-food",
      category: "Tiệc doanh nghiệp (YEP)",
      title: "Year End Party — Công ty Cổ phần Công nghệ Vina Food",
      date: "Cuối năm 2025 – 2026",
      role: "MC dẫn chính & Hoạt náo",
      organizer: "Công ty CP Công nghệ Vina Food · Bảo Sơn Event",
      description:
        'Đồng hành cùng đêm tiệc "Cùng nhau vươn tới những thành công", giữ lửa sân khấu và trực tiếp điều phối chương trình Bốc thăm trúng thưởng (Lucky Draw) kịch tính, sôi nổi.',
      highlights: [
        "Khai tiệc tất niên",
        "Hoạt náo Lucky Draw",
        "Trao giải thưởng lớn",
      ],
      videos: [
        {
          title: "Điều phối Bốc thăm trúng thưởng (Lucky Draw)",
          duration: "02:01",
          aspect: "16:9",
          src: "public/vds/2aOboRNB2rOh6mUVRIup943OWUyziOeYaIITIR4S.mp4",
          poster: "public/imgs/opt/vid-luckydraw.webp",
          youtubeId: "",
        },
      ],
      photos: [
        {
          src: "public/imgs/opt/img4-sm.webp",
          fullSrc: "public/imgs/opt/img4-lg.webp",
          focus: "center 20%",
          label: "Rà soát kịch bản trước giờ lên sân khấu",
        },
        {
          src: "public/imgs/opt/img2-sm.webp",
          fullSrc: "public/imgs/opt/img2-lg.webp",
          focus: "center 22%",
          label: "Phong thái dạ hội sang trọng tại sự kiện",
        },
      ],
    },
    {
      id: "workshop-ai",
      category: "Tọa đàm & Workshop",
      title: 'Tọa đàm & Giao lưu Sinh viên: "AI và Cơ chế gây nghiện"',
      date: "Năm 2026",
      role: "MC kết nối & Điều phối tọa đàm",
      organizer: "Học viện Phụ nữ Việt Nam",
      description:
        "Dẫn dắt mạch nội dung chuyên đề, trò chuyện trực tiếp cùng diễn giả khách mời và khuấy động phần giao lưu hỏi – đáp (Q&A) sôi nổi với đông đảo sinh viên tại hội trường.",
      highlights: [
        "Đối thoại cùng diễn giả",
        "Điều phối Q&A hội trường",
        "Kết nối sinh viên",
      ],
      videos: [],
      photos: [
        {
          src: "public/imgs/opt/img7-sm.webp",
          fullSrc: "public/imgs/opt/img7-lg.webp",
          focus: "center 35%",
          label: "Khuấy động phần đặt câu hỏi giao lưu cùng sinh viên",
        },
        {
          src: "public/imgs/opt/img5-sm.webp",
          fullSrc: "public/imgs/opt/img5-lg.webp",
          focus: "center 22%",
          label: "Trò chuyện và điều phối chia sẻ cùng diễn giả",
        },
        {
          src: "public/imgs/opt/img6-sm.webp",
          fullSrc: "public/imgs/opt/img6-lg.webp",
          focus: "center 20%",
          label: "Hình ảnh hậu trường chuẩn bị thẻ dẫn chương trình",
        },
      ],
    },
    {
      id: "le-be-giang-vwa",
      category: "Nghi lễ & Chính luận",
      title: "Lễ Bế giảng & Hội nghị Tổng kết Công tác Đoàn năm 2026",
      date: "Tháng 07, 2026",
      role: "MC chính luận & Nghi lễ",
      organizer: "Học viện Phụ nữ Việt Nam",
      description:
        "Đảm nhận vai trò dẫn đôi tại Lễ Bế giảng và trao bằng tốt nghiệp năm 2026 cùng các hội nghị tổng kết công tác Đoàn — yêu cầu đài từ chuẩn mực, trang trọng và cảm xúc.",
      highlights: [
        "Dẫn đôi nghi lễ trang trọng",
        "Hội nghị tổng kết Đoàn",
        "Đài từ chính luận",
      ],
      videos: [
        {
          title: "Dẫn chính luận Hội nghị Tổng kết Đoàn",
          duration: "02:47",
          aspect: "9:16",
          src: "public/vds/2aOboRNAUZei8rcpPS5yTaWHLbmlEcGdCcYEyi8W.mp4",
          poster: "public/imgs/opt/vid-doan.webp",
          youtubeId: "",
        },
      ],
      photos: [
        {
          src: "public/imgs/opt/img8-sm.webp",
          fullSrc: "public/imgs/opt/img8-lg.webp",
          focus: "center 38%",
          label:
            "Sân khấu Lễ Bế giảng và Trao bằng tốt nghiệp năm 2026 — Học viện Phụ nữ Việt Nam",
        },
      ],
    },
  ],

  // Danh sách toàn bộ ảnh phục vụ Lightbox khi nhấn vào ảnh chân dung Hero
  gallery: [
    {
      src: "public/imgs/opt/img1-sm.webp",
      fullSrc: "public/imgs/opt/img1-lg.webp",
      focus: "center 18%",
      label: "Sân khấu Year End Party — Đầm dạ hội ánh bạc",
    },
    {
      src: "public/imgs/opt/img3-sm.webp",
      fullSrc: "public/imgs/opt/img3-lg.webp",
      focus: "center 25%",
      label: "Khoảnh khắc dẫn chương trình Year End Party",
    },
    {
      src: "public/imgs/opt/img2-sm.webp",
      fullSrc: "public/imgs/opt/img2-lg.webp",
      focus: "center 22%",
      label: "Chân dung dạ hội đầm đỏ sang trọng",
    },
    {
      src: "public/imgs/opt/img4-sm.webp",
      fullSrc: "public/imgs/opt/img4-lg.webp",
      focus: "center 20%",
      label: "Chuẩn bị kịch bản tại bàn tiệc sự kiện",
    },
    {
      src: "public/imgs/opt/img7-sm.webp",
      fullSrc: "public/imgs/opt/img7-lg.webp",
      focus: "center 35%",
      label: "Giao lưu cùng sinh viên tại Tọa đàm AI",
    },
    {
      src: "public/imgs/opt/img5-sm.webp",
      fullSrc: "public/imgs/opt/img5-lg.webp",
      focus: "center 22%",
      label: "Điều phối phần chia sẻ cùng diễn giả khách mời",
    },
    {
      src: "public/imgs/opt/img8-sm.webp",
      fullSrc: "public/imgs/opt/img8-lg.webp",
      focus: "center 38%",
      label:
        "Lễ Bế giảng & Trao bằng tốt nghiệp 2026 — Học viện Phụ nữ Việt Nam",
    },
    {
      src: "public/imgs/opt/img6-sm.webp",
      fullSrc: "public/imgs/opt/img6-lg.webp",
      focus: "center 20%",
      label: "Chân dung MC cùng thẻ dẫn WISE",
    },
  ],

  contact: {
    phone: "0862 551 046",
    phoneRaw: "0862551046",
    phoneHref: "tel:0862551046",
    email: "nguyennguyetquehb@gmail.com",
    zaloUrl: "https://zalo.me/0862551046",
    zaloLabel: "Nguyễn Nguyệt Quế · 0862 551 046",
    zaloQr: "public/imgs/opt/zalo-qr.webp",
    facebookUrl: "https://www.facebook.com/share/14yAbMDyBSY/?mibextid=wwXIfr",
    facebookLabel: "Nguyễn Nguyệt Quế",
  },
};
