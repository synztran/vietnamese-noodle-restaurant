import { NoodleType, ToppingCategory } from "@/lib/types";

export type Locale = "vi" | "en" | "zh";

export const LOCALES: Array<{ code: Locale; label: string }> = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中" },
];

export interface TranslationSchema {
  header: {
    brand: string;
    subtitle: string;
    about: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine2: string;
    subtitle: string;
    ctaMenu: string;
    ctaStory: string;
  };
  marquee: string[];
  quickLocation: {
    address: string;
    hoursPrefix: string;
    hoursValue: string;
    viewMap: string;
  };
  story: {
    title: string;
    intro: string;
    timeline: Array<{ year: string; title: string; desc: string }>;
  };
  kitchenSecrets: {
    title: string;
    freshPledge: { badge: string; headline: string; desc: string };
    items: Array<{ glyph: string; title: string; desc: string }>;
  };
  signature: {
    title: string;
    cta: string;
    items: Array<{ plaque: string; title: string; desc: string; image: string }>;
  };
  specialties: {
    title: string;
    intro: string;
    items: Array<{
      plaque: string;
      title: string;
      subtitle: string;
      desc: string;
      highlights: string[];
      image: string;
      cropPaperEdge?: boolean;
    }>;
  };
  waysToEat: {
    title: string;
    intro: string;
    items: Array<{ num: string; title: string; desc: string }>;
  };
  reviews: {
    summary: string;
    viewOnMaps: string;
    starOnlyText: string;
    subRatings: string;
    relativeTimes: Record<string, string>;
  };
  reviewCta: {
    title: string;
    desc: string;
    button: string;
  };
  faqs: {
    title: string;
    items: Array<{ icon: string; q: string; a: string }>;
  };
  visit: {
    title: string;
    addressLine1: string;
    addressLine2: string;
    weekdaysLabel: string;
    weekdaysHours: string;
    weekendsLabel: string;
    weekendsHours: string;
    directions: string;
    viewMenu: string;
    mapTitle: string;
  };
  footer: {
    line1: string;
    line2: string;
  };
  menu: {
    badge: string;
    title: string;
    subtitle: string;
    openStatus: string;
    holidayFeeLabel: string;
    holidayFeeSuffix: string;
    tabs: {
      all: string;
      dishes: string;
      noodles: string;
      toppings: string;
    };
    dishesTitle: string;
    serveLabels: { dry: string; soup: string };
    signatureDishes: Array<{
      title: string;
      desc: string;
      tags: string[];
      serveNote: string;
      serveStyles: Array<"dry" | "soup">;
      image: string;
      cropPaperEdge?: boolean;
    }>;
    noodlesTitle: string;
    noodles: Record<NoodleType, { name: string; desc: string; image: string }>;
    toppingsTitle: string;
    toppingCategories: Record<ToppingCategory, string>;
    toppingNames: Record<string, string>;
    customNote: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  vi: {
    header: {
      brand: "Hủ Tiếu Ngọc Mai",
      subtitle: "Bến Tre · Từ 2013",
      about: "Giới thiệu",
      menu: "Thực đơn",
    },
    hero: {
      eyebrow: "Bến Tre · Từ năm 2013",
      titleLine1: "Hương Vị",
      titleHighlight: "Người Hoa Xưa",
      titleLine2: "Trong Từng Tô Nóng Hổi",
      subtitle:
        "Nồi nước lèo hầm xương ống đỏ lửa từ sáng sớm, giữ trọn nếp ẩm thực gia đình suốt hơn một thập kỷ.",
      ctaMenu: "Xem Thực Đơn",
      ctaStory: "Câu Chuyện",
    },
    marquee: [
      "玉梅 · Hủ Tiếu Xương Ống",
      "Sủi Cảo Gia Truyền",
      "Nước Lèo Hầm Xương",
      "Bến Tre Từ 2013",
    ],
    quickLocation: {
      address: "Hẻm 56a2 Đồng Khởi, Phường Phú Tân, TP. Bến Tre",
      hoursPrefix: "Mở cửa mỗi sáng:",
      hoursValue: "06:00 - 12:00",
      viewMap: "Xem bản đồ",
    },
    story: {
      title: "Câu Chuyện Hình Thành",
      intro:
        "Hơn một thập kỷ chị Mai giữ lửa nồi nước lèo gia truyền, từ góc bếp nhỏ năm 2013 đến điểm hẹn buổi sáng quen thuộc tại Bến Tre.",
      timeline: [
        {
          year: "2013",
          title: "Góc bếp gia đình của chị Mai",
          desc: "Khởi nguồn từ căn bếp nhỏ tại Bến Tre, chị Mai tự tay nấu từng nồi nước lèo theo công thức gia truyền kiểu Hoa xưa.",
        },
        {
          year: "Mỗi sáng",
          title: "Giữ lửa nồi nước lèo xương ống",
          desc: "Bắt đầu sơ chế từ tờ mờ sáng, ninh chậm nhiều giờ để nước dùng luôn trong vắt và ngọt thanh.",
        },
        {
          year: "10+ năm",
          title: "Gắn bó cùng thực khách địa phương",
          desc: "Phục vụ đều đặn những buổi sáng thân quen cho các gia đình, cô chú và bạn trẻ trong vùng.",
        },
        {
          year: "Hiện tại",
          title: "Diện mạo mới, hương vị nguyên bản",
          desc: "Nâng cấp trải nghiệm quán và thực đơn rõ ràng, vẫn giữ trọn cách nấu mộc mạc và chỉn chu.",
        },
      ],
    },
    kitchenSecrets: {
      title: "Bí Quyết Bếp Nhà",
      freshPledge: {
        badge: "Cam Kết Bếp Nhà",
        headline: "100% Nguyên Liệu Tươi Sống — Nói Không Với Hàng Đông Lạnh",
        desc: "Mỗi sáng sớm, chị Mai đều tự tay chọn xương ống, thịt heo, thịt gà, tôm và mực tươi sống để dùng hết trong ngày. Tuyệt đối không sử dụng nguyên liệu đông lạnh để giữ trọn vị ngọt tự nhiên của từng tô hủ tiếu.",
      },
      items: [
        {
          glyph: "湯",
          title: "Hầm xương ống tươi sống",
          desc: "Nước lèo ninh nhiều giờ từ xương ống heo tươi nhập trong ngày (không đông lạnh) cùng củ cải trắng và gia vị truyền thống.",
        },
        {
          glyph: "麵",
          title: "Sợi tươi mỗi sáng",
          desc: "Tuyển chọn hủ tiếu dai mềm, bánh canh bột lọc, mì bột vàng ươm và sủi cảo nhân đầy đặn.",
        },
        {
          glyph: "蒜",
          title: "Tỏi phi & hành lá nhà làm",
          desc: "Phi vàng mỗi ngày để từng tô nóng hổi dậy mùi thơm đặc trưng ngay khi vừa dọn ra bàn.",
        },
      ],
    },
    signature: {
      title: "Món Đặc Trưng",
      cta: "Xem Thực Đơn →",
      items: [
        {
          plaque: "骨湯粿條",
          title: "Hủ Tiếu Xương Ống",
          desc: "Khô hoặc nước lèo, đặt trong tô gốm ngọc bích cùng xương ống mềm ngọt và tỏi phi vàng.",
          image: "/menu/hutieu.jpg",
        },
        {
          plaque: "祖傳水餃",
          title: "Sủi Cảo Gia Truyền",
          desc: "Vỏ mỏng dai nhẹ, nhân tôm thịt đầy đặn trong nước dùng trong vắt kiểu Hoa xưa.",
          image: "/menu/sui_cao.jpg",
        },
        {
          plaque: "海鮮粿條",
          title: "Hủ Tiếu Hải Sản",
          desc: "Tôm và mực tươi hòa quyện cùng nước dùng thanh ngọt mỗi buổi sáng.",
          image: "/menu/hu_tieu_hai_san.jpg",
        },
      ],
    },
    specialties: {
      title: "Hai Món Làm Nên Tên Tuổi",
      intro:
        "Hai thành phần tâm đắc nhất của bếp nhà Ngọc Mai, có thể gọi kèm cùng bất kỳ loại sợi nào hoặc gọi riêng trực tiếp với nhân viên.",
      items: [
        {
          plaque: "骨髓大骨",
          title: "Xương Heo Ống",
          subtitle: "Hầm chậm giữ trọn vị ngọt tủy",
          desc: "Xương ống heo tươi được chọn lọc mỗi sáng, chần kỹ rồi ninh chậm nhiều giờ cho phần thịt bám xương mềm rục, tủy béo bùi mà nước lèo vẫn trong vắt. Có thể gọi kèm trong tô hủ tiếu hoặc gọi riêng một phần chấm muối tiêu chanh.",
          highlights: [
            "Xương ống chọn lọc mỗi sáng",
            "Thịt mềm ngọt tự nhiên",
            "Gọi kèm tô hoặc phần riêng",
          ],
          image: "/menu/hutieu.jpg",
        },
        {
          plaque: "手工雲吞",
          title: "Hoành Thánh Thủ Công",
          subtitle: "Gói tay tỉ mỉ theo nếp người Hoa",
          desc: "Từng viên hoành thánh được gói thủ công bằng lớp vỏ bột trứng mỏng dai nhẹ, ôm trọn nhân tôm thịt nêm nếm đậm đà kiểu Hoa xưa. Khi trụng chín, viên hoành thánh căng mọng, nổi trên nước dùng vàng trong cùng hành phi thơm lừng.",
          highlights: [
            "Gói tay mỗi ngày",
            "Nhân tôm thịt tươi",
            "Vỏ mỏng dai không bở",
          ],
          image: "/menu/sui_cao.jpg",
          cropPaperEdge: true,
        },
      ],
    },
    waysToEat: {
      title: "Cách Thưởng Thức Chuẩn Vị",
      intro:
        "Gợi ý cách gọi món quen thuộc nếu đây là lần đầu quý khách ghé quán.",
      items: [
        {
          num: "01",
          title: "Hủ tiếu mì khô + nước lèo",
          desc: "Sợi trụng vừa chín tới trộn sốt gia vị đậm đà, ăn kèm chén nước lèo xương ống nóng hổi riêng.",
        },
        {
          num: "02",
          title: "Sủi cảo nước truyền thống",
          desc: "Lựa chọn nhẹ bụng nhưng tròn vị cho buổi sáng, nổi bật với nhân tôm thịt và cải ngọt tươi.",
        },
        {
          num: "03",
          title: "Bánh canh xương ống",
          desc: "Sợi bột lọc mềm mịn kết hợp xương heo hầm kỹ, thêm chút tiêu xay và hành lá thơm nồng.",
        },
      ],
    },
    reviews: {
      summary: "6 đánh giá thực tế trên Google Maps · Hủ Tiếu Ngọc Mai",
      viewOnMaps: "Xem trên Google Maps →",
      starOnlyText: "Đánh giá 5 sao trên Google Maps.",
      subRatings: "Đồ ăn 5/5 · Phục vụ 5/5 · Không gian 5/5",
      relativeTimes: {
        "1y": "1 năm trước",
        "2y": "2 năm trước",
        "3y": "3 năm trước",
        "4y": "4 năm trước",
      },
    },
    reviewCta: {
      title: "Để Lại Đánh Giá Cho Quán",
      desc: "Nếu quý khách hài lòng với tô hủ tiếu sáng nay, một lời nhận xét trên Google sẽ là động lực lớn để chị Mai và gia đình phục vụ ngày càng chu đáo hơn.",
      button: "Viết Đánh Giá Trên Google →",
    },
    faqs: {
      title: "Lưu Ý Khi Ghé Quán",
      items: [
        {
          icon: "takeout_dining",
          q: "Có bán mang về không?",
          a: "Có. Nước lèo và sợi được đóng gói riêng sạch sẽ để giữ độ dai ngon khi mang về nhà.",
        },
        {
          icon: "two_wheeler",
          q: "Chỗ đậu xe",
          a: "Quán có không gian đậu xe máy thuận tiện ngay phía trước hẻm 56a2 Đồng Khởi.",
        },
        {
          icon: "schedule",
          q: "Khung giờ nên ghé",
          a: "Mở cửa từ 06:00 mỗi sáng. Các món đặc biệt như xương ống và sủi cảo thường hết sớm vào cuối tuần.",
        },
        {
          icon: "support_agent",
          q: "Gọi món & tùy chỉnh",
          a: "Quý khách xem thực đơn trên điện thoại rồi báo trực tiếp nhân viên (ít bánh, không giá, nước lèo riêng...).",
        },
      ],
    },
    visit: {
      title: "Ghé Thưởng Thức",
      addressLine1: "Hẻm 56a2 Đồng Khởi",
      addressLine2: "Phường Phú Tân, TP. Bến Tre, Vĩnh Long, Việt Nam",
      weekdaysLabel: "Thứ 2 - Thứ 6",
      weekdaysHours: "06:00 - 12:00",
      weekendsLabel: "Thứ 7 - Chủ nhật",
      weekendsHours: "06:00 - 11:00",
      directions: "Xem Đường Đi",
      viewMenu: "Xem Thực Đơn",
      mapTitle: "Bản đồ Hủ Tiếu Ngọc Mai",
    },
    footer: {
      line1: "玉梅 · Hủ Tiếu Ngọc Mai",
      line2: "Hủ Tiếu Ngọc Mai · Bến Tre từ năm 2013",
    },
    menu: {
      badge: "THỰC ĐƠN",
      title: "Thực Đơn Tại Bàn",
      subtitle:
        "Quý khách vui lòng xem món và báo trực tiếp với nhân viên phục vụ.",
      openStatus: "Mở cửa · 06:00 - 12:00",
      holidayFeeLabel: "Phụ thu lễ/tết đang áp dụng:",
      holidayFeeSuffix: "mỗi đơn hàng.",
      tabs: {
        all: "Tất cả",
        dishes: "Món ăn của quán",
        noodles: "Các loại sợi",
        toppings: "Món ăn kèm",
      },
      dishesTitle: "Món Ăn Của Quán",
      serveLabels: { dry: "Khô", soup: "Nước" },
      signatureDishes: [
        {
          title: "Hủ Tiếu Xương Ống",
          desc: "Sợi hủ tiếu gạo dai cùng xương ống heo hầm mềm ngọt, giá hẹ, xà lách tươi và tỏi phi vàng.",
          tags: ["Hủ tiếu", "Xương ống", "Tỏi phi vàng"],
          serveNote: "Phục vụ khô hoặc nước",
          serveStyles: ["dry", "soup"],
          image: "/menu/hutieu.jpg",
        },
        {
          title: "Sủi Cảo Gia Truyền",
          desc: "Sủi cảo gói tay vỏ mỏng dai nhẹ, nhân tôm thịt đầy đặn trong nước dùng trong vắt kiểu Hoa xưa.",
          tags: ["Sủi cảo", "Cải ngọt", "Hành phi"],
          serveNote: "Công thức gia truyền",
          serveStyles: ["soup"],
          image: "/menu/sui_cao.jpg",
          cropPaperEdge: true,
        },
        {
          title: "Hủ Tiếu Hải Sản",
          desc: "Tôm và mực tươi hòa quyện cùng sợi hủ tiếu dai mềm và nước dùng xương ống thanh ngọt buổi sáng.",
          tags: ["Hủ tiếu", "Tôm", "Mực tươi"],
          serveNote: "Phục vụ khô hoặc nước",
          serveStyles: ["dry", "soup"],
          image: "/menu/hu_tieu_hai_san.jpg",
        },
        {
          title: "Bánh Canh Xương Heo",
          desc: "Sợi bánh canh bột lọc mềm mịn ăn cùng xương heo ninh chậm, hành lá thái nhỏ và tiêu sọ thơm nồng.",
          tags: ["Bánh canh", "Xương heo", "Tiêu xay"],
          serveNote: "Nóng hổi buổi sáng",
          serveStyles: ["soup"],
          image: "/menu/banh_canh.jpg",
        },
        {
          title: "Mì Bột Gà Xé",
          desc: "Sợi mì bột thủ công vàng ươm kết hợp thịt gà xé mềm ngọt, cải ngọt, hẹ lá và tỏi phi giòn rụm.",
          tags: ["Mì bột", "Thịt gà xé", "Cải ngọt"],
          serveNote: "Phục vụ khô hoặc nước",
          serveStyles: ["dry", "soup"],
          image: "/menu/mi_bot.jpg",
        },
        {
          title: "Nui Xương Ống",
          desc: "Nui ống mềm nhẹ bụng chan nước lèo xương ống thanh ngọt, hành ngò, hành phi và chút tiêu xay ấm bụng.",
          tags: ["Nui", "Xương ống", "Hành ngò"],
          serveNote: "Phù hợp mọi lứa tuổi",
          serveStyles: ["soup"],
          image: "/menu/nui.jpg",
        },
      ],
      noodlesTitle: "Các Loại Sợi",
      noodles: {
        [NoodleType.HuTieu]: {
          name: "Hủ tiếu",
          desc: "Sợi hủ tiếu gạo dai trụng vừa chín tới, nước lèo hầm xương ống heo trong ngọt, giá sống, hẹ lá, xà lách tươi, hành ngò, tiêu xay và tỏi phi vàng.",
          image: "/menu/hutieu.jpg",
        },
        [NoodleType.BanhCanh]: {
          name: "Bánh canh",
          desc: "Sợi bánh canh bột lọc trắng trong mềm mịn, nước lèo ninh từ xương ống đậm đà, hành lá thái nhỏ, hành phi giòn và tiêu sọ thơm nồng.",
          image: "/menu/banh_canh.jpg",
        },
        [NoodleType.MiGoi]: {
          name: "Mì gói",
          desc: "Sợi mì gói dai xoăn giữ độ sần sật, kết hợp nước dùng xương ống nóng hổi kiểu Hoa, cải xanh hoặc giá hẹ, hành lá và tỏi phi thơm lừng.",
          image: "/menu/mi_goi.jpg",
        },
        [NoodleType.MiBot]: {
          name: "Mì bột",
          desc: "Sợi mì bột thủ công vàng ươm dẻo thơm, ăn cùng nước lèo thanh ngọt ninh xương, cải ngọt, hẹ lá, hành ngò và tỏi phi giòn rụm.",
          image: "/menu/mi_bot.jpg",
        },
        [NoodleType.MiTuoi]: {
          name: "Mì tươi",
          desc: "Sợi mì tươi mềm dai tự nhiên trụng nhanh trong nước sôi, dùng kèm nước lèo hầm xương ống, xà lách, giá hẹ, hành lá và xốt trộn riêng nếu gọi khô.",
          image: "/menu/mi_bot.jpg",
        },
        [NoodleType.Nui]: {
          name: "Nui",
          desc: "Nui ống mềm béo vừa ăn, dễ tiêu hóa, chan nước lèo xương ống ngọt thanh cùng hành lá, ngò rí, hành phi và chút tiêu xay ấm bụng.",
          image: "/menu/nui.jpg",
        },
      },
      toppingsTitle: "Món Ăn Kèm (Topping)",
      toppingCategories: {
        [ToppingCategory.Chicken]: "Gà",
        [ToppingCategory.Pork]: "Heo",
        [ToppingCategory.Seafood]: "Hải sản",
        [ToppingCategory.Side]: "Món kèm",
        [ToppingCategory.Special]: "Đặc biệt",
      },
      toppingNames: {
        "ga-xe": "Thịt gà xé",
        "canh-ga": "Cánh gà",
        "dui-ga": "Đùi gà",
        "heo-tuoi": "Thịt heo tươi",
        "duoi-heo": "Đuôi heo",
        "long-heo": "Lòng heo",
        "xuong-heo": "Xương heo",
        tom: "Tôm",
        muc: "Mực",
        "trung-cut": "Trứng cút",
        "hoanh-thanh": "Hoành thánh",
      },
      customNote:
        "Quý khách có thể gọi thêm topping hoặc yêu cầu ít bánh, không giá, nước lèo riêng trực tiếp với nhân viên phục vụ.",
    },
  },
  en: {
    header: {
      brand: "Hu Tieu Ngoc Mai",
      subtitle: "Ben Tre · Since 2013",
      about: "About",
      menu: "Menu",
    },
    hero: {
      eyebrow: "Ben Tre · Since 2013",
      titleLine1: "Classic",
      titleHighlight: "Chinese-Vietnamese",
      titleLine2: "Flavor In Every Bowl",
      subtitle:
        "Slow-simmered pork bone broth lit before dawn, carrying forward our family noodle craft for over a decade.",
      ctaMenu: "View Menu",
      ctaStory: "Our Story",
    },
    marquee: [
      "玉梅 · Pork Bone Hu Tieu",
      "Hand-Wrapped Wontons",
      "Slow-Simmered Bone Broth",
      "Ben Tre Since 2013",
    ],
    quickLocation: {
      address: "Alley 56a2 Dong Khoi, Phu Tan Ward, Ben Tre",
      hoursPrefix: "Open every morning:",
      hoursValue: "06:00 - 12:00",
      viewMap: "View Map",
    },
    story: {
      title: "Our Story",
      intro:
        "Over a decade of Ms. Mai tending the same family broth pot, from a humble kitchen corner in 2013 to a beloved morning spot in Ben Tre.",
      timeline: [
        {
          year: "2013",
          title: "Ms. Mai's first family kitchen",
          desc: "Started in a small corner in Ben Tre, where Ms. Mai personally cooked every pot using an old-world Chinese-Vietnamese broth recipe.",
        },
        {
          year: "Every morning",
          title: "Simmering pork marrow bones",
          desc: "Prepared before sunrise and simmered slowly for hours so the broth stays clear and naturally sweet.",
        },
        {
          year: "10+ years",
          title: "Serving local neighbors",
          desc: "Welcoming generations of families, elders, and young diners every morning.",
        },
        {
          year: "Today",
          title: "Fresh look, original taste",
          desc: "A clearer menu and warmer space while staying true to our simple, honest cooking.",
        },
      ],
    },
    kitchenSecrets: {
      title: "Secrets of Our Kitchen",
      freshPledge: {
        badge: "Our Freshness Pledge",
        headline: "100% Fresh Daily Ingredients — Strictly No Frozen Stock",
        desc: "Every early morning, Ms. Mai personally selects fresh pork bones, pork, chicken, shrimp, and squid to be finished the same day. We never use frozen meat or seafood, preserving natural sweetness in every bowl.",
      },
      items: [
        {
          glyph: "湯",
          title: "Fresh bone broth daily",
          desc: "Fresh, never-frozen pork marrow bones simmered for hours with white radish and classic spices for a clean, sweet finish.",
        },
        {
          glyph: "麵",
          title: "Fresh noodles daily",
          desc: "Chewy rice noodles, silky tapioca noodles, golden handmade wheat noodles, and plump wontons.",
        },
        {
          glyph: "蒜",
          title: "House-fried garlic & scallions",
          desc: "Crisped golden every morning so each steaming bowl fills the table with aroma.",
        },
      ],
    },
    signature: {
      title: "Signature Dishes",
      cta: "View Menu →",
      items: [
        {
          plaque: "骨湯粿條",
          title: "Pork Bone Hu Tieu",
          desc: "Dry or in broth, served with tender pork marrow bone and crispy golden garlic.",
          image: "/menu/hutieu.jpg",
        },
        {
          plaque: "祖傳水餃",
          title: "Heritage Dumplings (Sui Cao)",
          desc: "Delicate chewy wrappers filled with seasoned shrimp and pork in clear classic broth.",
          image: "/menu/sui_cao.jpg",
        },
        {
          plaque: "海鮮粿條",
          title: "Seafood Hu Tieu",
          desc: "Fresh shrimp and squid paired with sweet, clear pork bone broth every morning.",
          image: "/menu/hu_tieu_hai_san.jpg",
        },
      ],
    },
    specialties: {
      title: "Two House Favorites",
      intro:
        "The two signature ingredients that define Ngoc Mai's kitchen. Order them with any noodle or separately through our staff.",
      items: [
        {
          plaque: "骨髓大骨",
          title: "Pork Marrow Bone",
          subtitle: "Slow-simmered for rich marrow sweetness",
          desc: "Fresh pork bones selected each morning, blanched cleanly, and simmered slowly until the meat turns tender while keeping the broth crystal clear. Enjoy it inside your bowl or on the side with lime-pepper salt.",
          highlights: [
            "Selected fresh each morning",
            "Naturally tender & sweet",
            "In bowl or on the side",
          ],
          image: "/menu/hutieu.jpg",
        },
        {
          plaque: "手工雲吞",
          title: "Handmade Wontons",
          subtitle: "Folded by hand in old-world Chinese tradition",
          desc: "Each wonton is wrapped by hand in thin golden egg skin around savory shrimp-and-pork filling. Gently poached to float in clear amber broth with fragrant fried shallots.",
          highlights: [
            "Hand-wrapped daily",
            "Fresh shrimp & pork",
            "Thin, springy wrappers",
          ],
          image: "/menu/sui_cao.jpg",
          cropPaperEdge: true,
        },
      ],
    },
    waysToEat: {
      title: "How Locals Enjoy It",
      intro:
        "Classic ways to order if this is your first visit to Hu Tieu Ngoc Mai.",
      items: [
        {
          num: "01",
          title: "Dry noodles + side broth",
          desc: "Blanched noodles tossed in savory house sauce, served alongside a steaming bowl of bone broth.",
        },
        {
          num: "02",
          title: "Classic dumpling soup",
          desc: "Light yet deeply satisfying morning bowl with shrimp-and-pork dumplings and crisp greens.",
        },
        {
          num: "03",
          title: "Banh Canh with pork bone",
          desc: "Silky thick tapioca noodles with slow-braised pork bone, black pepper, and fresh scallions.",
        },
      ],
    },
    reviews: {
      summary: "6 verified Google Maps reviews · Hu Tieu Ngoc Mai",
      viewOnMaps: "View on Google Maps →",
      starOnlyText: "Rated 5 stars on Google Maps.",
      subRatings: "Food 5/5 · Service 5/5 · Atmosphere 5/5",
      relativeTimes: {
        "1y": "1 year ago",
        "2y": "2 years ago",
        "3y": "3 years ago",
        "4y": "4 years ago",
      },
    },
    reviewCta: {
      title: "Leave Us a Review",
      desc: "If you enjoyed your bowl this morning, a quick review on Google means a lot to Ms. Mai and family, helping us serve you even better.",
      button: "Write a Google Review →",
    },
    faqs: {
      title: "Good to Know",
      items: [
        {
          icon: "takeout_dining",
          q: "Takeaway available?",
          a: "Yes. Noodles and broth are packed separately so everything stays fresh and springy.",
        },
        {
          icon: "two_wheeler",
          q: "Motorbike parking",
          a: "Convenient motorbike parking right in front of Alley 56a2 Dong Khoi.",
        },
        {
          icon: "schedule",
          q: "Best time to visit",
          a: "We open at 06:00 daily. Marrow bones and wontons often sell out early on weekends.",
        },
        {
          icon: "support_agent",
          q: "Ordering & requests",
          a: "Browse the menu on your phone and let our staff know (less noodles, no bean sprouts, broth on the side...).",
        },
      ],
    },
    visit: {
      title: "Visit Us",
      addressLine1: "Alley 56a2 Dong Khoi",
      addressLine2: "Phu Tan Ward, Ben Tre City, Vinh Long, Vietnam",
      weekdaysLabel: "Mon - Fri",
      weekdaysHours: "06:00 - 12:00",
      weekendsLabel: "Sat - Sun",
      weekendsHours: "06:00 - 11:00",
      directions: "Get Directions",
      viewMenu: "View Menu",
      mapTitle: "Map to Hu Tieu Ngoc Mai",
    },
    footer: {
      line1: "玉梅 · Hu Tieu Ngoc Mai",
      line2: "Hu Tieu Ngoc Mai · Ben Tre since 2013",
    },
    menu: {
      badge: "MENU",
      title: "Table Menu",
      subtitle:
        "Please browse our dishes and place your order directly with our staff.",
      openStatus: "Open · 06:00 - 12:00",
      holidayFeeLabel: "Holiday service fee in effect:",
      holidayFeeSuffix: "per order.",
      tabs: {
        all: "All",
        dishes: "Signature Dishes",
        noodles: "Noodle Types",
        toppings: "Toppings",
      },
      dishesTitle: "Signature Dishes",
      serveLabels: { dry: "Dry", soup: "Soup" },
      signatureDishes: [
        {
          title: "Pork Bone Hu Tieu",
          desc: "Springy rice noodles with slow-simmered pork marrow bone, bean sprouts, chives, lettuce, and golden garlic.",
          tags: ["Hu tieu", "Marrow bone", "Fried garlic"],
          serveNote: "Dry or in broth",
          serveStyles: ["dry", "soup"],
          image: "/menu/hutieu.jpg",
        },
        {
          title: "Heritage Dumplings (Sui Cao)",
          desc: "Hand-wrapped dumplings with delicate wrappers and plump shrimp-and-pork filling in clear classic broth.",
          tags: ["Dumplings", "Choy sum", "Fried shallots"],
          serveNote: "Family recipe",
          serveStyles: ["soup"],
          image: "/menu/sui_cao.jpg",
          cropPaperEdge: true,
        },
        {
          title: "Seafood Hu Tieu",
          desc: "Fresh shrimp and squid paired with chewy rice noodles and sweet, clear bone broth.",
          tags: ["Hu tieu", "Shrimp", "Squid"],
          serveNote: "Dry or in broth",
          serveStyles: ["dry", "soup"],
          image: "/menu/hu_tieu_hai_san.jpg",
        },
        {
          title: "Banh Canh with Pork Bone",
          desc: "Silky thick tapioca noodles with tender slow-simmered pork bone, scallions, and cracked black pepper.",
          tags: ["Banh canh", "Pork bone", "Black pepper"],
          serveNote: "Hot morning bowl",
          serveStyles: ["soup"],
          image: "/menu/banh_canh.jpg",
        },
        {
          title: "Shredded Chicken Mi Bot",
          desc: "Handmade golden wheat noodles with tender shredded chicken, leafy greens, chives, and crisp garlic.",
          tags: ["Wheat noodles", "Shredded chicken", "Greens"],
          serveNote: "Dry or in broth",
          serveStyles: ["dry", "soup"],
          image: "/menu/mi_bot.jpg",
        },
        {
          title: "Macaroni (Nui) Bone Soup",
          desc: "Soft macaroni in gentle clear bone broth with scallions, cilantro, crispy shallots, and pepper.",
          tags: ["Macaroni", "Pork bone", "Herbs"],
          serveNote: "Great for all ages",
          serveStyles: ["soup"],
          image: "/menu/nui.jpg",
        },
      ],
      noodlesTitle: "Noodle Types",
      noodles: {
        [NoodleType.HuTieu]: {
          name: "Hu Tieu (Rice Noodles)",
          desc: "Chewy translucent rice noodles blanched to order, paired with clear pork bone broth, bean sprouts, chives, lettuce, scallions, pepper, and golden garlic.",
          image: "/menu/hutieu.jpg",
        },
        [NoodleType.BanhCanh]: {
          name: "Banh Canh (Tapioca Noodles)",
          desc: "Smooth thick tapioca noodles in rich clear bone broth with finely chopped scallions, crispy shallots, and aromatic cracked pepper.",
          image: "/menu/banh_canh.jpg",
        },
        [NoodleType.MiGoi]: {
          name: "Mi Goi (Instant Noodles)",
          desc: "Springy curly noodles in steaming Chinese-style bone broth with leafy greens or bean sprouts, scallions, and golden garlic.",
          image: "/menu/mi_goi.jpg",
        },
        [NoodleType.MiBot]: {
          name: "Mi Bot (Handmade Wheat Noodles)",
          desc: "Golden handmade wheat noodles with clear sweet bone broth, choy sum, chives, fresh herbs, and crispy fried garlic.",
          image: "/menu/mi_bot.jpg",
        },
        [NoodleType.MiTuoi]: {
          name: "Mi Tuoi (Fresh Egg Noodles)",
          desc: "Delicate fresh egg noodles quickly blanched for a natural bounce, served in broth or tossed with savory house sauce.",
          image: "/menu/mi_bot.jpg",
        },
        [NoodleType.Nui]: {
          name: "Nui (Macaroni)",
          desc: "Soft, easy-to-digest macaroni in warm clear bone broth topped with scallions, cilantro, fried shallots, and black pepper.",
          image: "/menu/nui.jpg",
        },
      },
      toppingsTitle: "Extra Toppings",
      toppingCategories: {
        [ToppingCategory.Chicken]: "Chicken",
        [ToppingCategory.Pork]: "Pork",
        [ToppingCategory.Seafood]: "Seafood",
        [ToppingCategory.Side]: "Sides",
        [ToppingCategory.Special]: "Specialties",
      },
      toppingNames: {
        "ga-xe": "Shredded Chicken",
        "canh-ga": "Chicken Wing",
        "dui-ga": "Chicken Drumstick",
        "heo-tuoi": "Fresh Pork Slices",
        "duoi-heo": "Pork Tail",
        "long-heo": "Pork Offal",
        "xuong-heo": "Pork Bone",
        tom: "Shrimp",
        muc: "Squid",
        "trung-cut": "Quail Eggs",
        "hoanh-thanh": "Handmade Wontons",
      },
      customNote:
        "Feel free to add extra toppings or ask our staff for less noodles, no bean sprouts, or broth on the side.",
    },
  },
  zh: {
    header: {
      brand: "玉梅粿條",
      subtitle: "檳椥 · 始於 2013",
      about: "關於我們",
      menu: "菜單",
    },
    hero: {
      eyebrow: "檳椥 · 始於 2013 年",
      titleLine1: "傳承",
      titleHighlight: "古早華人風味",
      titleLine2: "暖胃每一碗熱湯",
      subtitle: "清晨細火慢熬大骨高湯，十餘年來始終堅守家傳手藝與淳樸滋味。",
      ctaMenu: "查看菜單",
      ctaStory: "品牌故事",
    },
    marquee: [
      "玉梅 · 大骨湯粿條",
      "祖傳手工水餃",
      "細火慢熬豬骨湯",
      "檳椥始於 2013",
    ],
    quickLocation: {
      address: "檳椥市富新坊同起路 56a2 巷",
      hoursPrefix: "每日晨間營業：",
      hoursValue: "06:00 - 12:00",
      viewMap: "查看地圖",
    },
    story: {
      title: "創立故事",
      intro:
        "十餘年來梅姐始終守著同一口祖傳高湯鍋，從 2013 年的小廚房，走到檳椥在地人熟悉的早晨去處。",
      timeline: [
        {
          year: "2013",
          title: "梅姐最初的家庭小廚房",
          desc: "於檳椥一隅起灶，梅姐親手熬煮每一鍋古早華人家傳高湯。",
        },
        {
          year: "每日清晨",
          title: "慢火熬煮大骨高湯",
          desc: "天未亮便開始備料慢熬數小時，湯頭清澈甘甜不膩口。",
        },
        {
          year: "十餘年",
          title: "陪伴在地街坊早晨",
          desc: "日復一日為長輩、家庭與年輕客人端上一碗熱騰騰的早餐。",
        },
        {
          year: "如今",
          title: "全新風貌，初心不變",
          desc: "升級用餐體驗與清晰菜單，依然保留最初的實在與用心。",
        },
      ],
    },
    kitchenSecrets: {
      title: "廚房秘訣",
      freshPledge: {
        badge: "廚房堅持",
        headline: "100% 每日新鮮食材 — 絕不使用冷凍貨",
        desc: "每天清晨，梅姐皆親自挑選新鮮豬筒骨、豬肉、雞肉、鮮蝦與花枝，當日現煮用完。堅持絕不使用冷凍肉類與海鮮，完整保留每一碗的自然鮮甜。",
      },
      items: [
        {
          glyph: "湯",
          title: "每日現熬新鮮大骨湯",
          desc: "當日新鮮溫體豬筒骨（絕非冷凍）搭配白蘿蔔與傳統香料細燉數小時，清甜溫潤。",
        },
        {
          glyph: "麵",
          title: "每日新鮮麵條",
          desc: "嚴選彈牙粿條、滑嫩粉條、金黃手工麵與飽滿水餃。",
        },
        {
          glyph: "蒜",
          title: "自製金黃蒜酥與青蔥",
          desc: "每日現炸酥香，每一碗上桌即散發誘人古早香氣。",
        },
      ],
    },
    signature: {
      title: "招牌推薦",
      cta: "查看菜單 →",
      items: [
        {
          plaque: "骨湯粿條",
          title: "大骨湯粿條",
          desc: "乾拌或湯煮皆宜，搭配軟嫩豬筒骨與香脆金黃蒜酥。",
          image: "/menu/hutieu.jpg",
        },
        {
          plaque: "祖傳水餃",
          title: "祖傳手工水餃",
          desc: "皮薄微彈，蝦肉內餡飽滿，浸在清澈古早味高湯中。",
          image: "/menu/sui_cao.jpg",
        },
        {
          plaque: "海鮮粿條",
          title: "鮮甜海鮮粿條",
          desc: "鮮蝦與花枝交融清甜大骨湯，開啟清爽滿足的早晨。",
          image: "/menu/hu_tieu_hai_san.jpg",
        },
      ],
    },
    specialties: {
      title: "鎮店雙寶",
      intro: "玉梅廚房最引以為傲的兩款招牌，可搭配任意麵條或向店員單點。",
      items: [
        {
          plaque: "骨髓大骨",
          title: "精選豬筒骨",
          subtitle: "慢火燉煮鎖住骨髓清甜",
          desc: "每日嚴選新鮮豬筒骨，細心焯水後慢熬數小時，肉質軟嫩脫骨、湯頭依舊清澈。可加入粿條享用，或單點搭配檸檬胡椒鹽。",
          highlights: ["每日新鮮挑選", "肉嫩自然甘甜", "可配麵或單點"],
          image: "/menu/hutieu.jpg",
        },
        {
          plaque: "手工雲吞",
          title: "手工鮮肉雲吞",
          subtitle: "遵循華人古法手工包製",
          desc: "以薄韌金黃蛋皮手工包入飽滿蝦肉餡，燙煮後浮於清澈琥珀高湯之中，佐以香酥紅蔥油，香氣撲鼻。",
          highlights: ["每日手工現包", "鮮蝦豬肉內餡", "皮薄彈牙不爛"],
          image: "/menu/sui_cao.jpg",
          cropPaperEdge: true,
        },
      ],
    },
    waysToEat: {
      title: "道地吃法推薦",
      intro: "第一次來訪的客人，推薦試試這三種在地人最愛的搭配。",
      items: [
        {
          num: "01",
          title: "乾拌粿條麵＋清湯",
          desc: "燙得恰到好處的麵條拌上秘製醬汁，另附一碗熱騰騰的大骨清湯。",
        },
        {
          num: "02",
          title: "古早味水餃湯",
          desc: "清爽卻十足滿足的早晨選擇，蝦肉水餃搭配脆嫩菜心。",
        },
        {
          num: "03",
          title: "大骨粉條（Bánh Canh）",
          desc: "滑嫩厚粉條配上慢熬豬大骨，撒上黑胡椒與青蔥最對味。",
        },
      ],
    },
    reviews: {
      summary: "Google 地圖 6 則真實評價 · 玉梅粿條",
      viewOnMaps: "在 Google 地圖查看 →",
      starOnlyText: "於 Google 地圖給予 5 星好評。",
      subRatings: "餐點 5/5 · 服務 5/5 · 環境 5/5",
      relativeTimes: {
        "1y": "1 年前",
        "2y": "2 年前",
        "3y": "3 年前",
        "4y": "4 年前",
      },
    },
    reviewCta: {
      title: "歡迎留下您的評價",
      desc: "若您喜歡今天的這一碗粿條，您的 Google 好評將是梅姐與家人持續用心料理的最大動力。",
      button: "前往 Google 撰寫評價 →",
    },
    faqs: {
      title: "到店小叮嚀",
      items: [
        {
          icon: "takeout_dining",
          q: "提供外帶嗎？",
          a: "有。麵條與熱湯會分開妥善包裝，回家享用依舊保持彈牙口感。",
        },
        {
          icon: "two_wheeler",
          q: "停車資訊",
          a: "同起路 56a2 巷店門前即可方便停放機車。",
        },
        {
          icon: "schedule",
          q: "推薦到訪時間",
          a: "每日 06:00 營業，大骨與手工水餃在週末常提早售完。",
        },
        {
          icon: "support_agent",
          q: "點餐與客製化",
          a: "請在手機瀏覽菜單後直接告知店員（少麵、去豆芽、湯分開等皆可）。",
        },
      ],
    },
    visit: {
      title: "歡迎蒞臨",
      addressLine1: "同起路 56a2 巷",
      addressLine2: "越南永隆省檳椥市富新坊",
      weekdaysLabel: "週一至週五",
      weekdaysHours: "06:00 - 12:00",
      weekendsLabel: "週六至週日",
      weekendsHours: "06:00 - 11:00",
      directions: "查看路線",
      viewMenu: "查看菜單",
      mapTitle: "玉梅粿條地圖",
    },
    footer: {
      line1: "玉梅 · Hủ Tiếu Ngọc Mai",
      line2: "玉梅粿條 · 檳椥始於 2013 年",
    },
    menu: {
      badge: "菜單",
      title: "桌邊菜單",
      subtitle: "請瀏覽以下餐點，並直接向服務人員點餐。",
      openStatus: "營業中 · 06:00 - 12:00",
      holidayFeeLabel: "節日服務費適用中：",
      holidayFeeSuffix: "（每筆訂單）。",
      tabs: {
        all: "全部",
        dishes: "店內招牌",
        noodles: "各式麵條",
        toppings: "加料配菜",
      },
      dishesTitle: "店內招牌",
      serveLabels: { dry: "乾拌", soup: "湯煮" },
      signatureDishes: [
        {
          title: "大骨湯粿條",
          desc: "彈牙米粿條搭配慢熬軟嫩豬筒骨、豆芽韭菜、生菜與金黃蒜酥。",
          tags: ["粿條", "豬筒骨", "金黃蒜酥"],
          serveNote: "乾拌或湯煮",
          serveStyles: ["dry", "soup"],
          image: "/menu/hutieu.jpg",
        },
        {
          title: "祖傳手工水餃",
          desc: "皮薄微彈的手工水餃，飽滿蝦肉餡浸於清澈甘甜的古早味高湯。",
          tags: ["水餃", "菜心", "紅蔥酥"],
          serveNote: "家傳配方",
          serveStyles: ["soup"],
          image: "/menu/sui_cao.jpg",
          cropPaperEdge: true,
        },
        {
          title: "鮮甜海鮮粿條",
          desc: "鮮蝦與花枝搭配滑彈粿條與清甜大骨高湯。",
          tags: ["粿條", "鮮蝦", "花枝"],
          serveNote: "乾拌或湯煮",
          serveStyles: ["dry", "soup"],
          image: "/menu/hu_tieu_hai_san.jpg",
        },
        {
          title: "大骨粉條（Bánh Canh）",
          desc: "滑嫩厚粉條搭配慢火豬大骨、蔥花與現磨黑胡椒。",
          tags: ["粉條", "豬大骨", "黑胡椒"],
          serveNote: "晨間熱湯",
          serveStyles: ["soup"],
          image: "/menu/banh_canh.jpg",
        },
        {
          title: "手撕雞手工麵",
          desc: "金黃手工麵條佐鮮嫩手撕雞、菜心、韭菜與酥脆蒜末。",
          tags: ["手工麵", "手撕雞", "菜心"],
          serveNote: "乾拌或湯煮",
          serveStyles: ["dry", "soup"],
          image: "/menu/mi_bot.jpg",
        },
        {
          title: "大骨通心粉（Nui）",
          desc: "軟嫩好消化的通心粉配上清澈大骨湯、蔥花香菜與胡椒。",
          tags: ["通心粉", "豬大骨", "蔥花香菜"],
          serveNote: "老少咸宜",
          serveStyles: ["soup"],
          image: "/menu/nui.jpg",
        },
      ],
      noodlesTitle: "各式麵條",
      noodles: {
        [NoodleType.HuTieu]: {
          name: "粿條（Hủ tiếu）",
          desc: "現燙彈牙米粿條，搭配清澈甘甜豬筒骨高湯、豆芽、韭菜、生菜、蔥花、胡椒與金黃蒜酥。",
          image: "/menu/hutieu.jpg",
        },
        [NoodleType.BanhCanh]: {
          name: "粉條（Bánh canh）",
          desc: "晶瑩滑嫩的木薯粉條，配上濃郁清甜大骨高湯、細蔥花、紅蔥酥與黑胡椒。",
          image: "/menu/banh_canh.jpg",
        },
        [NoodleType.MiGoi]: {
          name: "泡麵（Mì gói）",
          desc: "Q 彈捲麵浸入熱騰騰華式大骨高湯，搭配青菜或豆芽、蔥花與香脆蒜酥。",
          image: "/menu/mi_goi.jpg",
        },
        [NoodleType.MiBot]: {
          name: "手工麵（Mì bột）",
          desc: "金黃手工麵條口感柔韌，搭配清甜高湯、菜心、韭菜、香草與蒜酥。",
          image: "/menu/mi_bot.jpg",
        },
        [NoodleType.MiTuoi]: {
          name: "鮮蛋麵（Mì tươi）",
          desc: "細嫩鮮蛋麵快火燙熟保有自然彈性，可選熱湯或秘製乾拌醬。",
          image: "/menu/mi_bot.jpg",
        },
        [NoodleType.Nui]: {
          name: "通心粉（Nui）",
          desc: "軟嫩順口好消化，淋上清澈大骨高湯，點綴蔥花、香菜、紅蔥酥與胡椒。",
          image: "/menu/nui.jpg",
        },
      },
      toppingsTitle: "加料配菜（Topping）",
      toppingCategories: {
        [ToppingCategory.Chicken]: "雞肉",
        [ToppingCategory.Pork]: "豬肉",
        [ToppingCategory.Seafood]: "海鮮",
        [ToppingCategory.Side]: "配菜",
        [ToppingCategory.Special]: "特色手工",
      },
      toppingNames: {
        "ga-xe": "手撕雞肉",
        "canh-ga": "雞翅",
        "dui-ga": "雞腿",
        "heo-tuoi": "鮮嫩豬肉片",
        "duoi-heo": "豬尾",
        "long-heo": "豬內臟",
        "xuong-heo": "豬大骨",
        tom: "鮮蝦",
        muc: "花枝",
        "trung-cut": "鵪鶉蛋",
        "hoanh-thanh": "手工雲吞",
      },
      customNote:
        "歡迎自由加料，或直接告知店員少麵、去豆芽、湯另放等客製需求。",
    },
  },
};
