import { mapGuides } from "./mapGuides";
// Topic registry for Han Market long-tail content pages.
// Each topic carries parallel Vietnamese (default) and English content so the
// two language editions stay in sync for hreflang and internal linking.
// Slugs intentionally differ per language; the language-pair helper maps them.

export type TopicGroupId =
  | "market"
  | "shopping"
  | "food"
  | "transport"
  | "nearby"
  | "routes";

export interface TopicSection {
  id: string;
  title: string;
  body: string;
  bullets?: string[];
  paragraphs?: string[];
  stops?: { title: string; body: string }[];
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  updated: string;
  sections: TopicSection[];
  faq: TopicFaq[];
}

export interface Topic {
  id: string;
  group: TopicGroupId;
  slug: { vi: string; en: string };
  related: string[];
  vi: TopicContent;
  en: TopicContent;
}

export const TOPIC_GROUPS: Record<TopicGroupId, { vi: string; en: string; order: number }> = {
  market: { vi: "Đến Chợ Hàn", en: "Visiting Han Market", order: 1 },
  shopping: { vi: "Mua sắm & quà", en: "Shopping & souvenirs", order: 2 },
  food: { vi: "Ăn uống quanh chợ", en: "Food & coffee nearby", order: 3 },
  transport: { vi: "Đường đi & di chuyển", en: "Getting here & transport", order: 4 },
  nearby: { vi: "So sánh & lân cận", en: "Nearby comparisons", order: 5 },
  routes: { vi: "Lộ trình tham quan", en: "Visitor routes", order: 6 },
};

export const TOPICS: Topic[] = [
  ...mapGuides,
  {
    id: "opening-hours",
    group: "market",
    slug: { vi: "gio-mo-cua", en: "opening-hours" },
    related: ["entrances-and-layout", "getting-here", "what-to-buy"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Giờ mở cửa Chợ Hàn Đà Nẵng: tham khảo & lưu ý",
      metaDescription:
        "Chợ Hàn ghi giờ tham khảo 06:00–19:00 theo cổng du lịch thành phố. Kiểm tra từng quầy, lịch lễ và thời điểm nên đến trước chuyến đi.",
      h1: "Giờ mở cửa Chợ Hàn: tham khảo và lưu ý",
      lead: "Giờ hoạt động của Chợ Hàn thay đổi theo quầy và mùa. Dưới đây là khung giờ tham khảo, thời điểm nên đến và những điểm cần xác nhận trước khi đi.",
      sections: [
        {
          id: "khung-gio",
          title: "Khung giờ tham khảo",
          body: "Cổng du lịch thành phố Đà Nẵng ghi Chợ Hàn hoạt động <strong>06:00–19:00 hằng ngày</strong> trong bài viết ngày 09/10/2023. Đây là giờ tham khảo từ nguồn đã công bố, không bảo đảm mọi quầy đều mở suốt khung giờ này. Các gian hàng thực phẩm, vải và đồ khô thường mở sớm, trong khi một số quầy lưu niệm có thể mở muộn hơn và đóng trước 19:00.",
        },
        {
          id: "nen-den-luc-nao",
          title: "Nên đến lúc nào?",
          body: "Đi <strong>buổi sáng</strong> nếu bạn muốn xem hàng tươi, đồ khô và không khí buôn bán nhộn nhịp nhất. Đến <strong>đầu giờ chiều</strong> thường thuận tiện hơn để so sánh giá và tránh đông đúc nhất. Tránh xếp lịch đến sát 19:00 nếu bạn cần mua món cụ thể, vì nhiều quầy đã bắt đầu dọn.",
          bullets: [
            "06:00–09:00: hàng tươi và buổi sáng nhộn nhịp",
            "09:00–15:00: mua sắm ổn định, dễ so sánh",
            "15:00–19:00: bớt đông nhưng một số quầy đóng sớm",
          ],
        },
        {
          id: "le-va-thay-doi",
          title: "Lễ, tết và thay đổi",
          body: "Vào các dịp lễ lớn, giờ mở cửa có thể khác so với ngày thường. Không nên giả định chợ mở muộn vào ban đêm: khung giờ tham khảo kết thúc lúc 19:00. Kiểm tra biển thông báo tại chợ hoặc hỏi ban quản lý trước chuyến đi quan trọng.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn mở cửa mấy giờ và đóng cửa mấy giờ?",
          a: "Nguồn du lịch thành phố ghi 06:00–19:00 hằng ngày. Đây là giờ tham khảo; từng quầy và lịch lễ có thể khác. Kiểm tra thông báo hiện hành trước khi đến sát giờ mở hoặc đóng cửa.",
        },
        {
          q: "Chợ Hàn có phải chợ đêm không?",
          a: "Không. Khung giờ tham khảo kết thúc lúc 19:00, nên đây không phải chợ đêm. Nếu muốn chợ đêm, hãy tìm các khu chợ đêm riêng biệt quanh Đà Nẵng và xác nhận giờ với từng địa điểm.",
        },
        {
          q: "Quầy nào mở sớm nhất?",
          a: "Các gian hàng thực phẩm, rau củ và đồ khô thường mở từ sáng sớm, đôi khi trước 06:00. Quầy lưu niệm và một số quầy quần áo có thể mở muộn hơn. Hãy hỏi trực tiếp tại chợ để biết quầy cụ thể.",
        },
        {
          q: "Có nên đi sát 19:00 không?",
          a: "Nên đến sớm hơn nếu bạn cần mua món quan trọng. Nhiều quầy bắt đầu dọn trước 19:00, nhất là vào cuối tuần hoặc sau lễ.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Han Market Da Nang Opening Hours: Reference & Tips",
      metaDescription:
        "Han Market lists 06:00–19:00 as reference hours via Da Nang tourism. Check individual stalls, holidays and the best time to visit before you go.",
      h1: "Han Market opening hours: reference and tips",
      lead: "Han Market’s activity shifts by stall and season. Here is the reference time frame, the best window to visit, and what to confirm before you rely on a specific hour.",
      sections: [
        {
          id: "reference",
          title: "Reference time frame",
          body: "Da Nang’s city tourism portal lists Han Market as open <strong>06:00–19:00 daily</strong> in its article dated 9 October 2023. Treat this as a published planning reference, not a guarantee that every stall keeps those hours. Fresh-food, fabric and dry-goods stalls usually open early, while some souvenir stalls may open later and close before 19:00.",
        },
        {
          id: "when",
          title: "When should you go?",
          body: "Visit in the <strong>morning</strong> for fresh produce and the liveliest trading atmosphere. Arriving in the <strong>early afternoon</strong> is often easier for comparing prices and avoiding the peak crush. Avoid scheduling a specific purchase right at 19:00, as many stalls begin packing up.",
          bullets: [
            "06:00–09:00: fresh goods and a busy morning",
            "09:00–15:00: steady shopping, easy to compare",
            "15:00–19:00: quieter, but some stalls close early",
          ],
        },
        {
          id: "holidays",
          title: "Holidays and changes",
          body: "During major holidays, hours can differ from normal days. Do not assume the market stays open late at night: the reference window ends at 19:00. Check notices at the market or ask management before a time-sensitive visit.",
        },
      ],
      faq: [
        {
          q: "What time does Han Market open and close?",
          a: "The tourism portal lists 06:00–19:00 daily. These are reference hours; individual stalls and holiday schedules may differ. Check current notices if arriving near opening or closing time.",
        },
        {
          q: "Is Han Market a night market?",
          a: "No. The reference hours end at 19:00, so it is not a night market. For a night market experience, look at Da Nang’s dedicated night-market areas and confirm their hours separately.",
        },
        {
          q: "Which stalls open earliest?",
          a: "Fresh-food, produce and dry-goods stalls usually open early, sometimes before 06:00. Souvenir and some clothing stalls may open later. Ask at the market for a specific stall.",
        },
        {
          q: "Should I arrive right at 19:00?",
          a: "Arrive earlier if you need a specific item. Many stalls start packing up before 19:00, especially after a holiday or on weekends.",
        },
      ],
    },
  },
  {
    id: "what-to-buy",
    group: "shopping",
    slug: { vi: "nen-mua-gi", en: "what-to-buy" },
    related: ["ao-dai-shopping", "opening-hours", "han-market-vs-con-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Nên mua gì ở Chợ Hàn Đà Nẵng: gợi ý quà & đồ khô",
      metaDescription:
        "Gợi ý mua sắm tại Chợ Hàn: đồ khô, gia vị, vải, áo dài, quà lưu niệm. Hỏi giá, kiểm tra hải quan và không ngại so sánh trước khi mua.",
      h1: "Nên mua gì ở Chợ Hàn?",
      lead: "Chợ Hàn tập trung hàng thiết yếu, vải, gia vị và đồ lưu niệm. Dưới đây là những nhóm hàng phổ biến và cách hỏi giá để mua đúng.",
      sections: [
        {
          id: "nhom-hang",
          title: "Các nhóm hàng phổ biến",
          body: "Cổng du lịch thành phố giới thiệu các mặt hàng như đồ khô, gia vị, vải vóc, quần áo và giày dép. Vị trí quầy và hàng có sẵn thay đổi theo ngày, nên dùng biển chỉ dẫn thực tế khi đến.",
          bullets: [
            "Đồ khô & gia vị: hỏi thành phần, hạn dùng, cách bảo quản",
            "Vải & quần áo: kiểm tra kích cỡ, chất liệu, đường may",
            "Quà lưu niệm: so sánh vài quầy trước khi chọn",
          ],
        },
        {
          id: "hoi-gia",
          title: "Cách hỏi giá và so sánh",
          body: "Hỏi <strong>tổng giá bằng đồng Việt Nam</strong>, đơn vị tính và số lượng trước khi đồng ý. Trao đổi lịch sự; bạn có thể từ chối nếu chưa phù hợp. Kiểm tra lại con số khi thanh toán để tránh nhầm.",
        },
        {
          id: "hai-quan",
          title: "Lưu ý hải quan khi mang về",
          body: "Nếu mua thực phẩm khô mang về nước ngoài, hãy kiểm tra quy định hải quan nơi đến trước khi mua. Một số mặt hàng có giới hạn hoặc cần khai báo. Giữ hóa đơn và bao bì gốc nếu cần trình khi xuất cảnh.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn có gì đáng mua làm quà?",
          a: "Các mặt hàng thường gặp gồm đồ khô, gia vị, vải, áo dài may sẵn và quà lưu niệm nhỏ. So sánh vài quầy và hỏi rõ nguồn gốc trước khi mua.",
        },
        {
          q: "Có nên mặc cả không?",
          a: "Tại các quầy lưu niệm và một số hàng thủ công, việc hỏi giá và so sánh là bình thường. Hãy trao đổi lịch sự và chỉ mua khi giá đã rõ.",
        },
        {
          q: "Mua đồ khô mang về nước ngoài có được không?",
          a: "Tùy quy định hải quan nơi đến. Kiểm tra trước khi mua, giữ bao bì gốc và hóa đơn, và khai báo nếu được yêu cầu.",
        },
        {
          q: "Làm sao tránh nhầm giá?",
          a: "Hỏi tổng số tiền bằng đồng Việt Nam, đơn vị tính và số lượng, rồi xác nhận lại khi thanh toán. Ghi lại con số nếu cần.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "What to Buy at Han Market Da Nang: Souvenirs & Dry Goods",
      metaDescription:
        "Shopping ideas at Han Market: dry goods, spices, fabrics, ao dai and souvenirs. Ask prices clearly and check customs before taking food home.",
      h1: "What to buy at Han Market?",
      lead: "Han Market concentrates everyday goods, fabrics, spices and souvenirs. Here are the common categories and how to ask prices so you buy with confidence.",
      sections: [
        {
          id: "categories",
          title: "Common product groups",
          body: "The city tourism portal describes essentials, clothing, shoes, spices, dry goods and fabrics. Stall locations and stock vary day to day, so follow the signs you find on arrival.",
          bullets: [
            "Dry goods & spices: ask ingredients, expiry, storage",
            "Fabrics & clothing: check size, material, stitching",
            "Souvenirs: compare a few stalls before choosing",
          ],
        },
        {
          id: "prices",
          title: "How to ask and compare prices",
          body: "Ask for the <strong>total price in Vietnamese dong</strong>, the unit and the quantity before agreeing. Bargain politely where appropriate, and walk away if unsure. Re-confirm the figure when you pay to avoid mistakes.",
        },
        {
          id: "customs",
          title: "Customs when taking food home",
          body: "If you buy dried food to bring abroad, check your destination’s customs rules before purchasing. Some items are restricted or must be declared. Keep the receipt and original packaging in case you need to show them at exit.",
        },
      ],
      faq: [
        {
          q: "What is worth buying as a gift at Han Market?",
          a: "Common choices include dried goods, spices, fabrics, ready-made ao dai and small souvenirs. Compare a few stalls and ask about origin before buying.",
        },
        {
          q: "Should I bargain?",
          a: "At souvenir and some handicraft stalls, asking prices and comparing is normal. Negotiate politely and only buy once the price is clear.",
        },
        {
          q: "Can I take dried food abroad?",
          a: "It depends on your destination’s customs rules. Check before buying, keep original packaging and receipts, and declare if required.",
        },
        {
          q: "How do I avoid price confusion?",
          a: "Ask for the total in Vietnamese dong, the unit and quantity, then confirm again at payment. Note the figure if needed.",
        },
      ],
    },
  },
  {
    id: "getting-here",
    group: "transport",
    slug: { vi: "duong-den-cho-han", en: "getting-here" },
    related: ["entrances-and-layout", "opening-hours", "what-to-buy"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Đường đến Chợ Hàn Đà Nẵng: taxi, đi bộ & xe buýt",
      metaDescription:
        "Địa chỉ Chợ Hàn: 119 Trần Phú, Hải Châu. Hướng dẫn đi taxi, ứng dụng, đi bộ, xe buýt và gửi xe máy từ sân bay, ga tàu.",
      h1: "Đường đến Chợ Hàn như thế nào?",
      lead: "Chợ Hàn nằm ở trung tâm quận Hải Châu, gần sông Hàn. Dưới đây là các cách di chuyển và lưu ý gửi xe khi đến chợ.",
      sections: [
        {
          id: "dia-chi",
          title: "Địa chỉ và vị trí",
          body: "Địa chỉ: <strong>119 Trần Phú, Hải Châu, Đà Nẵng</strong>. Chợ nằm gần cầu Trần Thị Lý và bờ sông Hàn, dễ kết nối với các điểm trung tâm khác. Dùng vị trí điểm chợ trên bản đồ, rồi theo biển chỉ dẫn và luồng giao thông để chọn lối vào.",
        },
        {
          id: "cach-di",
          title: "Các cách di chuyển",
          body: "Taxi hoặc xe đặt qua ứng dụng là lựa chọn trực tiếp: nhập “Chợ Hàn, 119 Trần Phú” và xác nhận điểm trả khách. Đi bộ phù hợp nếu bạn ở khu vực trung tâm; xe buýt cần tra tuyến và điểm dừng đang hoạt động qua nhà vận hành.",
          bullets: [
            "Taxi/ứng dụng: xác nhận điểm trả khách và giá",
            "Đi bộ: lập tuyến từ khách sạn, chú ý sang đường",
            "Xe buýt: hỏi tuyến và điểm dừng hiện hành",
          ],
        },
        {
          id: "tu-san-bay-ga",
          title: "Từ sân bay và ga tàu",
          body: "Từ sân bay quốc tế Đà Nẵng, chợ cách khoảng 30–40 phút tùy đường và giờ cao điểm. Từ ga Đà Nẵng, thời gian thường ngắn hơn, khoảng 10–15 phút bằng taxi hoặc ứng dụng. Hỏi giá và thời gian trong ứng dụng hoặc với tài xế trước khi lên xe.",
        },
        {
          id: "gui-xe",
          title: "Gửi xe máy",
          body: "Tuân thủ biển cấm dừng, một chiều và hướng dẫn tại chỗ. Hỏi nơi giữ xe được phép, giá và giờ lấy xe trước khi gửi. Cẩm nang chưa xác minh mức giá cố định hay chỗ giữ xe được bảo đảm.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn ở đâu và đi như thế nào?",
          a: "Chợ Hàn ở 119 Trần Phú, Hải Châu, gần sông Hàn. Dùng bản đồ chỉ đường đến điểm chợ, rồi theo biển chỉ dẫn tại chỗ để vào chợ.",
        },
        {
          q: "Từ sân bay Đà Nẵng đi Chợ Hàn mất bao lâu?",
          a: "Khoảng 30–40 phút tùy đường và giờ cao điểm. Kiểm tra thời gian trong ứng dụng hoặc với tài xế trước khi đi.",
        },
        {
          q: "Có chỗ gửi xe máy không?",
          a: "Hỏi ban quản lý hoặc người giữ xe về nơi được phép, giá và giờ lấy xe. Cẩm nang chưa xác minh chỗ giữ xe được bảo đảm.",
        },
        {
          q: "Đi bộ từ trung tâm có tiện không?",
          a: "Nếu bạn ở khu vực quanh sông Hàn hoặc phố đi bộ, đi bộ rất thuận tiện. Lập tuyến từ vị trí thực tế và chú ý sang đường.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Getting to Han Market Da Nang: Taxi, Walk & Bus",
      metaDescription:
        "Han Market address: 119 Tran Phu, Hai Chau. Directions by taxi, app, walking, bus and motorbike parking from the airport and train station.",
      h1: "How do you get to Han Market?",
      lead: "Han Market sits in central Hai Chau, near the Han River. Here are the ways to travel there and notes on parking when you arrive.",
      sections: [
        {
          id: "address",
          title: "Address and location",
          body: "Address: <strong>119 Tran Phu, Hai Chau, Da Nang</strong>. The market is near Tran Thi Ly Bridge and the Han River, connecting easily to other central sights. Use the market pin on the map, then follow local signs and traffic flow to choose an entrance.",
        },
        {
          id: "ways",
          title: "Ways to travel",
          body: "A taxi or app-based ride is the direct choice: enter “Han Market, 119 Tran Phu” and confirm a legal drop-off. Walking works if you are staying centrally; for buses, check current routes and stops with the operator.",
          bullets: [
            "Taxi/app: confirm drop-off point and fare",
            "Walking: route from your hotel, mind crossings",
            "Bus: ask for active routes and stops",
          ],
        },
        {
          id: "airport-station",
          title: "From the airport and train station",
          body: "From Da Nang International Airport, the market is roughly a 30–40 minute ride depending on route and peak hours. From Da Nang train station it is usually shorter, about 10–15 minutes by taxi or app. Check the fare and time in the app or with the driver before boarding.",
        },
        {
          id: "parking",
          title: "Motorbike parking",
          body: "Follow no-stopping signs, one-way rules and local directions. Ask where parking is permitted, the charge and collection hours before leaving a vehicle. This guide has not verified a fixed price or guaranteed parking space.",
        },
      ],
      faq: [
        {
          q: "Where is Han Market and how do I get there?",
          a: "Han Market is at 119 Tran Phu, Hai Chau, near the Han River. Use map directions to the market pin, then follow on-site signs to an entrance.",
        },
        {
          q: "How long from Da Nang airport to Han Market?",
          a: "About 30–40 minutes depending on route and peak hours. Confirm the time in the app or with the driver before you travel.",
        },
        {
          q: "Is there motorbike parking?",
          a: "Ask market management or the attendant about permitted areas, charges and collection times. This guide has not verified guaranteed parking.",
        },
        {
          q: "Is walking from the centre convenient?",
          a: "If you are around the Han River or the pedestrian area, walking is very convenient. Plan from your actual starting point and mind crossings.",
        },
      ],
    },
  },
  {
    id: "entrances-and-layout",
    group: "market",
    slug: { vi: "cua-vao-va-mat-bang", en: "entrances-and-layout" },
    related: ["opening-hours", "getting-here", "what-to-buy"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Cửa vào và mặt bằng Chợ Hàn: đi lối nào, mua gì ở đâu",
      metaDescription:
        "Chợ Hàn có nhiều lối vào quanh đường Trần Phú và Bạch Đằng. Gợi ý mặt bằng theo nhóm hàng và cách tìm quầy nhanh.",
      h1: "Cửa vào và mặt bằng Chợ Hàn",
      lead: "Chợ Hàn không có một lối chính duy nhất; các mặt tiền hướng ra nhiều tuyến đường. Dưới đây là cách chọn lối vào và định hướng theo nhóm hàng.",
      sections: [
        {
          id: "cua-vao",
          title: "Các lối vào",
          body: "Chợ Hàn tiếp giáp nhiều tuyến đường, trong đó mặt tiền chính hướng ra <strong>Trần Phú</strong> và phía bên kia giáp <strong>Bạch Đằng</strong> gần sông. Mỗi lối vào dẫn vào khu vực hàng khác nhau, nên chọn lối gần nhất với món bạn cần.",
          bullets: [
            "Mặt tiền Trần Phú: tiếp cận trung tâm chợ",
            "Phía Bạch Đằng: gần sông, thuận đi bộ từ bờ kè",
            "Các ngõ nhỏ: nối các khu vực trong chợ",
          ],
        },
        {
          id: "mat-bang",
          title: "Mặt bằng theo nhóm hàng",
          body: "Vị trí quầy thay đổi theo ngày và từng đợt bố trí. Quầy thực phẩm, rau củ thường tập trung một khu; vải, quần áo và lưu niệm nằm ở các dãy khác. Dùng biển chỉ dẫn tại chợ để định hướng thay vì tin vào một sơ đồ cố định.",
        },
        {
          id: "dinh-huong",
          title: "Mẹo định hướng nhanh",
          body: "Đi chậm, hỏi người bán hoặc bảo vệ nếu cần tìm quầy cụ thể. Nếu mang theo trẻ nhỏ hoặc xe đẩy, hãy chọn lối rộng và tránh giờ cao điểm để di chuyển dễ hơn.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn có cửa chính ở đâu?",
          a: "Chợ tiếp giáp nhiều đường; mặt tiền Trần Phú là hướng phổ biến, còn phía Bạch Đằng thuận đi bộ từ bờ sông. Không có một “cửa chính” duy nhất.",
        },
        {
          q: "Tìm quầy cụ thể như thế nào?",
          a: "Dùng biển chỉ dẫn tại chợ và hỏi người bán hoặc bảo vệ. Vị trí quầy thay đổi, nên đừng tin hoàn toàn vào sơ đồ cũ.",
        },
        {
          q: "Có dễ đi với xe đẩy hoặc trẻ nhỏ không?",
          a: "Chọn lối rộng, tránh giờ cao điểm và hỏi ban quản lý về lối đi thuận tiện. Cẩm nang chưa xác minh đường tiếp cận xuyên suốt.",
        },
        {
          q: "Chợ mấy tầng?",
          a: "Chợ Hàn chủ yếu là không gian một tầng với các dãy quầy; một số khu vực có gác lửng. Kiểm tra tại chợ vì bố trí có thể thay đổi.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Han Market Entrances & Layout: Which Door, Where to Shop",
      metaDescription:
        "Han Market has several entrances around Tran Phu and Bach Dang. A layout guide by product group and tips to find stalls quickly.",
      h1: "Han Market entrances and layout",
      lead: "Han Market has no single main door; its fronts face several streets. Here is how to pick an entrance and orient by product group.",
      sections: [
        {
          id: "entrances",
          title: "The entrances",
          body: "The market borders several streets, with the main frontage along <strong>Tran Phu</strong> and the opposite side meeting <strong>Bach Dang</strong> near the river. Each entrance leads into a different product area, so choose the one closest to what you need.",
          bullets: [
            "Tran Phu front: into the market core",
            "Bach Dang side: by the river, easy on foot from the embankment",
            "Small alleys: link internal sections",
          ],
        },
        {
          id: "layout",
          title: "Layout by product group",
          body: "Stall positions shift by day and each rearrangement. Fresh-food and produce stalls usually cluster in one zone; fabrics, clothing and souvenirs sit in other rows. Use the on-site signs to orient rather than relying on a fixed map.",
        },
        {
          id: "orient",
          title: "Quick orientation tips",
          body: "Move slowly and ask a vendor or guard if you need a specific stall. If you have a stroller or small children, pick the wider entrance and avoid peak hours for easier movement.",
        },
      ],
      faq: [
        {
          q: "Where is the main entrance to Han Market?",
          a: "The market borders many streets; the Tran Phu front is common, while the Bach Dang side is handy on foot from the river. There is no single “main” door.",
        },
        {
          q: "How do I find a specific stall?",
          a: "Use the signs inside and ask vendors or guards. Stall positions change, so do not fully trust an old map.",
        },
        {
          q: "Is it easy with a stroller or small children?",
          a: "Pick a wide entrance, avoid peak hours and ask management about a convenient route. This guide has not verified a continuous accessible path.",
        },
        {
          q: "How many floors does the market have?",
          a: "Han Market is mostly a single-level space with rows of stalls; some areas have a mezzanine. Check on site as the arrangement can change.",
        },
      ],
    },
  },
  {
    id: "ao-dai-shopping",
    group: "shopping",
    slug: { vi: "mua-ao-dai", en: "ao-dai-shopping" },
    related: ["what-to-buy", "entrances-and-layout", "opening-hours"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Mua và may áo dài ở Chợ Hàn: chất liệu, giá & lưu ý",
      metaDescription:
        "Gợi ý chọn vải, may áo dài tại Chợ Hàn: thống nhất giá, thời gian giao, sửa và kiểm tra chất liệu trước khi thanh toán.",
      h1: "Mua và may áo dài ở Chợ Hàn",
      lead: "Chợ Hàn là nơi tìm vải và dịch vụ may áo dài, từ may sẵn đến đặt theo đo. Dưới đây là cách thống nhất điều kiện trước khi thanh toán.",
      sections: [
        {
          id: "lua-vai",
          title: "Chọn vải và kiểu",
          body: "Hỏi kỹ <strong>chất liệu, độ rủ và họa tiết</strong> trước khi chọn. Vải lụa, gấm và vải phối màu đều có sẵn tùy đợt. So sánh vài quầy để thấy sự khác biệt về độ dày và giá.",
        },
        {
          id: "may-do",
          title: "May theo số đo",
          body: "Nếu đặt may, hãy thống nhất bằng văn bản: giá, thời gian giao, số lần thử và chính sách sửa. Hỏi rõ ai chịu chi phí nếu cần chỉnh sửa ngoài dự kiến.",
          bullets: [
            "Thống nhất giá và tiền cọc",
            "Ghi rõ thời gian giao",
            "Hỏi chính sách sửa sau giao",
          ],
        },
        {
          id: "luu-y",
          title: "Lưu ý trước khi thanh toán",
          body: "Kiểm tra đường may, cúc và độ vừa trước khi nhận. Nếu mang về nước ngoài, hỏi quy định hải quan với hàng may mặc. Giữ biên lai để tiện theo dõi.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn có may áo dài không?",
          a: "Có, chợ có các quầy vải và dịch vụ may, từ may sẵn đến đặt theo số đo. Hỏi rõ từng điều kiện trước khi đặt.",
        },
        {
          q: "Giá may áo dài khoảng bao nhiêu?",
          a: "Giá thay đổi theo vải và độ cầu kỳ. Cẩm nang không công bố mức giá cố định; hãy hỏi tổng chi phí bằng đồng Việt Nam trước khi đồng ý.",
        },
        {
          q: "Cần bao lâu để may xong?",
          a: "Thời gian giao khác nhau tùy đơn. Thống nhất bằng văn bản và hỏi chính sách sửa trước khi thanh toán.",
        },
        {
          q: "Mua vải mang về nước ngoài có bị hạn chế không?",
          a: "Thường không với vải chưa may, nhưng hãy kiểm tra quy định hải quan nơi đến nếu mang số lượng lớn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Ao Dai Shopping at Han Market: Fabric, Tailoring & Tips",
      metaDescription:
        "Choosing fabric and tailoring ao dai at Han Market: agree price, collection time, alterations and check material before paying.",
      h1: "Buying and tailoring ao dai at Han Market",
      lead: "Han Market is a place to find fabric and ao dai services, from ready-made to made-to-measure. Here is how to agree terms before you pay.",
      sections: [
        {
          id: "fabric",
          title: "Choosing fabric and style",
          body: "Ask clearly about <strong>material, drape and pattern</strong> before choosing. Silk, brocade and mixed-colour fabrics are available in varying batches. Compare a few stalls to see differences in weight and price.",
        },
        {
          id: "tailoring",
          title: "Made-to-measure",
          body: "If you order tailoring, agree in writing: price, collection time, number of fittings and alteration policy. Ask who covers cost if unexpected adjustments are needed.",
          bullets: [
            "Agree the price and deposit",
            "Note the collection time clearly",
            "Ask about post-delivery alterations",
          ],
        },
        {
          id: "before-pay",
          title: "Before you pay",
          body: "Check stitching, buttons and fit before accepting. If taking clothing abroad, ask about customs rules for garments. Keep the receipt for reference.",
        },
      ],
      faq: [
        {
          q: "Does Han Market tailor ao dai?",
          a: "Yes, the market has fabric stalls and tailoring services, from ready-made to made-to-measure. Clarify each term before ordering.",
        },
        {
          q: "How much does an ao dai cost?",
          a: "Price varies by fabric and complexity. This guide does not publish a fixed rate; ask the total in Vietnamese dong before agreeing.",
        },
        {
          q: "How long does tailoring take?",
          a: "Collection time differs per order. Agree it in writing and ask about the alteration policy before paying.",
        },
        {
          q: "Are there customs limits on fabric abroad?",
          a: "Unsewn fabric is usually fine, but check your destination’s rules if you carry large quantities.",
        },
      ],
    },
  },
  {
    id: "what-to-eat",
    group: "food",
    slug: { vi: "an-gi-trong-cho", en: "what-to-eat" },
    related: ["coffee-near-han-market", "lunch-near-han-market", "opening-hours"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Ăn gì trong Chợ Hàn: món địa phương & lưu ý",
      metaDescription:
        "Gợi ý món ăn trong Chợ Hàn: bánh, chè, trái cây và đồ ăn nhanh địa phương. Kiểm tra vệ sinh và hỏi giá trước khi dùng.",
      h1: "Ăn gì trong Chợ Hàn?",
      lead: "Bên trong Chợ Hàn có các quầy ăn uống địa phương, từ bánh, chè đến trái cây và đồ ăn nhanh. Dưới đây là gợi ý và lưu ý an toàn.",
      sections: [
        {
          id: "mon-pho-bien",
          title: "Các món thường gặp",
          body: "Khu ẩm thực trong chợ thường có bánh địa phương, chè, trái cây theo mùa và một số món ăn nhanh. Món cụ thể thay đổi theo ngày, nên hỏi người bán món nào đang bán.",
          bullets: [
            "Bánh và chè: hỏi thành phần đường, đậu",
            "Trái cây: chọn mùa, kiểm tra độ chín",
            "Đồ ăn nhanh: hỏi giá và thời gian phục vụ",
          ],
        },
        {
          id: "ve-sinh",
          title: "Lưu ý vệ sinh",
          body: "Chọn quầy sạch sẽ, đông khách và còn hàng tươi. Nếu có dị ứng, hãy hỏi rõ thành phần trước khi ăn. Uống nước đóng chai hoặc đun sôi nếu không chắc nguồn nước.",
        },
        {
          id: "gia-ca",
          title: "Giá và cách gọi món",
          body: "Hỏi giá trước khi ngồi, vì một số quầy tính theo món hoặc phần. So sánh vài quầy gần nhau để biết mức hợp lý. Giữ tiền lẻ để thanh toán thuận tiện.",
        },
      ],
      faq: [
        {
          q: "Trong Chợ Hàn có ăn uống không?",
          a: "Có, chợ có khu ẩm thực với bánh, chè, trái cây và đồ ăn nhanh địa phương. Món cụ thể thay đổi theo ngày.",
        },
        {
          q: "Có an toàn cho du khách không?",
          a: "Chọn quầy sạch, đông khách và hỏi kỹ thành phần nếu dị ứng. Cẩm nang không xác nhận an toàn tuyệt đối; hãy tự đánh giá.",
        },
        {
          q: "Giá ăn trong chợ khoảng bao nhiêu?",
          a: "Giá thay đổi theo món và quầy. Hỏi trước khi dùng và so sánh vài quầy gần nhau.",
        },
        {
          q: "Có món chay không?",
          a: "Một số quầy có chè hoặc trái cây phù hợp ăn chay, nhưng hãy hỏi rõ thành phần nước dùng và phụ gia.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "What to Eat Inside Han Market: Local Snacks & Notes",
      metaDescription:
        "Food inside Han Market: local cakes, sweet soup, fruit and quick bites. Check hygiene and ask prices before you eat.",
      h1: "What to eat inside Han Market?",
      lead: "Inside Han Market are local food stalls, from cakes and sweet soup to fruit and quick bites. Here are suggestions and safety notes.",
      sections: [
        {
          id: "common",
          title: "Common dishes",
          body: "The food section usually has local cakes, sweet soup (che), seasonal fruit and some quick bites. Specific items change daily, so ask vendors what is currently available.",
          bullets: [
            "Cakes & che: ask about sugar and beans",
            "Fruit: choose the season, check ripeness",
            "Quick bites: ask price and serving time",
          ],
        },
        {
          id: "hygiene",
          title: "Hygiene notes",
          body: "Pick a clean, busy stall with fresh stock. If you have allergies, ask about ingredients before eating. Drink bottled or boiled water if you are unsure of the source.",
        },
        {
          id: "prices",
          title: "Prices and ordering",
          body: "Ask the price before sitting down, as some stalls charge per item or portion. Compare a few nearby stalls to gauge a fair range. Keep small change handy for payment.",
        },
      ],
      faq: [
        {
          q: "Is there food inside Han Market?",
          a: "Yes, the market has a food section with local cakes, sweet soup, fruit and quick bites. Specific items change by day.",
        },
        {
          q: "Is it safe for visitors?",
          a: "Choose clean, busy stalls and ask about ingredients if you have allergies. This guide does not certify absolute safety; use your own judgement.",
        },
        {
          q: "How much does food in the market cost?",
          a: "Prices vary by dish and stall. Ask before eating and compare a few nearby stalls.",
        },
        {
          q: "Are there vegetarian options?",
          a: "Some stalls offer che or fruit suitable for vegetarians, but ask about broth and additives to be sure.",
        },
      ],
    },
  },
  {
    id: "coffee-near-han-market",
    group: "food",
    slug: { vi: "cafe-gan-cho-han", en: "coffee-near-han-market" },
    related: ["what-to-eat", "lunch-near-han-market", "two-hour-walk"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Cà phê gần Chợ Hàn: quán ven sông & nghỉ chân",
      metaDescription:
        "Gợi ý quán cà phê gần Chợ Hàn: Trình – Chợ Hàn, Trình Café Phạm Hồng Thái và góc nghỉ chân sau mua sắm.",
      h1: "Cà phê gần Chợ Hàn ở đâu?",
      lead: "Sau khi mua sắm, vài quán cà phê quanh chợ là nơi nghỉ chân thuận tiện, một số nằm sát bờ sông Hàn. Dưới đây là gợi ý và cách đi bộ.",
      sections: [
        {
          id: "trinh-cho-han",
          title: "Trình – Chợ Hàn (gần cửa Bạch Đằng)",
          body: "Quán nằm ở phía <strong>Bạch Đằng</strong> của chợ, thuận tiện sau khi mua sắm. Cổng du lịch thành phố giới thiệu đây là điểm có cà phê bơ (avocado coffee) đặc trưng. Giờ mở cửa và giá thay đổi, nên xác nhận khi đến.",
        },
        {
          id: "trinh-pham-hong-thai",
          title: "Trình Café, 25 Phạm Hồng Thái",
          body: "Một chi nhánh cùng tên nằm trên đường Phạm Hồng Thái, thuận để ghép vào lộ trình đi bộ quanh nhà thờ và trung tâm. Khoảng cách từ chợ đến đây đi bộ vài phút tùy lộ trình.",
        },
        {
          id: "di-bo",
          title: "Đi bộ từ chợ đến quán",
          body: "Từ cửa phía Bạch Đằng, đi theo hướng bờ kè sông Hàn là đến nhanh nhất. Mang theo bản đồ và hỏi người dân nếu cần chỉ đường cụ thể. Tránh giờ nắng gắt nếu đi bộ xa.",
        },
      ],
      faq: [
        {
          q: "Có quán cà phê nào sát Chợ Hàn không?",
          a: "Có, Trình – Chợ Hàn nằm ở phía Bạch Đằng của chợ. Cổng du lịch thành phố nhắc đến quán này với cà phê bơ đặc trưng.",
        },
        {
          q: "Quán Trình Café ở đâu?",
          a: "Một chi nhánh ở 25 Phạm Hồng Thái, thuận ghép vào tuyến đi bộ trung tâm. Xác nhận giờ mở cửa khi đến vì có thể thay đổi.",
        },
        {
          q: "Đi bộ từ chợ mất bao lâu?",
          a: "Vài phút đến vài phút tùy quán và lộ trình. Từ cửa Bạch Đằng, hướng bờ sông là nhanh nhất.",
        },
        {
          q: "Có phù hợp nghỉ chân sau mua sắm không?",
          a: "Có, đây là điểm dừng thuận tiện để nghỉ, uống nước trước khi tiếp tục khám phá trung tâm.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Coffee Near Han Market: Riverside Cafés & Rest Stops",
      metaDescription:
        "Cafés near Han Market: Trinh – Cho Han, Trinh Cafe on Pham Hong Thai and rest stops after shopping.",
      h1: "Where is coffee near Han Market?",
      lead: "After shopping, a few cafés around the market make a convenient rest stop, some right by the Han River. Here are suggestions and walking directions.",
      sections: [
        {
          id: "trinh-market",
          title: "Trinh – Cho Han (near the Bach Dang side)",
          body: "This café sits on the <strong>Bach Dang</strong> side of the market, handy after shopping. The city tourism portal highlights it for its signature avocado coffee. Hours and prices change, so confirm on arrival.",
        },
        {
          id: "trinh-pham",
          title: "Trinh Cafe, 25 Pham Hong Thai",
          body: "A same-name branch on Pham Hong Thai Street, convenient to fold into a walking loop around the cathedral and centre. The walk from the market is a few minutes depending on route.",
        },
        {
          id: "walk",
          title: "Walking from the market",
          body: "From the Bach Dang entrance, head toward the riverside embankment for the quickest route. Carry a map and ask locals for specific directions. Avoid the hottest hours for longer walks.",
        },
      ],
      faq: [
        {
          q: "Is there a café right by Han Market?",
          a: "Yes, Trinh – Cho Han sits on the Bach Dang side of the market. The city tourism portal mentions it for its distinctive avocado coffee.",
        },
        {
          q: "Where is Trinh Cafe?",
          a: "A branch is at 25 Pham Hong Thai, easy to add to a central walking route. Confirm opening hours on arrival as they may change.",
        },
        {
          q: "How long on foot from the market?",
          a: "A few minutes depending on the café and route. From the Bach Dang side, the riverside direction is quickest.",
        },
        {
          q: "Is it good for a rest after shopping?",
          a: "Yes, it is a convenient stop to rest and drink before continuing to explore the centre.",
        },
      ],
    },
  },
  {
    id: "lunch-near-han-market",
    group: "food",
    slug: { vi: "an-trua-gan-cho-han", en: "lunch-near-han-market" },
    related: ["what-to-eat", "coffee-near-han-market", "half-day-hai-chau"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Ăn trưa gần Chợ Hàn: quán địa phương & lộ trình",
      metaDescription:
        "Gợi ý ăn trưa gần Chợ Hàn: Ăn Thôi trên Bạch Đằng và các quán cơm, phở quanh trung tâm. Lưu ý xác nhận địa chỉ và giờ.",
      h1: "Ăn trưa gần Chợ Hàn ở đâu?",
      lead: "Xung quanh chợ có các quán ăn trưa phục vụ món Việt. Một điểm được nhắc đến là Ăn Thôi trên Bạch Đằng, thuận nối với lộ trình bờ sông.",
      sections: [
        {
          id: "an-thoi",
          title: "Ăn Thôi (Bạch Đằng)",
          body: "Ăn Thôi là nhà hàng món Việt nằm trên <strong>Bạch Đằng</strong>, thuận để ghép vào lộ trình dạo bờ sông sau chợ. Các nguồn du lịch ghi nhận quán này, nhưng địa chỉ cụ thể có thể khác nhau giữa các trang (ví dụ 114 Bạch Đằng hoặc 114 Yên Bái). Hãy xác nhận địa chỉ hiện tại trước khi đi.",
        },
        {
          id: "quan-khac",
          title: "Các lựa chọn khác quanh trung tâm",
          body: "Quanh chợ có quán cơm, phở và đồ ăn nhanh phục vụ trưa. Giờ phục vụ và thực đơn thay đổi; hỏi người bán hoặc xem biển hiệu khi đến.",
          bullets: [
            "Cơm và món Việt: phù hợp ăn trưa nhanh",
            "Phở/bún: thường có buổi sáng và trưa",
            "Quán vỉa hè: giá mềm, không gian đơn giản",
          ],
        },
        {
          id: "lich-trinh",
          title: "Ghép vào lộ trình",
          body: "Sau khi tham quan chợ, đi về phía Bạch Đằng để ăn trưa rồi tiếp tục dạo bờ sông hoặc ghé nhà thờ. Đi bộ vài phút tùy điểm đến. Hỏi đường nếu cần chỉ dẫn cụ thể.",
        },
      ],
      faq: [
        {
          q: "Có nhà hàng nào gần Chợ Hàn không?",
          a: "Có, Ăn Thôi trên Bạch Đằng là một điểm được nhắc đến, thuận nối với lộ trình bờ sông. Hãy xác nhận địa chỉ hiện tại vì các nguồn ghi khác nhau.",
        },
        {
          q: "Ăn Thôi ở địa chỉ nào?",
          a: "Các nguồn du lịch ghi khác nhau (114 Bạch Đằng hoặc 114 Yên Bái). Xác nhận địa chỉ thực tế trước khi đến để tránh nhầm.",
        },
        {
          q: "Có quán ăn trưa bình dân không?",
          a: "Quanh chợ có quán cơm, phở và đồ ăn nhanh. Giờ và thực đơn thay đổi, nên hỏi khi đến.",
        },
        {
          q: "Đi bộ từ chợ đến quán mất bao lâu?",
          a: "Vài phút đến vài phút tùy điểm. Từ cửa Bạch Đằng, hướng bờ sông là thuận tiện nhất.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Lunch Near Han Market: Local Spots & Route",
      metaDescription:
        "Lunch near Han Market: An Thoi on Bach Dang and central rice, pho and quick spots. Confirm address and hours before going.",
      h1: "Where to have lunch near Han Market?",
      lead: "Around the market are lunch spots serving Vietnamese dishes. One mentioned place is An Thoi on Bach Dang, handy to link with a riverside walk.",
      sections: [
        {
          id: "an-thoi",
          title: "An Thoi (Bach Dang)",
          body: "An Thoi is a Vietnamese restaurant on <strong>Bach Dang</strong>, convenient to fold into a riverside walk after the market. Travel sources note this restaurant, but its exact address differs across pages (for example 114 Bach Dang or 114 Yen Bai). Confirm the current address before you go.",
        },
        {
          id: "others",
          title: "Other central options",
          body: "Around the market are rice, pho and quick-bite spots serving lunch. Serving hours and menus change; ask vendors or read the signage on arrival.",
          bullets: [
            "Rice & Vietnamese dishes: good for a quick lunch",
            "Pho / bun: usually morning and midday",
            "Street-side spots: lower price, simple seating",
          ],
        },
        {
          id: "route",
          title: "Folding it into your route",
          body: "After visiting the market, head toward Bach Dang for lunch, then continue along the river or to the cathedral. It is a few minutes on foot depending on the destination. Ask for directions if you need specifics.",
        },
      ],
      faq: [
        {
          q: "Is there a restaurant near Han Market?",
          a: "Yes, An Thoi on Bach Dang is one mentioned spot, handy to link with a riverside route. Confirm the current address as sources differ.",
        },
        {
          q: "What is An Thoi’s address?",
          a: "Travel sources list it differently (114 Bach Dang or 114 Yen Bai). Confirm the actual address before going to avoid confusion.",
        },
        {
          q: "Are there casual lunch spots?",
          a: "Around the market are rice, pho and quick-bite places. Hours and menus vary, so ask on arrival.",
        },
        {
          q: "How long on foot from the market?",
          a: "A few minutes depending on the spot. From the Bach Dang side, the riverside direction is most convenient.",
        },
      ],
    },
  },
  {
    id: "han-market-vs-con-market",
    group: "nearby",
    slug: { vi: "cho-han-va-cho-con", en: "han-market-vs-con-market" },
    related: ["what-to-buy", "getting-here", "half-day-hai-chau"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Chợ Hàn và Chợ Cồn: khác nhau gì, nên đi chợ nào?",
      metaDescription:
        "So sánh Chợ Hàn và Chợ Cồn Đà Nẵng: vị trí, hàng hóa, thực phẩm và lưu ý chọn chợ phù hợp với lộ trình.",
      h1: "Chợ Hàn và Chợ Cồn: khác nhau thế nào?",
      lead: "Chợ Hàn và Chợ Cồn đều là chợ truyền thống lớn của Đà Nẵng, nhưng vị trí và cảm giác khác nhau. Dưới đây là so sánh để chọn chợ phù hợp.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và không gian",
          body: "<strong>Chợ Hàn</strong> nằm ở Hải Châu gần sông Hàn, thuận kết nối trung tâm. <strong>Chợ Cồn</strong> cũng ở Hải Châu nhưng sâu vào nội thành hơn, rộng và có nhiều khu vực thực phẩm. Cả hai đều dễ đến bằng taxi hoặc ứng dụng.",
        },
        {
          id: "hang-hoa",
          title: "Hàng hóa và thực phẩm",
          body: "Chợ Hàn nổi bật với vải, quà lưu niệm và đồ khô gần khu du lịch. Chợ Cồn được nhiều người địa phương biết đến với khu thực phẩm tươi và các món ăn sáng, trưa.",
          bullets: [
            "Chợ Hàn: vải, lưu niệm, đồ khô",
            "Chợ Cồn: thực phẩm tươi, ăn sáng trưa",
            "Cả hai: đều có thể mặc cả",
          ],
        },
        {
          id: "chon-cho",
          title: "Nên đi chợ nào?",
          body: "Nếu bạn ở trung tâm và muốn kết hợp đi bộ bờ sông, Chợ Hàn thuận tiện. Nếu ưu tiên thực phẩm tươi và trải nghiệm chợ địa phương, hãy thêm Chợ Cồn vào lộ trình. Không cần chọn một; hai chợ cách nhau không quá xa.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn và Chợ Cồn khác nhau gì?",
          a: "Chợ Hàn gần sông, thiên về vải và lưu niệm; Chợ Cồn sâu nội thành, mạnh về thực phẩm tươi và ăn uống. Cả hai đều là chợ truyền thống.",
        },
        {
          q: "Chợ nào gần trung tâm hơn?",
          a: "Chợ Hàn nằm sát khu vực sông Hàn và trung tâm đi bộ. Chợ Cồn cũng ở Hải Châu nhưng hơi xa hơn về phía nội thành.",
        },
        {
          q: "Có thể đi cả hai chợ trong một ngày không?",
          a: "Có, hai chợ cách nhau không quá xa và đều đến được bằng taxi hoặc ứng dụng. Ghép chúng vào lộ trình nửa ngày rất thuận tiện.",
        },
        {
          q: "Chợ nào có nhiều đồ ăn hơn?",
          a: "Chợ Cồn thường được nhắc đến với khu thực phẩm và các món ăn sáng trưa. Chợ Hàn cũng có khu ăn uống nhưng thiên du lịch hơn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Han Market vs Con Market: Differences & Which to Visit",
      metaDescription:
        "Compare Han Market and Con Market Da Nang: location, goods, food and how to pick the right one for your route.",
      h1: "Han Market vs Con Market: how do they differ?",
      lead: "Both Han Market and Con Market are large traditional markets in Da Nang, but their locations and feel differ. Here is a comparison to pick the right one.",
      sections: [
        {
          id: "location",
          title: "Location and space",
          body: "<strong>Han Market</strong> sits in Hai Chau near the Han River, handy for the centre. <strong>Con Market</strong> is also in Hai Chau but deeper inland, larger and with extensive food sections. Both are easy by taxi or app.",
        },
        {
          id: "goods",
          title: "Goods and food",
          body: "Han Market stands out for fabrics, souvenirs and dry goods near the tourist strip. Con Market is well known among locals for fresh food and morning and midday eats.",
          bullets: [
            "Han Market: fabrics, souvenirs, dry goods",
            "Con Market: fresh food, breakfast and lunch",
            "Both: bargaining is common",
          ],
        },
        {
          id: "which",
          title: "Which should you visit?",
          body: "If you are central and want a riverside walk, Han Market is convenient. If fresh food and a local-market feel are the priority, add Con Market to the route. You need not choose one; the two are not far apart.",
        },
      ],
      faq: [
        {
          q: "What is the difference between Han and Con Market?",
          a: "Han Market is by the river and leans toward fabrics and souvenirs; Con Market is inland and strong on fresh food and dining. Both are traditional markets.",
        },
        {
          q: "Which is closer to the centre?",
          a: "Han Market sits right by the Han River and walkable centre. Con Market is also in Hai Chau but a bit farther into the city.",
        },
        {
          q: "Can I visit both in one day?",
          a: "Yes, they are not far apart and both are reachable by taxi or app. Folding them into a half-day route is easy.",
        },
        {
          q: "Which has more food?",
          a: "Con Market is usually cited for its fresh-food section and breakfast or lunch dishes. Han Market also has food but is more tourist-oriented.",
        },
      ],
    },
  },
  {
    id: "two-hour-walk",
    group: "routes",
    slug: { vi: "di-bo-hai-tieng", en: "two-hour-walk" },
    related: ["coffee-near-han-market", "half-day-hai-chau", "rainy-day-itinerary"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Lộ trình đi bộ 2 tiếng từ Chợ Hàn: chợ, sông & nhà thờ",
      metaDescription:
        "Lộ trình đi bộ 2 tiếng từ Chợ Hàn qua bờ sông Hàn, Nhà thờ Đà Nẵng và quán cà phê nghỉ chân. Thời gian và lộ trình thực tế.",
      h1: "Lộ trình đi bộ 2 tiếng từ Chợ Hàn",
      lead: "Từ Chợ Hàn, bạn có thể đi bộ quanh trung tâm trong khoảng 2 tiếng, nối chợ, bờ sông và một nhà thờ. Dưới đây là lộ trình gợi ý.",
      sections: [
        {
          id: "lo-trinh",
          title: "Lộ trình gợi ý",
          body: "Bắt đầu tại cửa <strong>Bạch Đằng</strong> của chợ, đi dọc bờ kè sông Hàn, ghé Nhà thờ Đà Nẵng và dừng cà phê trước khi quay lại. Tổng thời gian khoảng 2 tiếng nếu đi nhẹ và ít dừng mua sắm.",
          bullets: [
            "0:00 Chợ Hàn (cửa Bạch Đằng)",
            "0:20 Bờ kè sông Hàn",
            "0:50 Nhà thờ Đà Nẵng",
            "1:20 Cà phê nghỉ chân",
            "2:00 Trở lại chợ hoặc tiếp tục trung tâm",
          ],
        },
        {
          id: "thoi-diem",
          title: "Thời điểm phù hợp",
          body: "Buổi sáng sớm hoặc cuối chiều mát là dễ chịu nhất. Tránh giữa trưa nắng gắt nếu đi bộ dài. Mang nước và mũ nếu cần.",
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Đi trên vỉa hè, sang đường tại điểm an toàn và hỏi đường nếu cần. Giữ đồ cá nhân gần người. Thời gian là ước tính, điều chỉnh theo nhịp độ của bạn.",
        },
      ],
      faq: [
        {
          q: "Đi bộ từ Chợ Hàn có gì gần không?",
          a: "Bờ sông Hàn, Nhà thờ Đà Nẵng và các quán cà phê đều nằm trong bán kính đi bộ vài phút đến vài chục phút.",
        },
        {
          q: "Mất bao lâu cho lộ trình 2 tiếng?",
          a: "Khoảng 2 tiếng nếu đi nhẹ và ít dừng mua sắm. Thêm thời gian nếu bạn vào chợ hoặc quán lâu hơn.",
        },
        {
          q: "Có an toàn khi đi bộ buổi tối không?",
          a: "Khu vực trung tâm và bờ sông thường đông đúc, nhưng hãy chú ý tài sản và sang đường cẩn thận.",
        },
        {
          q: "Nên đi lúc nào trong ngày?",
          a: "Sáng sớm hoặc cuối chiều mát. Tránh giữa trưa nắng gắt nếu đi bộ dài.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Two-Hour Walk from Han Market: Market, River & Cathedral",
      metaDescription:
        "A two-hour walk from Han Market via the Han River embankment, Da Nang Cathedral and a coffee rest. Estimated times and route.",
      h1: "A two-hour walk from Han Market",
      lead: "From Han Market you can loop the centre in about two hours, linking the market, the river and a cathedral. Here is a suggested route.",
      sections: [
        {
          id: "route",
          title: "Suggested route",
          body: "Start at the <strong>Bach Dang</strong> entrance of the market, walk the Han River embankment, visit Da Nang Cathedral and stop for coffee before returning. Total time is about two hours if you move lightly and shop little.",
          bullets: [
            "0:00 Han Market (Bach Dang side)",
            "0:20 Han River embankment",
            "0:50 Da Nang Cathedral",
            "1:20 Coffee rest",
            "2:00 Back to market or continue central",
          ],
        },
        {
          id: "timing",
          title: "When to go",
          body: "Early morning or late afternoon when it is cooler is most pleasant. Avoid the hot midday sun for long walks. Carry water and a hat if needed.",
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Stay on the pavement, cross at safe points and ask for directions if needed. Keep valuables close. Times are estimates; adjust to your pace.",
        },
      ],
      faq: [
        {
          q: "What is near Han Market on foot?",
          a: "The Han River, Da Nang Cathedral and cafés are all within a walk of a few minutes to tens of minutes.",
        },
        {
          q: "How long is the two-hour route?",
          a: "About two hours if you move lightly and shop little. Add time if you spend longer in the market or a café.",
        },
        {
          q: "Is walking in the evening safe?",
          a: "The central area and riverfront are usually busy, but mind your belongings and cross carefully.",
        },
        {
          q: "When in the day should I walk?",
          a: "Early morning or late afternoon when cool. Avoid the hot midday sun for long walks.",
        },
      ],
    },
  },
  {
    id: "half-day-hai-chau",
    group: "routes",
    slug: { vi: "nua-ngay-hai-chau", en: "half-day-hai-chau" },
    related: ["lunch-near-han-market", "two-hour-walk", "han-market-vs-con-market"],
    vi: {
      updated: "23/12/2026",
      metaTitle: "Nửa ngày ở Hải Châu: Chợ Hàn, bảo tàng & sông Hàn",
      metaDescription:
        "Lộ trình 4 giờ ở Hải Châu, Đà Nẵng: cổng vào Chợ Hàn, Bảo tàng Đà Nẵng, ăn trưa và dạo sông Hàn hoặc ghé Chợ Cồn. Có cách đi khi mưa và dự trù chi phí.",
      h1: "Nửa ngày khám phá Hải Châu",
      lead: "Hải Châu tập trung nhiều điểm trung tâm: chợ, bảo tàng và bờ sông. Dưới đây là lộ trình nửa ngày kết hợp Chợ Hàn và các điểm lân cận.",
      sections: [
        {
          id: "vi-sao-nen-di",
          title: "Vì sao nên dành nửa ngày ở Hải Châu?",
          body: "Bắt đầu từ các dãy hàng ở Chợ Hàn, đi xem câu chuyện của thành phố tại Bảo tàng Đà Nẵng rồi trở ra bờ sông để định hướng. Ba điểm nằm cùng phía sông Hàn. Nếu đang ở khách sạn ven biển, chỉ cần sang bờ tây một lần để bắt đầu. Trong khoảng bốn giờ, bạn có thể đi chợ, tham quan một bảo tàng và ăn một bữa thong thả.",
        },
        {
          id: "bao-tang",
          title: "Bốn điểm đáng ghé ở Hải Châu",
          body: "Chọn ba điểm đầu nếu lần đầu đến Đà Nẵng. Nếu mục tiêu chính là ăn ở chợ, đổi đoạn dạo sông lấy Chợ Cồn và ăn trưa tại đó.",
          stops: [
            {
              title: "1. Vào Chợ Hàn từ Trần Phú",
              body: "Đặt điểm đến tại <strong>119 Trần Phú</strong>. Cổng Trần Phú hợp với khách xuống xe ở phía trong phố. Nếu đang đi dọc sông, tìm cổng phía Bạch Đằng. Vào từ một cổng rồi ra cổng còn lại nếu lối thông được mở. Dành 35–45 phút để xem đồ khô, trái cây và vải. <a href='/cua-vao-va-mat-bang/'>Xem hướng dẫn cổng vào Chợ Hàn</a>.",
            },
            {
              title: "2. Xem lịch sử thành phố ở Bảo tàng Đà Nẵng",
              body: "Bảo tàng Đà Nẵng giới thiệu lịch sử và hiện vật địa phương, thích hợp cho không gian trong nhà và ngày mưa. Giờ mở cửa và phí có thể thay đổi, nên xác nhận trước khi đến. Từ cổng chợ đi về phía bắc theo Trần Phú đến <strong>31 Trần Phú</strong>. Chọn điểm ghim cơ sở 1 này để đến đúng bảo tàng. Dành 60–75 phút và chọn vài phòng theo chủ đề bạn quan tâm. <a href='/bao-tang-da-nang/'>Đọc thêm về Bảo tàng Đà Nẵng</a>.",
            },
            {
              title: "3. Đi một đoạn bờ tây sông Hàn",
              body: "Từ khu bảo tàng, ra phía Bạch Đằng rồi đi về phía Chợ Hàn. Nếu trời dịu và còn sức, đi tiếp về phía đầu cầu Rồng bên Hải Châu. Bạn có thể ngắm sông mà không cần sang cầu. Chọn một đoạn 20–30 phút và kết thúc ở nơi dễ đón xe. <a href='/di-bo-hai-tieng/'>Xem lộ trình đi bộ hai tiếng</a>.",
            },
            {
              title: "4. Dành bữa trưa cho Chợ Cồn",
              body: "Chợ Cồn ở <strong>290 Hùng Vương</strong>, về phía tây Chợ Hàn. Chọn lối vào gần địa chỉ này và tìm khu hàng ăn trước, vì các dãy hàng khác dễ khiến bạn đi vòng. Nếu đã mua sắm ở Chợ Hàn, dành thời gian ở Chợ Cồn cho một món mặn và một món ngọt. Đi bộ theo Hùng Vương khi trời dịu hoặc đi xe một chặng nếu mang nhiều đồ. <a href='/cho-con/'>Xem hướng dẫn Chợ Cồn</a>.",
            },
          ],
        },
        {
          id: "an-va-nghi",
          title: "Mua gì, ăn gì và nghỉ ở đâu?",
          body: "Sau chợ, ghép bữa trưa gần Bạch Đằng rồi tiếp tục. Mang theo bản đồ và điều chỉnh theo sức. Nếu trời mưa, ưu tiên bảo tàng và các điểm trong nhà.",
          paragraphs: [
            "Nếu muốn mua quà ở Chợ Hàn, so hai gói cùng trọng lượng trước khi chọn đồ khô hoặc bánh kẹo. Với vải hoặc áo dài, hỏi rõ giá vải, giá may và giờ lấy đồ. Nếu đi máy bay, ưu tiên sản phẩm có nhãn, hỏi quy định của hãng bay hoặc nơi đến trước khi mua mắm hay thực phẩm mang về. <a href='/nen-mua-gi/'>Xem gợi ý mua sắm ở Chợ Hàn</a>.",
            "Ở Chợ Cồn có mì Quảng, bánh bèo và chè. Nếu đi cùng trẻ nhỏ hoặc muốn nghỉ chân lâu hơn, chọn quán có chỗ ngồi gần Bạch Đằng. Xác nhận giá một tô hoặc một đĩa trước khi gọi. Với món chay, nói rõ nếu bạn cần bỏ cả nước mắm lẫn nước dùng từ thịt. <a href='/an-trua-gan-cho-han/'>Xem các lựa chọn ăn trưa</a>.",
          ],
        },
        {
          id: "trinh-tu",
          title: "Lộ trình nửa ngày: 08:30–12:30",
          body: "Bắt đầu tại <strong>Chợ Hàn</strong> buổi sáng. Bạn có thể tự do vào chợ miễn phí. Sau đó, ghé Bảo tàng Đà Nẵng để tìm hiểu lịch sử thành phố. Kết thúc buổi sáng bằng cách dạo bờ sông rồi ăn trưa gần Bạch Đằng, hoặc đi thẳng đến Chợ Cồn ăn trưa.",
          paragraphs: ["Nếu cần kết thúc lúc 12:30, gộp điểm cuối vào bữa trưa. Dạo sông rồi ăn gần Bạch Đằng, hoặc ăn ngay ở Chợ Cồn."],
          bullets: [
            "08:30–09:15 · Chợ Hàn. Xem hàng trước, mua đồ nặng ở cuối buổi nếu dự định quay lại.",
            "09:15–09:35 · Đi về phía bắc theo Trần Phú đến bảo tàng. Khoảng thời gian này có chừa lúc qua đường và tìm cửa.",
            "09:35–10:50 · Bảo tàng Đà Nẵng. Chọn các khu trưng bày bạn muốn xem và hẹn chỗ gặp ở lối ra nếu tách nhóm.",
            "10:50–12:30 · Dạo bờ sông rồi ăn gần Bạch Đằng, hoặc đi thẳng đến Chợ Cồn ăn trưa. Chọn một nhánh để không phải vội.",
          ],
        },
        {
          id: "thoi-diem",
          title: "Nên đi lúc nào?",
          body: "<a href='https://danangfantasticity.com/en/discovery/famous-local-markets-in-danang'>Cổng du lịch thành phố</a> công bố khung giờ tham khảo 06:00–19:00 cho Chợ Hàn. Từng quầy có thể theo lịch riêng. Buổi sáng thuận tiện vì bạn có thể đi chợ, ghé bảo tàng và kết thúc đúng bữa trưa. Nếu trời nóng, đi đoạn ven sông sớm rồi dành phần muộn hơn trong bảo tàng.",
          paragraphs: [
            "Xem <a href='https://nchmf.gov.vn/KttvsiteE/vi-VN/1/da-nang-w55.html'>dự báo Hải Châu của Trung tâm Dự báo khí tượng thủy văn quốc gia</a> trước lúc ra ngoài. Khi mưa nhẹ, rút ngắn đoạn đi bộ và ghé một điểm trong nhà. Khi có cảnh báo mưa lớn hoặc dông, bỏ đoạn bờ sông và làm theo hướng dẫn địa phương. <a href='/lich-trinh-ngay-mua/'>Xem lộ trình ngày mưa</a>.",
          ],
        },
        {
          id: "di-chuyen",
          title: "Đến Chợ Hàn và đi giữa các điểm",
          body: "Từ sân bay Đà Nẵng, nếu đi taxi hoặc xe đặt qua ứng dụng, nhập <strong>Chợ Hàn, 119 Trần Phú</strong> và chọn điểm xuống gần cổng bạn định vào. Nếu đi xe buýt, <a href='https://www.danangbus.vn/roadmap.html'>tra bản đồ tuyến DanaBus</a> theo thời điểm đi. Tuyến 12 kết nối sân bay với các trục trung tâm. Chọn trạm phù hợp rồi kiểm tra quãng đi bộ từ trạm đến chợ.",
          paragraphs: [
            "Ở trung tâm, dùng Trần Phú để nối chợ với bảo tàng và Bạch Đằng cho đoạn ven sông. Sang Chợ Cồn là rẽ về phía tây theo Hùng Vương. Dùng vạch qua đường và đừng dựa vào một lối tắt qua chợ: nếu cổng phía sông đóng, vòng theo đường bên ngoài. <a href='/duong-den-cho-han/'>Xem thêm cách đến Chợ Hàn</a>.",
          ],
        },
        {
          id: "chi-phi",
          title: "Dự trù chi phí và kiểm tra trước khi đi",
          body: "Chợ Hàn và đoạn dạo bờ sông là hai điểm miễn phí trong lịch tự túc. Ăn uống, mua sắm, xe và vé bảo tàng tính riêng. <a href='https://danangfantasticity.com/tin-tuc/len-lich-kham-pha-da-nang-2026-cap-nhat-gia-ve-tham-quan-cac-diem-khu-du-lich'>Bảng giá tham quan năm 2026 của du lịch thành phố</a> ghi mức phổ thông <strong>50.000 ₫/người/lượt</strong> tại Bảo tàng Đà Nẵng cơ sở 1. <a href='https://baotangdanang.vn/'>Bảo tàng</a> niêm yết 08:00–17:00 hằng ngày. Kiểm tra thông báo mới và điều kiện giảm hoặc miễn vé tại quầy trước khi đi.",
          paragraphs: [
            "Để dễ giữ ngân sách, tách tiền vé khỏi tiền ăn và quà. Hỏi tổng tiền trước khi gọi thêm món hoặc mua nhiều gói. Cầm ít tiền lẻ đồng Việt Nam và hỏi quầy có nhận cách thanh toán bạn muốn dùng không. Nếu phải đi xe, xem cước trên ứng dụng hoặc hỏi cách tính trước khi lên.",
          ],
        },
        {
          id: "nen-danh-bao-lau",
          title: "Nên dành bao lâu?",
          body: "Hai giờ đủ cho Chợ Hàn, một đoạn bờ sông ngắn và đồ ăn nhẹ. Nếu muốn vào bảo tàng rồi ngồi ăn, dành khoảng bốn giờ. Nếu muốn mua vải, thử đồ hoặc xem kỹ các phòng trưng bày, để Chợ Cồn sang buổi khác. Đây là thời gian dự trù để bạn chọn điểm, không phải thời gian bắt buộc tại mỗi nơi.",
        },
        {
          id: "chon-lich",
          title: "Lịch này hợp với ai?",
          body: "Lần đầu đến Đà Nẵng, chọn một chợ, bảo tàng và đoạn sông ngắn để hiểu vị trí các điểm trung tâm. Nếu ưu tiên ăn uống, giữ Chợ Hàn để mua quà rồi ăn ở Chợ Cồn. Đi cùng trẻ nhỏ, đặt một điểm nghỉ sau chợ thay vì cố đi hết. Nếu cần đường ít bậc, hỏi trước ở từng điểm về lối vào đang mở và bố trí cho xe đón gần cửa. Lối đi trong chợ có thể đông, nên đi từng đoạn ngắn rồi quyết định có tiếp tục hay không.",
        },
      ],
      faq: [
        {
          q: "Có thể đi Hải Châu nửa ngày không?",
          a: "Có, quận này gom nhiều điểm trung tâm nên kết hợp Chợ Hàn, bảo tàng và bờ sông trong nửa ngày rất thuận tiện. Nếu còn lịch hẹn sau đó, chọn trước một điểm có thể bỏ, thường là Chợ Cồn hoặc đoạn dạo sông.",
        },
        {
          q: "Bảo tàng Đà Nẵng ở đâu và mở cửa khi nào?",
          a: "Bảo tàng nằm trong trung tâm Hải Châu. Giờ mở cửa và phí có thể thay đổi, hãy xác nhận trước khi đến. Tìm cơ sở 1 ở 31 Trần Phú để không nhầm với Bảo tàng Điêu khắc Chăm hoặc cơ sở 2.",
        },
        {
          q: "Nên ăn trưa ở đâu?",
          a: "Khu Bạch Đằng có các quán như Ăn Thôi và nhiều lựa chọn khác. Xác nhận địa chỉ và giờ trước khi đi. Nếu cả nhóm muốn thử nhiều món nhỏ, Chợ Cồn thuận tiện hơn việc gọi cả bữa tại một quầy.",
        },
        {
          q: "Ngày mưa thì đi đâu?",
          a: "Ưu tiên Bảo tàng Đà Nẵng và các điểm trong nhà. Xem thêm lộ trình ngày mưa để biết thêm lựa chọn. Nếu phải đi qua nhiều đoạn không có mái che, chọn một điểm trong nhà để đón và trả khách cùng chỗ.",
        },
        {
          q: "Hẹn gặp nhau ở cổng nào của Chợ Hàn?",
          a: "Gửi tên đường cùng điểm ghim. Hẹn phía Trần Phú nếu có người đến bằng ô tô từ trong phố, hoặc phía Bạch Đằng nếu cả nhóm đang đi ven sông. Nhắn lại nếu phải đổi cổng theo biển tại chỗ.",
        },
        {
          q: "Nên chọn Chợ Cồn hay dạo bờ sông?",
          a: "Chọn Chợ Cồn nếu bữa trưa là điểm chính. Chọn bờ sông nếu đã ăn và muốn có một nơi để đi bộ, chụp ảnh hoặc chờ xe. Chợ Cồn nằm về phía tây, nên để chợ làm điểm cuối nếu đã chọn ghé.",
        },
        {
          q: "Có cần mua vé trước cho cả lộ trình không?",
          a: "Không cần mua vé cho phần đi chợ và dạo sông. Nếu đi theo đoàn hoặc muốn dùng ưu đãi vé bảo tàng, hỏi trước bảo tàng về cách mua và giấy tờ cần mang. Tour riêng được đặt riêng nếu bạn muốn có hướng dẫn.",
        },
        {
          q: "Có thể gửi hoặc kéo vali trong chợ không?",
          a: "Nên gửi tại khách sạn hoặc chỗ giữ hành lý bạn đã sắp xếp trước. Đừng tính sẵn vào lịch là chợ có quầy giữ đồ. Nếu chưa gửi được, chọn một điểm có chỗ dừng xe thuận tiện và đi chợ sau.",
        },
        {
          q: "Đi với xe đẩy trẻ em thì nên chọn đoạn nào?",
          a: "Ưu tiên một đoạn bờ sông ngắn khi trời khô, rồi ghé quán có chỗ ngồi. Ở chợ, nhìn độ rộng và bậc ở cửa trước khi vào. Nếu đông, một người có thể vào mua trong lúc người còn lại chờ ở điểm hẹn.",
        },
        {
          q: "Nếu chỉ đến được sau bữa trưa thì đi thế nào?",
          a: "Vào bảo tàng trước để có thời gian xem rồi mới ghé Chợ Hàn. Nếu cần mua ở một quầy cụ thể, hỏi giờ quầy trước. Dùng bờ sông làm điểm cuối nếu thời tiết phù hợp.",
        },
        {
          q: "Nên hỏi giá thế nào khi mua đồ khô hoặc vải?",
          a: "Hỏi “bao nhiêu một gói?” hoặc “bao nhiêu một ký?”, rồi xác nhận trọng lượng và tổng tiền. Với vải, hỏi giá tính theo mét và có bao gồm công may hay chưa.",
        },
        {
          q: "Lịch tự túc khác gì tour thành phố có hướng dẫn?",
          a: "Lịch tự túc tập trung ở khu vực Chợ Hàn và Hải Châu. Tour riêng được giới thiệu ở trang tiếng Anh ghé thêm những điểm khác của Đà Nẵng và kéo dài khoảng 5–6 giờ. Nếu còn lịch hẹn, xem kỹ giờ đón và nơi kết thúc trước khi chọn.",
        },
      ],
    },
    en: {
      updated: "23 December 2026",
      metaTitle: "Half-Day in Hai Chau: Han Market, Museums & River",
      metaDescription:
        "Plan four hours in Hai Chau, Da Nang. Find the Han Market gates, Da Nang Museum, lunch and a riverside walk or Con Market, with budget and rain options.",
      h1: "A half-day exploring Hai Chau",
      lead: "Hai Chau gathers many central sights: markets, museums and the river. Here is a half-day route combining Han Market with nearby points.",
      sections: [
        {
          id: "why-visit",
          title: "Why spend half a day in Hai Chau?",
          body: "Start among the stalls at Han Market, learn how the city grew at Da Nang Museum, then use the river to get your bearings. The stops are all on the same side of the Han River. If you are staying near the beach, cross to the west bank once to start. Four hours gives you time for the market, one museum and a proper lunch.",
        },
        {
          id: "museums",
          title: "Four worthwhile stops in Hai Chau",
          body: "Choose the first three on a first visit. If eating at a market is the point of your morning, trade the riverside stroll for lunch at Con Market.",
          stops: [
            {
              title: "1. Enter Han Market from Tran Phu",
              body: "Set your destination to <strong>119 Tran Phu</strong>. Use the Tran Phu gate if you are being dropped off on the inland side. If you are already walking by the river, look for the Bach Dang gate. Enter on one side and leave by the other if the passage is open. Allow 35–45 minutes to browse dried goods, fruit and fabric. <a href='/en/entrances-and-layout/'>See the Han Market entrances guide</a>.",
            },
            {
              title: "2. Explore the city’s history at Da Nang Museum",
              body: "Da Nang Museum introduces local history and artefacts, good for indoor time and rainy days. Opening hours and fees can change, so confirm before you go. From Han Market, follow Tran Phu north to <strong>31 Tran Phu</strong>. Use the Branch 1 pin for this museum. Allow 60–75 minutes and pick a few galleries that interest you. <a href='/en/danang-museum/'>Read about Da Nang Museum</a>.",
            },
            {
              title: "3. Walk a stretch of the Han River’s west bank",
              body: "From the museum area, head for Bach Dang and walk back toward Han Market. In comfortable weather, continue toward the Hai Chau end of Dragon Bridge. You can get a river view without crossing the bridge. Pick a 20–30 minute stretch and finish where you can easily meet your ride. <a href='/en/two-hour-walk/'>See the two-hour walking route</a>.",
            },
            {
              title: "4. Save lunch for Con Market",
              body: "Con Market is west of Han Market at <strong>290 Hung Vuong</strong>. Look for the entrance near that address and find the food area before you browse the other aisles. If you have already shopped at Han Market, use your time here for one savoury dish and one sweet. Walk west along Hung Vuong in mild weather or take a short ride if you have bags. <a href='/en/con-market/'>See the Con Market guide</a>.",
            },
          ],
        },
        {
          id: "eat-rest",
          title: "Shopping, lunch and a place to rest",
          body: "After the market, fold in lunch near Bach Dang then continue. Carry a map and adjust to your energy. If it rains, prioritise museums and indoor spots.",
          paragraphs: [
            "For gifts at Han Market, compare the price of two packs at the same weight before choosing dried goods or sweets. For fabric or an ao dai, ask what the material costs, what tailoring costs and when you can collect it. If you are flying, favour labelled products and check airline or destination rules before buying fish sauce or food to take home. <a href='/en/what-to-buy/'>See what to buy at Han Market</a>.",
            "At Con Market, look for mi Quang noodles, banh beo rice cakes and che desserts. If you are travelling with children or want a longer break, choose a place with seating near Bach Dang. Confirm the price per bowl or plate before ordering. For a vegetarian meal, say if you also need the fish sauce and meat stock left out. <a href='/en/lunch-near-han-market/'>See lunch options near Han Market</a>.",
          ],
        },
        {
          id: "order",
          title: "A half-day route from 8:30 a.m. to 12:30 p.m.",
          body: "Start at <strong>Han Market</strong> in the morning, then visit Da Nang Museum to understand the city’s history. End the morning with either a river walk followed by lunch near Bach Dang, or lunch at Con Market.",
          paragraphs: ["If you need to finish by 12:30, combine your last stop with lunch. Walk by the river before eating near Bach Dang, or eat at Con Market and finish there."],
          bullets: [
            "8:30–9:15 · Han Market. Browse first and save heavy purchases for the end if you plan to pass back through.",
            "9:15–9:35 · Head north on Tran Phu to the museum. The time slot includes finding the entrance and crossing streets.",
            "9:35–10:50 · Da Nang Museum. Pick the galleries you most want to see and agree on an exit meeting point if your group splits up.",
            "10:50–12:30 · Walk by the river and eat near Bach Dang, or head straight to Con Market for lunch. Choose one branch to keep the morning unhurried.",
          ],
        },
        {
          id: "best-time",
          title: "When to go",
          body: "The <a href='https://danangfantasticity.com/en/discovery/famous-local-markets-in-danang'>city tourism portal</a> lists 6:00 a.m.–7:00 p.m. as Han Market’s reference hours. Individual stalls may keep their own hours. A morning start fits shopping, the museum and lunch together. On a hot day, take the open-air riverside stretch earlier and spend the later part of the morning indoors.",
          paragraphs: [
            "Check the <a href='https://nchmf.gov.vn/kttv/en-US/2/hai-chau-tp-da-nang-w55.html'>official Hai Chau forecast</a> before leaving. In light rain, shorten the walk and choose one indoor stop. If a heavy-rain or thunderstorm warning is active, skip the riverfront and follow local guidance. <a href='/en/rainy-day-itinerary/'>See the rainy-day route</a>.",
          ],
        },
        {
          id: "getting-around",
          title: "Getting to Han Market and between stops",
          body: "From Da Nang Airport, enter <strong>Han Market, 119 Tran Phu</strong> as your taxi or ride-hailing destination and choose a drop-off near the side you want to enter. If you take the bus, check the <a href='https://www.danangbus.vn/roadmap.html'>DanaBus route map</a> at the time you travel. Route 12 links the airport with central streets. Pick your stop and check the remaining walk to the market.",
          paragraphs: [
            "In central Hai Chau, use Tran Phu between the market and the museum, and Bach Dang for the riverfront. Hung Vuong takes you inland toward Con Market. Use marked crossings. If the river-side market gate is closed, go around on the outside streets. <a href='/en/getting-here/'>See more ways to reach Han Market</a>.",
          ],
        },
        {
          id: "budget",
          title: "Budget and booking checks",
          body: "Han Market and the river walk are free stops on the self-guided route. Food, shopping, rides and museum admission are separate. The <a href='https://danangfantasticity.com/tin-tuc/len-lich-kham-pha-da-nang-2026-cap-nhat-gia-ve-tham-quan-cac-diem-khu-du-lich'>city’s 2026 visitor price list</a> gives <strong>VND 50,000 per person per visit</strong> as the standard Da Nang Museum Branch 1 ticket. The <a href='https://baotangdanang.vn/'>museum</a> lists 8:00 a.m.–5:00 p.m. daily. Check the latest notice and ask at the ticket desk about any discounts or exemptions.",
          paragraphs: [
            "Separate your admission money from your food and souvenir budget. Ask for the total before adding dishes or buying multiple packs. Carry small Vietnamese dong notes and ask whether the stall accepts your preferred payment. For a ride, check the in-app fare or ask how the fare is calculated before getting in.",
          ],
        },
        {
          id: "how-long",
          title: "How much time should you leave?",
          body: "Two hours is enough for Han Market, a short river walk and a snack. Allow around four hours if you want the museum and a sit-down lunch too. If you plan to buy fabric, have something fitted or spend longer in the galleries, save Con Market for another outing. The time ranges are for planning, so you can spend longer at the stops you care about.",
        },
        {
          id: "who-should-go",
          title: "Is this the right half-day for you?",
          body: "On a first visit, one market, the museum and a short river walk give you your bearings in central Da Nang. If you are here to eat, shop for gifts at Han Market and finish with lunch at Con Market. With children, plan one break after the market. If steps are a concern, ask each venue which entrance is open and arrange a pickup close to the door. Inside the market, try one short stretch first and decide how far to go from there.",
        },
      ],
      faq: [
        {
          q: "Can I do Hai Chau in half a day?",
          a: "Yes, the district gathers many central sights, so combining Han Market, a museum and the river in half a day is convenient. If you have another appointment afterward, pick a stop you can drop, usually Con Market or the river walk.",
        },
        {
          q: "Where is Da Nang Museum and when is it open?",
          a: "The museum is in central Hai Chau. Opening hours and fees can change, so confirm before visiting. Use the Branch 1 address at 31 Tran Phu to distinguish it from the Museum of Cham Sculpture and from Branch 2.",
        },
        {
          q: "Where should I have lunch?",
          a: "The Bach Dang area has spots such as An Thoi and other choices. Confirm the address and hours before going. If your group wants to share several small dishes, Con Market is an easy place to order from different stalls.",
        },
        {
          q: "Where to go on a rainy day?",
          a: "Prioritise Da Nang Museum and other indoor spots. See the rainy-day itinerary for more options. If there are several exposed walks between your stops, choose one indoor stop where you can be dropped off and picked up at the same place.",
        },
        {
          q: "Which Han Market gate is best for meeting someone?",
          a: "Send both the street name and a map pin. Pick Tran Phu if someone is arriving by car from inland, or Bach Dang if everyone is already along the river. Text the group if on-site signs send you to another gate.",
        },
        {
          q: "Should I choose Con Market or the river walk?",
          a: "Choose Con Market if lunch is the priority. Choose the river if you have eaten and want a walk, a photo stop or somewhere to wait for your ride. Con Market is farther inland, so make it your last stop if you go.",
        },
        {
          q: "Do I need to book this itinerary in advance?",
          a: "The market and river walk require no booking. For a group museum visit or a discounted ticket, ask the museum about booking and any documents you should bring. Book the private tour separately if you want a guide.",
        },
        {
          q: "Can I bring or store a suitcase at the market?",
          a: "Leave it at your hotel or with a luggage service you have arranged. Do not count on luggage storage at the market. If you cannot drop off your bags, start with a stop where your ride can pull up easily and save the market for later.",
        },
        {
          q: "Which part works if I have a stroller?",
          a: "Start with a short riverfront stretch in dry weather and a seated stop. At the market, check the gate for steps and clear space before entering. If it is busy, one adult can shop while another waits with the stroller at an agreed spot.",
        },
        {
          q: "What if I can only start after lunch?",
          a: "Go to the museum first, then Han Market. If you need something from a specific stall, find out when it closes. Make the river your last stop if the weather suits.",
        },
        {
          q: "How should I ask for prices on dried goods or fabric?",
          a: "Ask whether the price is per pack or per kilo, then confirm the actual weight and total. For fabric, ask about the price per metre and whether it includes tailoring.",
        },
        {
          q: "How does this self-guided walk differ from the private tour?",
          a: "The walk stays around Han Market and central Hai Chau. The optional private tour visits more of Da Nang and takes about 5–6 hours. Check the pickup time and drop-off location before choosing it if you have plans later that day.",
        },
      ],
    },
  },
  {
    id: "rainy-day-itinerary",
    group: "routes",
    slug: { vi: "lich-trinh-ngay-mua", en: "rainy-day-itinerary" },
    related: ["two-hour-walk", "half-day-hai-chau", "what-to-eat"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Lộ trình ngày mưa Đà Nẵng: trong nhà quanh Chợ Hàn",
      metaDescription:
        "Ngày mưa ở Đà Nẵng làm gì: Bảo tàng Đà Nẵng, Bảo tàng Điêu khắc Chăm, Chợ Hàn trong nhà và cà phê ven sông.",
      h1: "Lộ trình ngày mưa quanh Chợ Hàn",
      lead: "Đà Nẵng mưa rào theo mùa, nhất là sau tháng 9. Nếu trời mưa, hãy ưu tiên các điểm trong nhà quanh Chợ Hàn và bờ sông.",
      sections: [
        {
          id: "trong-nha",
          title: "Điểm trong nhà",
          body: "Ưu tiên <strong>Bảo tàng Đà Nẵng</strong> và <strong>Bảo tàng Điêu khắc Chăm</strong> cho không gian khô ráo và tìm hiểu văn hóa. Cả hai đều ở khu vực trung tâm, dễ kết hợp với chợ.",
          bullets: [
            "Bảo tàng Đà Nẵng: lịch sử thành phố",
            "Bảo tàng Điêu khắc Chăm: hiện vật Chăm",
            "Chợ Hàn: dạo trong nhà chợ tránh mưa",
          ],
        },
        {
          id: "tai-cho",
          title: "Tại Chợ Hàn khi mưa",
          body: "Chợ có khu vực mái che nên vẫn đi lại được khi mưa rào. Cẩn thận nền trơn ở lối vào và mang dép chống trượt nếu có. Hỏi ban quản lý về lối đi thuận tiện.",
        },
        {
          id: "ca-phe",
          title: "Nghỉ cà phê ven sông",
          body: "Khi mưa tạnh, ghé quán cà phê gần Bạch Đằng để nghỉ và ngắm sông. Kiểm tra giờ mở cửa quán trước khi đến.",
        },
      ],
      faq: [
        {
          q: "Đà Nẵng mưa nhiều vào tháng nào?",
          a: "Mưa rào thường gặp trong mùa mưa, đặc biệt sau tháng 9. Tuy nhiên thời tiết thay đổi, nên xem dự báo trước chuyến đi.",
        },
        {
          q: "Ngày mưa có nên đi Chợ Hàn không?",
          a: "Có, chợ có mái che một phần nên vẫn đi lại được. Cẩn thận nền trơn và hỏi lối đi thuận tiện.",
        },
        {
          q: "Bảo tàng nào gần chợ nhất?",
          a: "Bảo tàng Đà Nẵng nằm trong trung tâm Hải Châu, dễ kết hợp với chợ. Bảo tàng Chăm cũng ở gần, thuận cho nửa ngày văn hóa.",
        },
        {
          q: "Nếu mưa cả ngày thì sao?",
          a: "Ưu tiên bảo tàng và không gian trong nhà, xen cà phê ven sông khi mưa tạnh.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Da Nang Rainy Day Itinerary: Indoor Spots by Han Market",
      metaDescription:
        "Rainy day in Da Nang: Da Nang Museum, Museum of Cham Sculpture, covered market and riverside coffee.",
      h1: "A rainy-day itinerary around Han Market",
      lead: "Da Nang has seasonal showers, especially after September. If it rains, prioritise indoor spots around Han Market and the river.",
      sections: [
        {
          id: "indoor",
          title: "Indoor spots",
          body: "Prioritise <strong>Da Nang Museum</strong> and the <strong>Museum of Cham Sculpture</strong> for dry space and culture. Both sit in the central area and combine easily with the market.",
          bullets: [
            "Da Nang Museum: city history",
            "Museum of Cham Sculpture: Cham artefacts",
            "Han Market: stroll under cover in rain",
          ],
        },
        {
          id: "at-market",
          title: "At Han Market in the rain",
          body: "The market has covered sections, so it stays walkable during showers. Mind slippery floors at entrances and wear grip soles if you have them. Ask management about a convenient route.",
        },
        {
          id: "coffee",
          title: "Riverside coffee break",
          body: "When the rain eases, stop at a café near Bach Dang to rest and watch the river. Check the café’s hours before you go.",
        },
      ],
      faq: [
        {
          q: "Which months are rainy in Da Nang?",
          a: "Showers are common in the rainy season, especially after September. Weather varies, so check the forecast before travelling.",
        },
        {
          q: "Should I visit Han Market on a rainy day?",
          a: "Yes, the market is partly covered so it stays walkable. Mind slippery floors and ask about a convenient route.",
        },
        {
          q: "Which museum is closest to the market?",
          a: "Da Nang Museum is in central Hai Chau and combines easily with the market. The Cham Museum is also nearby for a half-day of culture.",
        },
        {
          q: "What if it rains all day?",
          a: "Prioritise museums and indoor space, with riverside coffee when the rain eases.",
        },
      ],
    },
  },
  {
    id: "best-time-to-visit",
    group: "market",
    slug: { vi: "thoi-diem-tot-nhat", en: "best-time-to-visit" },
    related: ["opening-hours", "rainy-day-itinerary", "two-hour-walk"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Thời điểm tốt nhất đến Chợ Hàn & Đà Nẵng: mùa khô, mưa & lưu ý",
      metaDescription:
        "Gợi ý thời điểm đến Chợ Hàn và Đà Nẵng: mùa khô tháng 2–8, mùa mưa sau tháng 9. Buổi sáng đi chợ quanh năm, tránh nắng gắt.",
      h1: "Thời điểm nào tốt nhất để đến Chợ Hàn?",
      lead: "Đà Nẵng có hai mùa rõ rệt: khô và mưa. Dưới đây là gợi ý chọn thời điểm thuận tiện cho chuyến đi chợ và dạo quanh trung tâm.",
      sections: [
        {
          id: "khi-hau",
          title: "Khí hậu hai mùa",
          body: "Đà Nẵng thuộc vùng nhiệt đới gió mùa: <strong>mùa khô</strong> thường từ tháng 2 đến tháng 8, trời nắng nhiều, nóng; <strong>mùa mưa</strong> thường từ tháng 9 đến tháng 1 năm sau, có mưa rào và nguy cơ bão cao hơn vào tháng 10–12. Thời tiết thay đổi từng năm, nên xem dự báo trước chuyến đi.",
        },
        {
          id: "nen-den-luc-nao",
          title: "Nên đi chợ lúc nào?",
          body: "Đi <strong>buổi sáng</strong> nếu bạn muốn hàng tươi và không khí nhộn nhịp; đầu giờ chiều thường dễ so sánh giá và bớt đông. Tránh giữa trưa nắng gắt nếu đi bộ dài.",
          bullets: [
            "Sáng sớm: mát, hàng tươi đầy đủ",
            "Tránh giữa trưa nắng gắt nếu đi bộ dài",
            "Mùa mưa: mang ô, ưu tiên khu có mái che",
          ],
        },
        {
          id: "tet-va-le",
          title: "Lễ, tết và cao điểm",
          body: "Dịp Tết Nguyên Đán chợ có thể nghỉ hoặc mở muộn; các tháng cao điểm du lịch (hè, lễ) đông hơn. Kiểm tra thông báo của chợ trước ngày quan trọng.",
        },
      ],
      faq: [
        {
          q: "Đà Nẵng tháng mấy đẹp nhất?",
          a: "Nhiều du khách thích tháng 3–5 và tháng 8 khi thời tiết ổn định. Tuy nhiên mỗi tháng đều có điểm riêng; hãy xem dự báo trước đi.",
        },
        {
          q: "Mùa mưa có nên đi Chợ Hàn không?",
          a: "Có, chợ có khu mái che. Mang ô và tránh giờ mưa lớn. Xem thêm lộ trình ngày mưa để biết lựa chọn trong nhà.",
        },
        {
          q: "Buổi sáng hay chiều tốt hơn?",
          a: "Sáng sớm mát và hàng tươi đầy đủ; chiều ít đông hơn. Chọn theo lộ trình của bạn.",
        },
        {
          q: "Đi Chợ Hàn có tránh được bão không?",
          a: "Bão thường tập trung tháng 10–12. Theo dõi dự báo và linh hoạt kế hoạch; không nên chủ quan vào mùa này.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Best Time to Visit Han Market & Da Nang: Dry Season, Rain & Tips",
      metaDescription:
        "When to visit Han Market and Da Nang: dry season Feb–Aug, rainy after September. Go in the morning year-round and avoid the hot midday sun.",
      h1: "What is the best time to visit Han Market?",
      lead: "Da Nang has two clear seasons: dry and rainy. Here is how to pick a convenient time for the market and a central stroll.",
      sections: [
        {
          id: "climate",
          title: "Two seasons",
          body: "Da Nang is tropical monsoon: the <strong>dry season</strong> runs roughly February to August with lots of sun and heat; the <strong>rainy season</strong> runs about September to January, with showers and higher storm risk in October–December. Weather shifts year to year, so check the forecast before travelling.",
        },
        {
          id: "when",
          title: "When to go to the market?",
          body: "Visit in the <strong>morning</strong> for fresh stock and a lively atmosphere; early afternoon is often easier to compare prices and less crowded. Avoid the hot midday sun for long walks.",
          bullets: [
            "Early morning: cooler, fresh stock full",
            "Avoid the hot midday sun for long walks",
            "Rainy season: bring an umbrella, prefer covered areas",
          ],
        },
        {
          id: "holidays",
          title: "Holidays and peak season",
          body: "Around Lunar New Year the market may close or open late; summer and holiday months are busier. Check market notices before an important date.",
        },
      ],
      faq: [
        {
          q: "Which months are best in Da Nang?",
          a: "Many visitors like March–May and August when the weather is steady. Each month has its own appeal; check the forecast before you go.",
        },
        {
          q: "Should I visit Han Market in the rainy season?",
          a: "Yes, the market has covered sections. Bring an umbrella and avoid the heaviest rain. See the rainy-day itinerary for indoor options.",
        },
        {
          q: "Morning or afternoon?",
          a: "Early morning is cooler with full fresh stock; afternoon is less crowded. Choose based on your plan.",
        },
        {
          q: "Can I avoid storms?",
          a: "Storms cluster in October–December. Watch the forecast and stay flexible; do not take this season lightly.",
        },
      ],
    },
  },
  {
    id: "bargaining-tips",
    group: "shopping",
    slug: { vi: "cach-tra-gia", en: "bargaining-tips" },
    related: ["what-to-buy", "ao-dai-shopping", "money-exchange"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Cách trả giá ở Chợ Hàn: mặc cả lịch sự & hiệu quả",
      metaDescription:
        "Mẹo trả giá tại Chợ Hàn: hỏi giá, so sánh vài quầy, mặc cả lịch sự. Không ngại từ chối nếu giá chưa phù hợp.",
      h1: "Cách trả giá ở Chợ Hàn như thế nào?",
      lead: "Tại các quầy lưu niệm và hàng thủ công, hỏi giá và so sánh là chuyện bình thường. Dưới đây là cách mặc cả lịch sự và rõ ràng.",
      sections: [
        {
          id: "hoi-gia",
          title: "Bắt đầu từ giá niêm yết",
          body: "Hỏi <strong>tổng giá bằng đồng Việt Nam</strong> trước, rồi so sánh vài quầy gần nhau. Giá ở chợ thường là giá mở đầu, nên việc hỏi thêm là bình thường với hàng lưu niệm.",
        },
        {
          id: "cach-tra",
          title: "Cách mặc cả",
          body: "Trao đổi lịch sự và chỉ mua khi giá đã rõ. Nếu cảm thấy không thoải mái, bạn hoàn toàn có quyền từ chối.",
          bullets: [
            "Hỏi giá nhiều quầy trước khi quyết",
            "Đưa mức giá bạn nghĩ một cách lịch sự",
            "Mua số lượng nhiều thường dễ nói chuyện giá",
          ],
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Chỉ mua khi giá đã rõ và bạn đồng ý. Giữ hóa đơn, kiểm tra lại số tiền khi thanh toán. Nếu cần, hãy hỏi rõ ai chịu chi phí chỉnh sửa ngoài dự kiến.",
        },
      ],
      faq: [
        {
          q: "Có nên mặc cả ở Chợ Hàn không?",
          a: "Ở quầy lưu niệm và thủ công, hỏi giá và so sánh là bình thường. Hãy trao đổi lịch sự và chỉ mua khi giá rõ.",
        },
        {
          q: "Trả giá bao nhiêu là hợp lý?",
          a: "Không có mức cố định. So sánh vài quầy, bắt đầu thấp hơn một chút một cách lịch sự và điều chỉnh theo phản hồi.",
        },
        {
          q: "Mua số lượng nhiều có rẻ hơn không?",
          a: "Thường dễ thương lượng hơn khi mua nhiều, nhưng hãy thống nhất tổng giá trước khi thanh toán.",
        },
        {
          q: "Nếu người bán không đồng ý thì sao?",
          a: "Bạn có quyền từ chối và tìm quầy khác. Đừng cảm thấy ép buộc mua.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Bargaining at Han Market: Polite, Effective Haggling",
      metaDescription:
        "Haggling tips at Han Market: ask prices, compare stalls, negotiate politely. Walk away if the price is not right.",
      h1: "How do you bargain at Han Market?",
      lead: "At souvenir and handicraft stalls, asking prices and comparing is normal. Here is how to negotiate politely and clearly.",
      sections: [
        {
          id: "ask",
          title: "Start from the quoted price",
          body: "Ask the <strong>total price in Vietnamese dong</strong> first, then compare a few nearby stalls. Market prices are often opening prices, so asking further is normal for souvenirs.",
        },
        {
          id: "how",
          title: "How to negotiate",
          body: "Negotiate politely and only buy once the price is clear. If you feel uncomfortable, you are free to walk away.",
          bullets: [
            "Ask several stalls before deciding",
            "State your target price politely",
            "Buying in quantity often opens the conversation",
          ],
        },
        {
          id: "safety",
          title: "Stay safe",
          body: "Only buy once the price is clear and you agree. Keep the receipt and re-check the amount at payment. If needed, ask who covers unexpected alteration costs.",
        },
      ],
      faq: [
        {
          q: "Should I bargain at Han Market?",
          a: "At souvenir and handicraft stalls, asking and comparing is normal. Negotiate politely and only buy when the price is clear.",
        },
        {
          q: "How much should I offer?",
          a: "There is no fixed rule. Compare stalls, start a bit lower politely and adjust to the response.",
        },
        {
          q: "Is bulk cheaper?",
          a: "Quantity often makes negotiation easier, but agree the total before paying.",
        },
        {
          q: "What if the seller says no?",
          a: "You can decline and try another stall. Never feel pressured to buy.",
        },
      ],
    },
  },
  {
    id: "da-nang-cathedral",
    group: "nearby",
    slug: { vi: "nha-tho-chinh-toa", en: "da-nang-cathedral" },
    related: ["two-hour-walk", "half-day-hai-chau", "dragon-bridge"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Nhà thờ Chính tòa Đà Nẵng: địa chỉ, lịch sử & đi bộ từ Chợ Hàn",
      metaDescription:
        "Nhà thờ Chính tòa Đà Nẵng (Nhà thờ Con Gà) ở 156 Trần Phú, xây 1923. Cách Chợ Hàn khoảng 1–2 km, đi bộ được.",
      h1: "Nhà thờ Chính tòa Đà Nẵng ở đâu?",
      lead: "Nhà thờ Chính tòa Đà Nẵng, còn gọi là Nhà thờ Con Gà, là nhà thờ Công giáo nổi bật giữa trung tâm. Dưới đây là vị trí và cách đi bộ từ Chợ Hàn.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và đặc điểm",
          body: "Nhà thờ nằm tại <strong>156 Trần Phú, Hải Châu</strong>, cách Chợ Hàn khoảng 1–2 km về phía tây-bắc. Công trình theo phong cách Gothic, xây dựng từ năm 1923 thời Pháp, có tháp chuông và hình con gà trên đỉnh nên được gọi là Nhà thờ Con Gà. Khoảng cách và đường đi cụ thể thay đổi, hãy dùng bản đồ khi đến.",
        },
        {
          id: "di-bo",
          title: "Đi bộ từ Chợ Hàn",
          body: "Từ cửa Trần Phú, hướng về phía tây bắc là đến nhanh nhất. Mang bản đồ và hỏi đường nếu cần chỉ dẫn cụ thể.",
          bullets: [
            "Từ cửa Trần Phú, hướng về phía tây bắc",
            "Đi bộ khoảng 15–25 phút tùy lộ trình",
            "Mang bản đồ và hỏi đường nếu cần",
          ],
        },
        {
          id: "luu-y",
          title: "Lưu ý khi tham quan",
          body: "Giờ mở cửa và quy định trang phục có thể thay đổi; nếu vào thánh đường, hãy giữ yên lặng và tôn trọng nơi thờ tự. Xác nhận giờ hiện hành trước khi đến.",
        },
      ],
      faq: [
        {
          q: "Nhà thờ Con Gà ở đâu?",
          a: "Tại 156 Trần Phú, Hải Châu, cách Chợ Hàn khoảng 1–2 km. Dùng bản đồ để định tuyến chính xác.",
        },
        {
          q: "Tại sao gọi là Nhà thờ Con Gà?",
          a: "Trên đỉnh tháp có hình con gà (thường là gà trống), nên người dân địa phương gọi vui là Nhà thờ Con Gà.",
        },
        {
          q: "Đi bộ từ chợ mất bao lâu?",
          a: "Khoảng 15–25 phút tùy lộ trình và điểm xuất phát. Hỏi đường nếu cần chỉ dẫn cụ thể.",
        },
        {
          q: "Có cần vé vào cửa không?",
          a: "Giờ mở cửa và quy định có thể thay đổi; đây là nơi thờ tự, hãy xác nhận trước và giữ thái độ tôn trọng khi tham quan.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Da Nang Cathedral: Address, History & Walk from Han Market",
      metaDescription:
        "Da Nang Cathedral (Rooster Church) at 156 Tran Phu, built 1923. About 1–2 km from Han Market, walkable.",
      h1: "Where is Da Nang Cathedral?",
      lead: "Da Nang Cathedral, also called the Rooster Church, is a prominent Catholic church in the centre. Here is its location and the walk from Han Market.",
      sections: [
        {
          id: "location",
          title: "Location and features",
          body: "The cathedral stands at <strong>156 Tran Phu, Hai Chau</strong>, about 1–2 km northwest of Han Market. It is Gothic-style, built in 1923 during the French period, with a bell tower and a rooster figure on top that gives it the local nickname “Rooster Church”. Exact distance and route vary, so use a map on arrival.",
        },
        {
          id: "walk",
          title: "Walking from Han Market",
          body: "From the Tran Phu entrance, head northwest for the quickest route. Carry a map and ask for directions if you need specifics.",
          bullets: [
            "From the Tran Phu entrance, head northwest",
            "About a 15–25 minute walk depending on route",
            "Carry a map and ask for directions if needed",
          ],
        },
        {
          id: "visit",
          title: "Visiting notes",
          body: "Opening hours and dress rules can change; if you enter, keep quiet and respect the place of worship. Confirm current hours before going.",
        },
      ],
      faq: [
        {
          q: "Where is the Rooster Church?",
          a: "At 156 Tran Phu, Hai Chau, about 1–2 km from Han Market. Use a map for exact routing.",
        },
        {
          q: "Why is it called the Rooster Church?",
          a: "A rooster figure sits atop the tower, so locals affectionately call it the Rooster Church.",
        },
        {
          q: "How long on foot from the market?",
          a: "About 15–25 minutes depending on route and start point. Ask for directions if you need specifics.",
        },
        {
          q: "Is there an entry fee?",
          a: "Hours and rules can change; it is a place of worship, so confirm beforehand and be respectful when visiting.",
        },
      ],
    },
  },
  {
    id: "dragon-bridge",
    group: "nearby",
    slug: { vi: "cau-rong", en: "dragon-bridge" },
    related: ["two-hour-walk", "han-river-bridge", "night-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Cầu Rồng Đà Nẵng: vị trí, giờ phun lửa & đi bộ từ Chợ Hàn",
      metaDescription:
        "Cầu Rồng bắc qua sông Hàn, dài 666 m, hoàn thành 2013. Phun lửa và nước tối thứ 7, CN khoảng 21:00.",
      h1: "Cầu Rồng Đà Nẵng ở đâu và khi nào phun lửa?",
      lead: "Cầu Rồng là biểu tượng của Đà Nẵng, bắc qua sông Hàn với hình dạng con rồng. Dưới đây là vị trí và màn trình diễn cuối tuần.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và thiết kế",
          body: "Cầu Rồng bắc qua <strong>sông Hàn</strong>, nối trung tâm với khu vực phía đông, dài khoảng 666 m, hoàn thành năm 2013. Cầu có hình con rồng và là một trong những cây cầu mang tính biểu tượng của thành phố. Vị trí cụ thể dễ tìm qua bản đồ.",
        },
        {
          id: "phun-lua",
          title: "Màn phun lửa và nước",
          body: "Đây là điểm nhấn thu hút du khách vào cuối tuần. Đến sớm để chọn chỗ đứng thuận tiện và xác nhận giờ trình diễn trước khi đi.",
          bullets: [
            "Thường vào tối thứ 7 và Chủ nhật",
            "Khoảng 21:00 (giờ có thể thay đổi)",
            "Đến sớm để chọn chỗ đứng thuận tiện",
          ],
        },
        {
          id: "di-bo",
          title: "Đi bộ từ Chợ Hàn",
          body: "Từ chợ, đi về phía bờ sông Hàn rồi men theo kè về hướng cầu. Quãng đường khoảng vài phút đến hai mươi phút tùy lối đi. Hỏi đường nếu cần.",
        },
      ],
      faq: [
        {
          q: "Cầu Rồng phun lửa khi nào?",
          a: "Thường tối thứ 7 và Chủ nhật, khoảng 21:00. Giờ có thể thay đổi theo mùa và sự kiện, hãy xác nhận trước.",
        },
        {
          q: "Cầu Rồng ở đâu so với Chợ Hàn?",
          a: "Cầu bắc qua sông Hàn, cách chợ một quãng đi bộ ngắn đến trung bình. Dùng bản đồ để định tuyến.",
        },
        {
          q: "Có mất phí xem không?",
          a: "Xem cầu và màn trình diễn từ bờ sông thường là miễn phí. Xác nhận giờ trình diễn trước khi đến.",
        },
        {
          q: "Nên đứng ở đâu để xem?",
          a: "Bờ sông gần cầu hoặc các quán cà phê ven sông đều thuận tiện. Đến sớm vào cuối tuần vì đông.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Dragon Bridge Da Nang: Location, Fire Show & Walk from Han Market",
      metaDescription:
        "Dragon Bridge spans the Han River, 666 m long, completed 2013. Fire and water show on Sat & Sun nights around 21:00.",
      h1: "Where is Da Nang Dragon Bridge and when does it breathe fire?",
      lead: "The Dragon Bridge is a Da Nang icon spanning the Han River in a dragon shape. Here is its location and the weekend show.",
      sections: [
        {
          id: "location",
          title: "Location and design",
          body: "The Dragon Bridge spans the <strong>Han River</strong>, linking the centre with the eastern side, about 666 m long and completed in 2013. Shaped like a dragon, it is one of the city’s symbolic bridges. Its exact spot is easy to find on a map.",
        },
        {
          id: "show",
          title: "Fire and water show",
          body: "This is a weekend draw for visitors. Arrive early to pick a good spot and confirm the show time before going.",
          bullets: [
            "Usually Saturday and Sunday evenings",
            "Around 21:00 (time can change)",
            "Arrive early to pick a good spot",
          ],
        },
        {
          id: "walk",
          title: "Walking from Han Market",
          body: "From the market, head to the Han River embankment and follow it toward the bridge. The walk is from a few minutes to twenty depending on your route. Ask for directions if needed.",
        },
      ],
      faq: [
        {
          q: "When does the Dragon Bridge breathe fire?",
          a: "Usually Saturday and Sunday evenings around 21:00. The time can shift by season and events, so confirm beforehand.",
        },
        {
          q: "Where is it relative to Han Market?",
          a: "The bridge spans the Han River, a short to moderate walk from the market. Use a map for routing.",
        },
        {
          q: "Is there a fee to watch?",
          a: "Watching from the riverbank is generally free. Confirm the show time before going.",
        },
        {
          q: "Where should I stand to watch?",
          a: "The riverside near the bridge or riverside cafés are handy. Arrive early on weekends as it gets crowded.",
        },
      ],
    },
  },
  {
    id: "cham-museum",
    group: "nearby",
    slug: { vi: "bao-tang-cham", en: "cham-museum" },
    related: ["rainy-day-itinerary", "half-day-hai-chau", "da-nang-cathedral"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Bảo tàng Điêu khắc Chăm Đà Nẵng: hiện vật & đi bộ từ chợ",
      metaDescription:
        "Bảo tàng Điêu khắc Chăm ở 2 đường 2 Tháng 9, sở hữu bộ sưu tập điêu khắc Chăm lớn nhất. Cách Chợ Hàn khoảng 2 km.",
      h1: "Bảo tàng Điêu khắc Chăm Đà Nẵng ở đâu?",
      lead: "Bảo tàng Điêu khắc Chăm (Bảo tàng Chăm) lưu giữ bộ sưu tập điêu khắc Chăm lớn nhất thế giới. Dưới đây là vị trí và gợi ý kết hợp với Chợ Hàn.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và bộ sưu tập",
          body: "Bảo tàng nằm ở <strong>2 đường 2 Tháng 9, Hải Châu</strong>, cách Chợ Hàn khoảng 2 km. Được thành lập từ thời Pháp (đầu thế kỷ 20), nơi đây trưng bày các tượng và phù điêu Chăm từ nhiều đền tháp cổ. Giờ mở cửa và phí có thể thay đổi, hãy xác nhận trước khi đến.",
        },
        {
          id: "di-bo",
          title: "Kết hợp với chợ",
          body: "Từ chợ đi về phía tây nam là thuận tiện nhất. Bảo tàng là điểm trong nhà rất hợp cho ngày mưa hoặc trưa nắng.",
          bullets: [
            "Từ chợ đi về phía tây nam",
            "Đi bộ hoặc taxi tùy lộ trình",
            "Thuận ghép vào nửa ngày văn hóa",
          ],
        },
        {
          id: "luu-y",
          title: "Lưu ý tham quan",
          body: "Là không gian trong nhà, bảo tàng rất hợp cho ngày mưa hoặc trưa nắng. Giữ thái độ tôn trọng hiện vật và không chạm vào trưng bày.",
        },
      ],
      faq: [
        {
          q: "Bảo tàng Chăm ở đâu?",
          a: "Tại 2 đường 2 Tháng 9, Hải Châu, cách Chợ Hàn khoảng 2 km. Dùng bản đồ để định tuyến.",
        },
        {
          q: "Mở cửa khi nào và có vé không?",
          a: "Giờ mở cửa và phí có thể thay đổi; xác nhận qua kênh chính thức hoặc khi đến.",
        },
        {
          q: "Có phù hợp ngày mưa không?",
          a: "Có, đây là điểm trong nhà lý tưởng khi trời mưa hoặc nắng gắt.",
        },
        {
          q: "Mất bao lâu tham quan?",
          a: "Tùy hứng thú, thường từ 1–2 tiếng. Kết hợp với chợ thành nửa ngày văn hóa rất thuận tiện.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Museum of Cham Sculpture Da Nang: Artefacts & Walk from Market",
      metaDescription:
        "The Museum of Cham Sculpture at 2 Thang 9 Street holds the world’s largest Cham sculpture collection. About 2 km from Han Market.",
      h1: "Where is the Museum of Cham Sculpture in Da Nang?",
      lead: "The Museum of Cham Sculpture (Cham Museum) holds the world’s largest collection of Cham sculpture. Here is its location and how to pair it with Han Market.",
      sections: [
        {
          id: "location",
          title: "Location and collection",
          body: "The museum sits at <strong>2 Thang 9 Street, Hai Chau</strong>, about 2 km from Han Market. Founded in the French colonial period (early 20th century), it displays Cham statues and reliefs from ancient temples and towers. Hours and any fee can change, so confirm before visiting.",
        },
        {
          id: "walk",
          title: "Pairing with the market",
          body: "From the market head southwest for the most convenient route. As an indoor space, the museum suits rainy days or hot midday.",
          bullets: [
            "From the market head southwest",
            "Walk or taxi depending on route",
            "Easy to fold into a half-day of culture",
          ],
        },
        {
          id: "visit",
          title: "Visiting notes",
          body: "As an indoor space, the museum suits rainy days or hot midday. Respect the artefacts and do not touch the displays.",
        },
      ],
      faq: [
        {
          q: "Where is the Cham Museum?",
          a: "At 2 Thang 9 Street, Hai Chau, about 2 km from Han Market. Use a map for routing.",
        },
        {
          q: "When is it open and is there a fee?",
          a: "Hours and any fee can change; confirm via official channels or on arrival.",
        },
        {
          q: "Good for a rainy day?",
          a: "Yes, it is an ideal indoor stop when it rains or is very hot.",
        },
        {
          q: "How long does a visit take?",
          a: "Depending on interest, usually 1–2 hours. Combine with the market for a convenient half-day of culture.",
        },
      ],
    },
  },
  {
    id: "han-river-bridge",
    group: "nearby",
    slug: { vi: "cau-song-han", en: "han-river-bridge" },
    related: ["dragon-bridge", "two-hour-walk", "night-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Cầu Sông Hàn Đà Nẵng: cây cầu quay & xem vào ban đêm",
      metaDescription:
        "Cầu Sông Hàn là cầu quay đầu tiên của Việt Nam, biểu tượng Đà Nẵng. Xoay nhịp giữa đêm để tàu qua.",
      h1: "Cầu Sông Hàn Đà Nẵng có gì đặc biệt?",
      lead: "Cầu Sông Hàn là cây cầu quay đầu tiên của Việt Nam và là biểu tượng của Đà Nẵng. Dưới đây là đặc điểm và cách xem vào ban đêm.",
      sections: [
        {
          id: "dac-diem",
          title: "Đặc điểm nổi bật",
          body: "Cầu Sông Hàn hoàn thành cuối thập niên 1990, là <strong>cây cầu quay đầu tiên của Việt Nam</strong>: một nhịp cầu xoay để tàu lớn đi qua vào ban đêm. Cây cầu gắn liền với hình ảnh Đà Nẵng hiện đại.",
        },
        {
          id: "xem-dem",
          title: "Xem cầu quay",
          body: "Nhịp thường xoay vào khoảng nửa đêm và đường bị đóng trong lúc xoay. Thời gian cụ thể có thể thay đổi theo ngày.",
          bullets: [
            "Nhịp thường xoay vào khoảng nửa đêm",
            "Phần đường bị đóng khi xoay",
            "Thời gian cụ thể có thể thay đổi theo ngày",
          ],
        },
        {
          id: "vi-tri",
          title: "Vị trí và đi bộ",
          body: "Cầu bắc qua sông Hàn, cách Chợ Hàn khoảng 1–2 km về phía đông. Từ chợ đi bộ ra bờ sông rồi men theo kè về hướng cầu rất thuận tiện.",
        },
      ],
      faq: [
        {
          q: "Cầu Sông Hàn xoay lúc mấy giờ?",
          a: "Nhịp thường xoay vào khoảng nửa đêm và đường bị đóng trong lúc xoay. Thời gian cụ thể có thể thay đổi, hãy xác nhận trước.",
        },
        {
          q: "Cầu Sông Hàn ở đâu?",
          a: "Bắc qua sông Hàn, cách Chợ Hàn khoảng 1–2 km về phía đông. Dùng bản đồ khi đến.",
        },
        {
          q: "Có mất phí không?",
          a: "Đứng xem từ bờ sông thường miễn phí. Kiểm tra lịch xoay trước khi đi.",
        },
        {
          q: "Khác gì Cầu Rồng?",
          a: "Cầu Rồng nổi bật với hình rồng và màn phun lửa cuối tuần; Cầu Sông Hàn nổi bật với nhịp quay giữa đêm. Cả hai đều qua sông Hàn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Han River Bridge Da Nang: The Swing Bridge & Night View",
      metaDescription:
        "Han River Bridge is Vietnam’s first swing bridge and a Da Nang symbol. A span rotates at night to let ships pass.",
      h1: "What is special about Da Nang’s Han River Bridge?",
      lead: "The Han River Bridge is Vietnam’s first swing bridge and a symbol of Da Nang. Here are its features and how to watch it at night.",
      sections: [
        {
          id: "feature",
          title: "Distinctive feature",
          body: "Completed in the late 1990s, the Han River Bridge is the <strong>first swing bridge in Vietnam</strong>: a span rotates at night to let large ships pass. The bridge is tied to Da Nang’s modern identity.",
        },
        {
          id: "watch",
          title: "Watching the swing",
          body: "The span usually rotates around midnight and the roadway closes during the rotation. The exact time can vary by day.",
          bullets: [
            "The span usually rotates around midnight",
            "Roadway closes during the rotation",
            "The exact time can vary by day",
          ],
        },
        {
          id: "location",
          title: "Location and walk",
          body: "The bridge crosses the Han River, about 1–2 km east of Han Market. From the market, walk to the river and follow the embankment toward the bridge — very convenient.",
        },
      ],
      faq: [
        {
          q: "What time does the Han River Bridge rotate?",
          a: "The span usually rotates around midnight and the road closes during rotation. The exact time can vary, so confirm beforehand.",
        },
        {
          q: "Where is the Han River Bridge?",
          a: "It crosses the Han River, about 1–2 km east of Han Market. Use a map on arrival.",
        },
        {
          q: "Is there a fee?",
          a: "Watching from the riverbank is generally free. Check the rotation schedule before going.",
        },
        {
          q: "How is it different from Dragon Bridge?",
          a: "Dragon Bridge stands out for its dragon shape and weekend fire show; Han River Bridge stands out for its midnight swing. Both cross the Han River.",
        },
      ],
    },
  },
  {
    id: "con-market",
    group: "nearby",
    slug: { vi: "cho-con", en: "con-market" },
    related: ["han-market-vs-con-market", "getting-here", "half-day-hai-chau"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Chợ Cồn Đà Nẵng: địa chỉ, thực phẩm & khác gì Chợ Hàn",
      metaDescription:
        "Chợ Cồn ở 4 Hùng Vương, chợ truyền thống lớn với khu thực phẩm tươi và ăn uống. Cách Chợ Hàn khoảng 2 km.",
      h1: "Chợ Cồn Đà Nẵng có gì đặc biệt?",
      lead: "Chợ Cồn là một trong những chợ truyền thống lớn nhất Đà Nẵng, được người địa phương biết đến với khu thực phẩm. Dưới đây là vị trí và điểm nhấn.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và không gian",
          body: "Chợ Cồn nằm tại <strong>4 Hùng Vương, Hải Châu</strong>, cách Chợ Hàn khoảng 2 km về phía tây. Chợ rộng, nhiều khu vực, với trọng tâm là thực phẩm tươi và các món ăn sáng, trưa.",
        },
        {
          id: "hang-hoa",
          title: "Hàng hóa và ăn uống",
          body: "Chợ Cồn mạnh về thực phẩm tươi và các món ăn địa phương. Xem thêm trang so sánh Chợ Hàn và Chợ Cồn để chọn chợ phù hợp với lộ trình.",
          bullets: [
            "Thực phẩm tươi: rau, thịt, hải sản",
            "Ăn sáng, trưa đa dạng",
            "Vải và đồ khô cũng có một phần",
          ],
        },
        {
          id: "di-chuyen",
          title: "Di chuyển",
          body: "Từ Chợ Hàn có thể đi taxi hoặc ứng dụng khoảng vài phút đến mười mấy phút. Xe buýt cần tra tuyến hiện hành. Hỏi giá và thời gian trước khi lên xe.",
        },
      ],
      faq: [
        {
          q: "Chợ Cồn ở đâu?",
          a: "Tại 4 Hùng Vương, Hải Châu, cách Chợ Hàn khoảng 2 km về phía tây. Dùng bản đồ để định tuyến.",
        },
        {
          q: "Chợ Cồn có nhiều đồ ăn không?",
          a: "Có, khu thực phẩm và các món ăn sáng trưa rất phổ biến. Đây là điểm hấp dẫn với người địa phương.",
        },
        {
          q: "Khác gì Chợ Hàn?",
          a: "Chợ Hàn gần sông và thiên du lịch; Chợ Cồn sâu nội thành, mạnh thực phẩm tươi. Xem trang so sánh để rõ hơn.",
        },
        {
          q: "Mất bao lâu từ Chợ Hàn?",
          a: "Bằng taxi hoặc ứng dụng khoảng vài phút đến mười mấy phút tùy đường. Hỏi tuyến buýt hiện hành nếu đi xe buýt.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Con Market Da Nang: Address, Food & How It Differs from Han Market",
      metaDescription:
        "Con Market at 4 Hung Vuong, a large traditional market strong on fresh food and eats. About 2 km from Han Market.",
      h1: "What is special about Con Market in Da Nang?",
      lead: "Con Market is one of Da Nang’s largest traditional markets, well known among locals for its food section. Here is its location and highlights.",
      sections: [
        {
          id: "location",
          title: "Location and space",
          body: "Con Market is at <strong>4 Hung Vuong, Hai Chau</strong>, about 2 km west of Han Market. It is large with many sections, centred on fresh food and morning and midday dishes.",
        },
        {
          id: "goods",
          title: "Goods and food",
          body: "Con Market is strong on fresh food and local dishes. See the Han vs Con comparison to pick the right market for your route.",
          bullets: [
            "Fresh food: vegetables, meat, seafood",
            "Varied breakfast and lunch",
            "Some fabrics and dry goods too",
          ],
        },
        {
          id: "getting",
          title: "Getting there",
          body: "From Han Market, a taxi or app ride is a few to fifteen minutes. For buses, check current routes. Ask the fare and time before boarding.",
        },
      ],
      faq: [
        {
          q: "Where is Con Market?",
          a: "At 4 Hung Vuong, Hai Chau, about 2 km west of Han Market. Use a map for routing.",
        },
        {
          q: "Does Con Market have lots of food?",
          a: "Yes, the fresh-food section and breakfast or lunch dishes are very popular. It appeals to locals.",
        },
        {
          q: "How is it different from Han Market?",
          a: "Han Market is by the river and tourist-leaning; Con Market is inland and strong on fresh food. The comparison page explains more.",
        },
        {
          q: "How long from Han Market?",
          a: "By taxi or app, a few to fifteen minutes depending on route. Ask for active bus routes if taking the bus.",
        },
      ],
    },
  },
  {
    id: "my-khe-beach",
    group: "nearby",
    slug: { vi: "bien-my-khe", en: "my-khe-beach" },
    related: ["half-day-hai-chau", "best-time-to-visit", "son-tra-peninsula"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Bãi biển Mỹ Khê Đà Nẵng: vị trí & đi từ Chợ Hàn",
      metaDescription:
        "Bãi biển Mỹ Khê cách Chợ Hàn khoảng 3–5 km về phía đông, cát mịn, phù hợp tắm biển. Đi taxi hoặc ứng dụng.",
      h1: "Bãi biển Mỹ Khê ở đâu?",
      lead: "Bãi biển Mỹ Khê là một trong những bãi biển nổi tiếng nhất Đà Nẵng, cách trung tâm một quãng ngắn. Dưới đây là vị trí và cách đi từ Chợ Hàn.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và đặc điểm",
          body: "Mỹ Khê nằm về <strong>phía đông Đà Nẵng</strong>, cách Chợ Hàn khoảng 3–5 km. Bãi cát mịn, thoải, được nhiều báo chí du lịch nhắc đến là bãi biển đẹp. Giờ và dịch vụ bãi biển thay đổi, hãy xác nhận khi đến.",
        },
        {
          id: "di-chuyen",
          title: "Di chuyển từ chợ",
          body: "Từ Chợ Hàn nên đi taxi hoặc ứng dụng vì quãng đường vài km. Xe buýt cần hỏi tuyến hiện hành.",
          bullets: [
            "Taxi/ứng dụng: vài phút đến mười lăm phút",
            "Xe buýt: hỏi tuyến hiện hành",
            "Đi bộ khá xa, nên dùng phương tiện",
          ],
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn biển",
          body: "Bơi theo sự an toàn, chú ý cờ hiệu và cảnh báo sóng. Giữ đồ cá nhân, bôi kem chống nắng. Xem dự báo thời tiết trước khi xuống biển.",
        },
      ],
      faq: [
        {
          q: "Bãi biển Mỹ Khê cách Chợ Hàn bao xa?",
          a: "Khoảng 3–5 km về phía đông. Bằng taxi hoặc ứng dụng mất vài phút đến mười lăm phút.",
        },
        {
          q: "Mỹ Khê có đẹp không?",
          a: "Bãi cát mịn và thoải, được nhiều báo chí du lịch nhắc đến. Trải nghiệm tùy thời tiết và mùa.",
        },
        {
          q: "Có nên đi bộ từ chợ không?",
          a: "Khá xa để đi bộ; nên dùng taxi, ứng dụng hoặc xe buýt. Hỏi tuyến hiện hành nếu đi xe buýt.",
        },
        {
          q: "Có an toàn cho gia đình không?",
          a: "Chú ý cờ hiệu an toàn và hướng dẫn của nhân viên cứu hộ nếu có. Luôn để mắt đến trẻ nhỏ.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "My Khe Beach Da Nang: Location & Getting from Han Market",
      metaDescription:
        "My Khe Beach is about 3–5 km east of Han Market, with soft sand and swimming. Take a taxi or app ride.",
      h1: "Where is My Khe Beach?",
      lead: "My Khe Beach is one of Da Nang’s most famous beaches, a short distance from the centre. Here is its location and how to get there from Han Market.",
      sections: [
        {
          id: "location",
          title: "Location and features",
          body: "My Khe lies <strong>east of Da Nang</strong>, about 3–5 km from Han Market. It has soft, gently sloping sand and is often cited by travel media as a beautiful beach. Beach hours and services change, so confirm on arrival.",
        },
        {
          id: "getting",
          title: "Getting from the market",
          body: "From Han Market, a taxi or app ride is best as the distance is a few km. For buses, ask for current routes.",
          bullets: [
            "Taxi/app: a few to fifteen minutes",
            "Bus: ask for current routes",
            "Walking is far; use transport",
          ],
        },
        {
          id: "safety",
          title: "Beach safety",
          body: "Swim where it is safe, mind warning flags and surf. Keep valuables close and use sunscreen. Check the weather forecast before heading to the water.",
        },
      ],
      faq: [
        {
          q: "How far is My Khe Beach from Han Market?",
          a: "About 3–5 km east. By taxi or app it takes a few to fifteen minutes.",
        },
        {
          q: "Is My Khe beautiful?",
          a: "It has soft, sloping sand and is often cited by travel media. The experience depends on weather and season.",
        },
        {
          q: "Should I walk from the market?",
          a: "It is too far to walk; use a taxi, app or bus. Ask for active routes if taking the bus.",
        },
        {
          q: "Is it safe for families?",
          a: "Mind safety flags and any lifeguard guidance. Always watch children closely.",
        },
      ],
    },
  },
  {
    id: "son-tra-peninsula",
    group: "nearby",
    slug: { vi: "ban-dao-son-tra", en: "son-tra-peninsula" },
    related: ["half-day-hai-chau", "my-khe-beach"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Bán đảo Sơn Trà Đà Nẵng: chùa Linh Ứng & thiên nhiên",
      metaDescription:
        "Bán đảo Sơn Trà cách trung tâm khoảng 10 km đông bắc, có chùa Linh Ứng và tượng Phật Bà cao nhất. Kết hợp với Mỹ Khê.",
      h1: "Bán đảo Sơn Trà có gì?",
      lead: "Bán đảo Sơn Trà nằm về phía đông bắc Đà Nẵng, là khu thiên nhiên với chùa Linh Ứng và tượng Phật Bà lớn. Dưới đây là gợi ý tham quan.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và điểm nhấn",
          body: "Sơn Trà cách trung tâm Đà Nẵng khoảng <strong>10 km về phía đông bắc</strong>, là bán đảo rừng nguyên sinh với đỉnh cao. Tại đây có chùa Linh Ứng với tượng Phật Bà Quan Âm cao khoảng 67 m — trong những tượng cao nhất Việt Nam. Khoảng cách và đường lên đỉnh thay đổi, hãy dùng bản đồ.",
        },
        {
          id: "tham-quan",
          title: "Gợi ý tham quan",
          body: "Từ Chợ Hàn nên đi taxi hoặc ứng dụng vì quãng đường khoảng 10 km. Kết hợp với bãi biển Mỹ Khê thành nửa ngày ven biển rất thuận tiện.",
          bullets: [
            "Chùa Linh Ứng và tượng Phật Bà",
            "Đường lên đỉnh ngắm toàn cảnh",
            "Rừng tự nhiên, khỉ và chim",
          ],
        },
        {
          id: "di-chuyen",
          title: "Di chuyển",
          body: "Từ Chợ Hàn nên đi taxi hoặc ứng dụng, quãng đường khoảng 10 km. Hỏi giá trước khi lên xe.",
        },
      ],
      faq: [
        {
          q: "Sơn Trà cách trung tâm bao xa?",
          a: "Khoảng 10 km về phía đông bắc Đà Nẵng. Dùng bản đồ để định tuyến lên đỉnh.",
        },
        {
          q: "Có tượng Phật Bà cao bao nhiêu?",
          a: "Tượng Phật Bà Quan Âm tại chùa Linh Ứng cao khoảng 67 m, trong những tượng cao nhất Việt Nam. Số liệu mang tính tham khảo.",
        },
        {
          q: "Có nên đi cùng Mỹ Khê không?",
          a: "Có, hai điểm gần nhau, dễ ghép thành nửa ngày ven biển.",
        },
        {
          q: "Đi bằng gì từ Chợ Hàn?",
          a: "Nên đi taxi hoặc ứng dụng vì quãng đường khoảng 10 km. Hỏi giá trước khi lên xe.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Son Tra Peninsula Da Nang: Linh Ung Pagoda & Nature",
      metaDescription:
        "Son Tra Peninsula is about 10 km northeast of the centre, with Linh Ung Pagoda and a tall Lady Buddha. Pair with My Khe Beach.",
      h1: "What is on Son Tra Peninsula?",
      lead: "Son Tra Peninsula sits northeast of Da Nang, a natural area with Linh Ung Pagoda and a tall Lady Buddha statue. Here are visiting ideas.",
      sections: [
        {
          id: "location",
          title: "Location and highlights",
          body: "Son Tra is about <strong>10 km northeast of central Da Nang</strong>, a forested peninsula with a high peak. It has Linh Ung Pagoda with a Lady Buddha statue about 67 m tall — among the tallest in Vietnam. Distance and the road up vary, so use a map.",
        },
        {
          id: "visit",
          title: "Visiting ideas",
          body: "From Han Market, take a taxi or app as the distance is about 10 km. Pair it with My Khe Beach for a convenient coastal half-day.",
          bullets: [
            "Linh Ung Pagoda and the Lady Buddha",
            "The road to the peak for views",
            "Forest, monkeys and birds",
          ],
        },
        {
          id: "getting",
          title: "Getting there",
          body: "From Han Market, take a taxi or app; the distance is about 10 km. Agree the fare before boarding.",
        },
      ],
      faq: [
        {
          q: "How far is Son Tra from the centre?",
          a: "About 10 km northeast of Da Nang. Use a map to route up the peak.",
        },
        {
          q: "How tall is the Lady Buddha?",
          a: "The Lady Buddha at Linh Ung Pagoda is about 67 m tall, among the tallest in Vietnam. Treat the figure as a reference.",
        },
        {
          q: "Should I combine it with My Khe?",
          a: "Yes, the two are close and easy to fold into a coastal half-day.",
        },
        {
          q: "How do I get there from Han Market?",
          a: "Take a taxi or app as the distance is about 10 km. Agree the fare before boarding.",
        },
      ],
    },
  },
  {
    id: "money-exchange",
    group: "market",
    slug: { vi: "doi-tien", en: "money-exchange" },
    related: ["getting-here", "what-to-buy", "bargaining-tips"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Đổi tiền gần Chợ Hàn: ngân hàng, ATM & lưu ý",
      metaDescription:
        "Đổi tiền gần Chợ Hàn: ngân hàng và tiệm vàng trên Trần Phú, ATM phổ biến. So sánh tỷ giá và giữ biên lai.",
      h1: "Đổi tiền gần Chợ Hàn như thế nào?",
      lead: "Quanh Chợ Hàn có các ngân hàng, tiệm vàng và ATM thuận tiện cho du khách. Dưới đây là lưu ý đổi tiền an toàn.",
      sections: [
        {
          id: "lua-chon",
          title: "Các lựa chọn",
          body: "Dọc <strong>Trần Phú</strong> và khu vực trung tâm có ngân hàng, tiệm vàng và máy ATM. Ngân hàng thường có tỷ giá niêm yết rõ ràng; tiệm vàng cũng đổi ngoại tệ nhưng hãy so sánh trước.",
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Chỉ đổi khi tỷ giá đã rõ và bạn đồng ý. Giữ biên lai, kiểm tra lại số tiền khi nhận.",
          bullets: [
            "So sánh tỷ giá trước khi đổi",
            "Giữ biên lai và kiểm tra số tiền",
            "Tránh đổi nơi không rõ nguồn gốc",
          ],
        },
        {
          id: "tai-atm",
          title: "Dùng ATM",
          body: "Máy ATM phổ biến quanh chợ; kiểm tra phí và hạn mức với ngân hàng của bạn. Báo ngay nếu thẻ bị nuốt hoặc giao dịch lạ.",
        },
      ],
      faq: [
        {
          q: "Đổi tiền ở đâu gần Chợ Hàn?",
          a: "Dọc Trần Phú có ngân hàng, tiệm vàng và ATM. So sánh tỷ giá trước khi quyết định.",
        },
        {
          q: "Tiệm vàng có đổi ngoại tệ không?",
          a: "Nhiều tiệm vàng đổi ngoại tệ, nhưng hãy so sánh tỷ giá và chỉ đổi nơi rõ ràng.",
        },
        {
          q: "Dùng ATM có an toàn không?",
          a: "ATM phổ biến quanh chợ; kiểm tra phí và hạn mức với ngân hàng bạn. Báo ngay nếu có sự cố.",
        },
        {
          q: "Có nên đổi trước khi vào chợ không?",
          a: "Tiện nếu bạn cần tiền lẻ mua sắm. Đổi tại nơi uy tín và giữ biên lai.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Money Exchange Near Han Market: Banks, ATMs & Tips",
      metaDescription:
        "Exchange money near Han Market: banks and gold shops on Tran Phu, common ATMs. Compare rates and keep receipts.",
      h1: "How do you exchange money near Han Market?",
      lead: "Around Han Market are banks, gold shops and ATMs convenient for visitors. Here are safe money-exchange notes.",
      sections: [
        {
          id: "options",
          title: "Your options",
          body: "Along <strong>Tran Phu</strong> and the centre are banks, gold shops and ATMs. Banks usually post clear rates; gold shops also exchange currency but compare first.",
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Only exchange once the rate is clear and you agree. Keep the receipt and check the amount.",
          bullets: [
            "Compare rates before exchanging",
            "Keep the receipt and check the amount",
            "Avoid unclear or unofficial sources",
          ],
        },
        {
          id: "atm",
          title: "Using ATMs",
          body: "ATMs are common around the market; check fees and limits with your bank. Report at once if your card is retained or a transaction looks wrong.",
        },
      ],
      faq: [
        {
          q: "Where can I exchange money near Han Market?",
          a: "Along Tran Phu there are banks, gold shops and ATMs. Compare rates before deciding.",
        },
        {
          q: "Do gold shops exchange foreign currency?",
          a: "Many do, but compare rates and only use a clear, reputable place.",
        },
        {
          q: "Is using an ATM safe?",
          a: "ATMs are common around the market; check fees and limits with your bank. Report any issue at once.",
        },
        {
          q: "Should I exchange before shopping?",
          a: "Handy if you need small cash for shopping. Use a reputable place and keep the receipt.",
        },
      ],
    },
  },
  {
    id: "night-market",
    group: "food",
    slug: { vi: "cho-dem", en: "night-market" },
    related: ["two-hour-walk", "dragon-bridge", "coffee-near-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Chợ đêm Đà Nẵng gần Chợ Hàn: chợ đêm Sơn Trà & bờ sông",
      metaDescription:
        "Gợi ý chợ đêm Đà Nẵng: Chợ đêm Sơn Trà gần Cầu Rồng, hàng ăn uống và quà lưu niệm. Xác nhận giờ trước khi đi.",
      h1: "Chợ đêm Đà Nẵng ở đâu gần Chợ Hàn?",
      lead: "Đà Nẵng có các khu chợ đêm với ăn uống và hàng lưu niệm. Dưới đây là gợi ý gần Chợ Hàn và bờ sông Hàn.",
      sections: [
        {
          id: "cho-dem",
          title: "Các khu chợ đêm",
          body: "Một điểm được nhắc đến là <strong>Chợ đêm Sơn Trà</strong> gần khu vực Cầu Rồng và bờ sông, với các quầy ăn uống, đồ lưu niệm. Giờ mở cửa và hàng quán thay đổi, nên xác nhận khi đến.",
        },
        {
          id: "di-bo",
          title: "Đi bộ từ chợ",
          body: "Từ chợ ra bờ sông Hàn rồi men theo kè về hướng Cầu Rồng rất thuận tiện. Quãng đường ngắn đến trung bình.",
          bullets: [
            "Từ chợ ra bờ sông Hàn",
            "Men theo kè về hướng Cầu Rồng",
            "Quãng đường ngắn đến trung bình",
          ],
        },
        {
          id: "mon-an",
          title: "Món ăn và lưu ý",
          body: "Chợ đêm thường có hải sản, đồ nướng và quà lưu niệm. Hỏi giá trước khi dùng, chọn quầy đông khách và giữ đồ cá nhân.",
        },
      ],
      faq: [
        {
          q: "Đà Nẵng có chợ đêm nào gần Chợ Hàn?",
          a: "Chợ đêm Sơn Trà gần Cầu Rồng và bờ sông là một điểm được nhắc đến. Xác nhận giờ vì có thể thay đổi.",
        },
        {
          q: "Chợ đêm bán gì?",
          a: "Ăn uống, hải sản, đồ nướng và quà lưu niệm. Hỏi giá trước khi mua.",
        },
        {
          q: "Đi bộ từ Chợ Hàn có tiện không?",
          a: "Từ chợ ra bờ sông rồi men theo kè về hướng Cầu Rồng rất thuận tiện, quãng ngắn đến trung bình.",
        },
        {
          q: "Có an toàn không?",
          a: "Khu vực trung tâm và bờ sông thường đông, nhưng hãy giữ đồ cá nhân và chọn quầy đông khách.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Da Nang Night Market Near Han Market: Son Tra Night Market & Riverfront",
      metaDescription:
        "Night market ideas in Da Nang: Son Tra Night Market near Dragon Bridge with food and souvenirs. Confirm hours before going.",
      h1: "Where are Da Nang night markets near Han Market?",
      lead: "Da Nang has night-market areas with food and souvenirs. Here are suggestions near Han Market and the Han River.",
      sections: [
        {
          id: "markets",
          title: "Night-market areas",
          body: "One mentioned spot is <strong>Son Tra Night Market</strong> near the Dragon Bridge and river, with food stalls and souvenirs. Hours and stalls change, so confirm on arrival.",
        },
        {
          id: "walk",
          title: "Walking from the market",
          body: "From the market to the Han River then along the embankment toward Dragon Bridge is very handy, a short to moderate walk.",
          bullets: [
            "From the market to the Han River",
            "Follow the embankment toward Dragon Bridge",
            "A short to moderate walk",
          ],
        },
        {
          id: "food",
          title: "Food and notes",
          body: "Night markets usually have seafood, grills and souvenirs. Ask prices before eating, pick busy stalls and keep valuables close.",
        },
      ],
      faq: [
        {
          q: "Is there a night market near Han Market?",
          a: "Son Tra Night Market near Dragon Bridge and the river is one mentioned spot. Confirm hours as they can change.",
        },
        {
          q: "What do night markets sell?",
          a: "Food, seafood, grills and souvenirs. Ask prices before buying.",
        },
        {
          q: "Is walking from Han Market convenient?",
          a: "From the market to the river then along the embankment toward Dragon Bridge is very handy, a short to moderate walk.",
        },
        {
          q: "Is it safe?",
          a: "The central area and riverfront are usually busy, but keep valuables close and pick busy stalls.",
        },
      ],
    },
  },
  {
    id: "danang-museum",
    group: "nearby",
    slug: { vi: "bao-tang-da-nang", en: "danang-museum" },
    related: ["rainy-day-itinerary", "half-day-hai-chau", "cham-museum"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Bảo tàng Đà Nẵng: lịch sử thành phố & đi bộ từ chợ",
      metaDescription:
        "Bảo tàng Đà Nẵng ở 24 Trần Phú, giới thiệu lịch sử và văn hóa địa phương. Cách Chợ Hàn gần, thuận ngày mưa.",
      h1: "Bảo tàng Đà Nẵng ở đâu?",
      lead: "Bảo tàng Đà Nẵng giới thiệu lịch sử và văn hóa thành phố, là điểm trong nhà thuận tiện quanh Chợ Hàn. Dưới đây là vị trí và gợi ý.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và nội dung",
          body: "Bảo tàng nằm tại <strong>24 Trần Phú, Hải Châu</strong>, gần Chợ Hàn. Nơi đây trưng bày hiện vật về lịch sử và văn hóa Đà Nẵng qua các thời kỳ. Giờ mở cửa và phí có thể thay đổi, hãy xác nhận trước khi đến.",
        },
        {
          id: "di-bo",
          title: "Kết hợp với chợ",
          body: "Từ chợ đi bộ hoặc taxi rất gần. Bảo tàng là điểm trong nhà lý tưởng khi trời mưa hoặc trưa nắng.",
          bullets: [
            "Từ chợ đi bộ hoặc taxi rất gần",
            "Thuận ghép vào nửa ngày văn hóa",
            "Là điểm trú mưa lý tưởng",
          ],
        },
        {
          id: "luu-y",
          title: "Lưu ý tham quan",
          body: "Là không gian trong nhà, bảo tàng rất hợp cho ngày mưa hoặc trưa nắng. Giữ thái độ tôn trọng hiện vật.",
        },
      ],
      faq: [
        {
          q: "Bảo tàng Đà Nẵng ở đâu?",
          a: "Tại 24 Trần Phú, Hải Châu, gần Chợ Hàn. Dùng bản đồ để định tuyến.",
        },
        {
          q: "Mở cửa khi nào và có vé không?",
          a: "Giờ mở cửa và phí có thể thay đổi; xác nhận qua kênh chính thức hoặc khi đến.",
        },
        {
          q: "Có phù hợp ngày mưa không?",
          a: "Có, đây là điểm trong nhà lý tưởng khi trời mưa hoặc nắng gắt.",
        },
        {
          q: "Mất bao lâu tham quan?",
          a: "Tùy hứng thú, thường 1–2 tiếng. Kết hợp với chợ và Bảo tàng Chăm thành nửa ngày văn hóa.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Da Nang Museum: City History & Walk from Market",
      metaDescription:
        "Da Nang Museum at 24 Tran Phu introduces local history and culture. Close to Han Market, handy on a rainy day.",
      h1: "Where is Da Nang Museum?",
      lead: "Da Nang Museum introduces the city’s history and culture, a convenient indoor spot around Han Market. Here is its location and suggestions.",
      sections: [
        {
          id: "location",
          title: "Location and content",
          body: "The museum is at <strong>24 Tran Phu, Hai Chau</strong>, close to Han Market. It displays artefacts on Da Nang’s history and culture across periods. Hours and any fee can change, so confirm before visiting.",
        },
        {
          id: "walk",
          title: "Pairing with the market",
          body: "A short walk or taxi from the market. As an indoor space, the museum suits rainy days or hot midday.",
          bullets: [
            "A short walk or taxi from the market",
            "Easy to fold into a half-day of culture",
            "An ideal rainy-day stop",
          ],
        },
        {
          id: "visit",
          title: "Visiting notes",
          body: "As an indoor space, the museum suits rainy days or hot midday. Respect the artefacts.",
        },
      ],
      faq: [
        {
          q: "Where is Da Nang Museum?",
          a: "At 24 Tran Phu, Hai Chau, close to Han Market. Use a map for routing.",
        },
        {
          q: "When is it open and is there a fee?",
          a: "Hours and any fee can change; confirm via official channels or on arrival.",
        },
        {
          q: "Good for a rainy day?",
          a: "Yes, it is an ideal indoor stop when it rains or is very hot.",
        },
        {
          q: "How long does a visit take?",
          a: "Depending on interest, usually 1–2 hours. Combine with the market and Cham Museum for a half-day of culture.",
        },
      ],
    },
  },
  {
    id: "street-food-around-han-market",
    group: "food",
    slug: { vi: "cac-mon-an-duong-pho-gan-cho-han", en: "street-food-around-han-market" },
    related: ["what-to-eat", "coffee-near-han-market", "lunch-near-han-market", "vegetarian-near-han-market", "seafood-near-han-market", "two-hour-walk"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Ăn vặt quanh Chợ Hàn Đà Nẵng: gợi ý món & lưu ý",
      metaDescription:
        "Gợi ý món ăn vặt quanh Chợ Hàn: bánh, chè, trái cây và đồ nướng. Hỏi giá, chọn quầy đông khách và kiểm tra vệ sinh trước khi ăn.",
      h1: "Ăn vặt quanh Chợ Hàn: gợi ý và lưu ý",
      lead: "Xung quanh Chợ Hàn có nhiều quầy ăn vặt từ bánh, chè đến trái cây và đồ nướng. Dưới đây là gợi ý chọn món và những điều nên xác nhận trước khi ăn.",
      sections: [
        {
          id: "mon-goi-y",
          title: "Món ăn vặt phổ biến",
          body: "Khu vực quanh chợ thường có bánh địa phương, chè, trái cây theo mùa và một số món nướng. Món cụ thể thay đổi theo ngày và mùa, nên hỏi người bán món nào đang bán.",
          bullets: [
            "Bánh & chè: hỏi thành phần đường, đậu, nước cốt",
            "Trái cây: chọn mùa, kiểm tra độ chín",
            "Đồ nướng: hỏi giá từng xiên và thời gian phục vụ",
          ],
        },
        {
          id: "chon-quay",
          title: "Cách chọn quầy",
          body: "Chọn quầy sạch sẽ, đông khách và còn hàng tươi. Nếu có dị ứng, hãy hỏi rõ thành phần trước khi ăn. Uống nước đóng chai hoặc đun sôi nếu không chắc nguồn nước.",
        },
        {
          id: "gia-ca",
          title: "Giá và thanh toán",
          body: "Hỏi giá trước khi ngồi, vì một số quầy tính theo món hoặc phần. Giữ tiền lẻ để thanh toán thuận tiện. So sánh vài quầy gần nhau để biết mức hợp lý.",
        },
      ],
      faq: [
        {
          q: "Quanh Chợ Hàn có nhiều món ăn vặt không?",
          a: "Có, từ bánh, chè, trái cây đến đồ nướng. Món cụ thể thay đổi theo ngày, nên hỏi người bán khi đến.",
        },
        {
          q: "Giá ăn vặt có đắt không?",
          a: "Mức giá thay đổi theo quầy và món. Hỏi giá trước khi dùng và so sánh vài chỗ để tránh nhầm.",
        },
        {
          q: "Có an toàn cho du khách không?",
          a: "Chọn quầy sạch, đông khách và hỏi kỹ thành phần nếu dị ứng. Cẩm nang không xác nhận an toàn tuyệt đối; hãy tự đánh giá.",
        },
        {
          q: "Nên ăn lúc nào trong ngày?",
          a: "Buổi sáng và đầu giờ chiều thường đông và tươi nhất. Tránh sát giờ chợ dọn nếu bạn cần món cụ thể.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Street Food around Han Market Da Nang: Snacks & Tips",
      metaDescription:
        "Snack ideas around Han Market: local cakes, sweet soup, fruit and grilled items. Ask prices, pick busy stalls and check hygiene before eating.",
      h1: "Street food around Han Market: ideas and tips",
      lead: "Around Han Market you’ll find many snack stalls, from local cakes and sweet soup to fruit and grilled items. Here are ideas for choosing dishes and what to confirm before you eat.",
      sections: [
        {
          id: "dishes",
          title: "Common snacks",
          body: "The area around the market usually has local cakes, sweet soups (chè), seasonal fruit and some grilled items. Specific dishes change by day and season, so ask the seller what is available.",
          bullets: [
            "Cakes & sweet soup: ask about sugar, beans, coconut milk",
            "Fruit: choose the season, check ripeness",
            "Grilled items: ask price per skewer and serving time",
          ],
        },
        {
          id: "stalls",
          title: "How to pick a stall",
          body: "Choose a clean, busy stall with fresh stock. If you have allergies, ask about ingredients before eating. Drink bottled or boiled water if you are unsure of the source.",
        },
        {
          id: "prices",
          title: "Prices and payment",
          body: "Ask the price before sitting down, as some stalls charge per dish or portion. Keep small change handy. Compare a few nearby stalls to gauge a fair range.",
        },
      ],
      faq: [
        {
          q: "Is there plenty of street food around Han Market?",
          a: "Yes, from cakes and sweet soup to fruit and grilled items. Dishes change daily, so ask the seller on arrival.",
        },
        {
          q: "Is street food expensive?",
          a: "Prices vary by stall and dish. Ask before eating and compare a few places to avoid surprises.",
        },
        {
          q: "Is it safe for visitors?",
          a: "Pick clean, busy stalls and ask about ingredients if you have allergies. This guide does not guarantee absolute safety; use your own judgement.",
        },
        {
          q: "When in the day is best to eat?",
          a: "Mornings and early afternoons are usually busiest and freshest. Avoid arriving right at closing time if you need a specific item.",
        },
      ],
    },
  },
  {
    id: "seafood-near-han-market",
    group: "food",
    slug: { vi: "hai-san-gan-cho-han", en: "seafood-near-han-market" },
    related: ["what-to-eat", "street-food-around-han-market", "my-khe-beach", "lunch-near-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Hải sản gần Chợ Hàn Đà Nẵng: gợi ý & lưu ý",
      metaDescription:
        "Gợi ý ăn hải sản gần Chợ Hàn: nhà hàng ven sông, khu vực biển và chợ hải sản. Hỏi giá, kiểm tra tươi và xác nhận trước khi đặt.",
      h1: "Hải sản gần Chợ Hàn: gợi ý và lưu ý",
      lead: "Đà Nẵng giáp biển nên hải sản có mặt từ chợ đến nhà hàng ven sông và bãi biển. Dưới đây là gợi ý chọn nơi và những điểm cần xác nhận.",
      sections: [
        {
          id: "khu-vuc",
          title: "Các khu vực phổ biến",
          body: "Gần Chợ Hàn có các nhà hàng hải sản dọc theo sông Hàn và khu vực gần biển. Khoảng cách và loại hình thay đổi, nên dùng bản đồ để định tuyến từ chợ.",
          bullets: [
            "Nhà hàng ven sông: dễ đi từ chợ, xem giờ phục vụ",
            "Khu vực biển: tươi hơn nhưng xa hơn, tính thêm di chuyển",
            "Chợ hải sản: tự chọn rồi nhờ chế biến tại một số nơi",
          ],
        },
        {
          id: "chon-hai-san",
          title: "Chọn và kiểm tra",
          body: "Hỏi giá theo kg hoặc theo món, và xác nhận phí chế biến nếu có. Kiểm tra độ tươi và nguồn gốc nếu có thể. Giá có thể thay đổi theo mùa và loại hải sản.",
        },
        {
          id: "gia-ca",
          title: "Giá và xác nhận",
          body: "Giá hải sản thường không cố định. Hãy hỏi tổng chi phí, đơn vị tính và xác nhận lại trước khi đặt món để tránh nhầm lẫn.",
        },
      ],
      faq: [
        {
          q: "Gần Chợ Hàn có ăn hải sản được không?",
          a: "Có, Đà Nẵng giáp biển nên có nhà hàng hải sản quanh chợ, ven sông và gần bãi biển. Khoảng cách thay đổi, hãy dùng bản đồ.",
        },
        {
          q: "Hải sản có đắt không?",
          a: "Giá thay đổi theo mùa, loại và cách chế biến. Hỏi tổng chi phí và xác nhận trước khi đặt.",
        },
        {
          q: "Có nên chọn hải sản sống không?",
          a: "Nếu thích tươi, hãy kiểm tra độ tươi và nguồn gốc. Cẩm nang không xác nhận chất lượng cụ thể; hãy tự đánh giá.",
        },
        {
          q: "Đi biển ăn hải sản có tiện không?",
          a: "Khu vực biển thường tươi hơn nhưng xa chợ hơn, nên tính thêm thời gian di chuyển. Xác nhận giờ mở cửa trước khi đi.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Seafood near Han Market Da Nang: Ideas & Tips",
      metaDescription:
        "Seafood ideas near Han Market: riverside restaurants, beach areas and seafood markets. Ask prices, check freshness and confirm before ordering.",
      h1: "Seafood near Han Market: ideas and tips",
      lead: "Da Nang sits on the coast, so seafood appears from markets to riverside restaurants and the beach. Here are ideas for choosing a spot and what to confirm.",
      sections: [
        {
          id: "areas",
          title: "Common areas",
          body: "Near Han Market there are seafood restaurants along the Han River and around the beach areas. Distance and style vary, so use a map to route from the market.",
          bullets: [
            "Riverside restaurants: easy from the market, check serving hours",
            "Beach areas: fresher but farther, add travel time",
            "Seafood markets: pick then have it cooked at some spots",
          ],
        },
        {
          id: "choose",
          title: "Choosing and checking",
          body: "Ask the price per kg or per dish, and confirm any cooking fee if applicable. Check freshness and origin where possible. Prices can change by season and species.",
        },
        {
          id: "prices",
          title: "Prices and confirmation",
          body: "Seafood prices are rarely fixed. Ask the total cost, the unit and confirm again before ordering to avoid confusion.",
        },
      ],
      faq: [
        {
          q: "Can I eat seafood near Han Market?",
          a: "Yes, Da Nang is coastal, so seafood restaurants sit around the market, along the river and near the beach. Distances vary, so use a map.",
        },
        {
          q: "Is seafood expensive?",
          a: "Prices change by season, species and preparation. Ask the total and confirm before ordering.",
        },
        {
          q: "Should I pick live seafood?",
          a: "If you prefer fresh, check freshness and origin. This guide does not confirm specific quality; use your own judgement.",
        },
        {
          q: "Is it convenient to eat seafood at the beach?",
          a: "Beach areas are often fresher but farther from the market, so allow extra travel time. Confirm opening hours before going.",
        },
      ],
    },
  },
  {
    id: "vietnamese-coffee-guide",
    group: "food",
    slug: { vi: "ca-phe-viet-nam", en: "vietnamese-coffee-guide" },
    related: ["coffee-near-han-market", "what-to-eat", "street-food-around-han-market", "photo-spots"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Cà phê Việt Nam gần Chợ Hàn: phin, sữa đá & gợi ý",
      metaDescription:
        "Tìm hiểu cà phê Việt Nam quanh Chợ Hàn: phin, cà phê sữa đá, cốt dừa. Cách gọi, chọn quán và lưu ý đường đi.",
      h1: "Cà phê Việt Nam: phin, sữa đá và gợi ý",
      lead: "Việt Nam nổi tiếng với cà phê phin và cà phê sữa đá. Quanh Chợ Hàn có nhiều quán cà phê từ truyền thống đến hiện đại. Dưới đây là gợi ý chọn và gọi món.",
      sections: [
        {
          id: "cac-loai",
          title: "Các loại phổ biến",
          body: "Cà phê phin là cách pha truyền thống dùng bộ lọc nhỏ giọt từ từ. Cà phê sữa đá trộn cà phê đen với sữa đặc và đá. Một số quán cũng có cà phê cốt dừa hoặc trứng tùy công thức.",
          bullets: [
            "Cà phê đen (phin): đậm, ít ngọt",
            "Cà phê sữa đá: ngọt, béo từ sữa đặc",
            "Cà phê cốt dừa / trứng: tùy quán, hỏi trước",
          ],
        },
        {
          id: "goi-mon",
          title: "Cách gọi và chọn quán",
          body: "Hỏi rõ cà phê phin hay máy, có đường/sữa không. Quán truyền thống thường phục vụ chậm hơn quán hiện đại. Chọn chỗ có không gian phù hợp để nghỉ chân sau khi đi chợ.",
        },
        {
          id: "luu-y",
          title: "Lưu ý",
          body: "Cà phê Việt Nam thường mạnh do dùng robusta. Nếu nhạy cảm caffeine, hãy hỏi tỷ lệ hoặc chọn ít hơn. Giá dao động theo quán, hỏi trước khi gọi.",
        },
      ],
      faq: [
        {
          q: "Cà phê Việt Nam khác gì cà phê bình thường?",
          a: "Phổ biến nhất là phin nhỏ giọt và cà phê sữa đá với sữa đặc. Hạt thường là robusta, vị đậm và mạnh hơn nhiều giống khác.",
        },
        {
          q: "Quanh Chợ Hàn có quán cà phê không?",
          a: "Có, từ quán vỉa hè truyền thống đến quán hiện đại. Khoảng cách gần chợ, dễ ghé sau khi mua sắm.",
        },
        {
          q: "Cà phê sữa đá là gì?",
          a: "Là cà phê pha với sữa đặc và đá, vị ngọt béo. Một số nơi còn có cà phê cốt dừa hoặc trứng tùy công thức.",
        },
        {
          q: "Có cà phê ít caffeine không?",
          a: "Hãy hỏi quán về tỷ lệ hoặc chọn cà phê ít hơn. Cẩm nang không xác nhận hàm lượng cụ thể; tự chọn theo sở thích.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Vietnamese Coffee near Han Market: Phin, Milk Coffee & Tips",
      metaDescription:
        "Vietnamese coffee around Han Market: phin drip, iced milk coffee, coconut. How to order, pick a café and notes on getting there.",
      h1: "Vietnamese coffee: phin, iced milk and ideas",
      lead: "Vietnam is known for phin-drip coffee and iced milk coffee. Around Han Market you’ll find cafés from traditional to modern. Here are ideas for choosing and ordering.",
      sections: [
        {
          id: "types",
          title: "Common styles",
          body: "Phin coffee is the traditional slow drip through a small filter. Iced milk coffee mixes black coffee with condensed milk and ice. Some cafés also offer coconut or egg coffee depending on their recipe.",
          bullets: [
            "Black phin: strong, lightly sweet",
            "Iced milk coffee: sweet, creamy from condensed milk",
            "Coconut / egg coffee: varies by café, ask first",
          ],
        },
        {
          id: "order",
          title: "How to order and choose",
          body: "Clarify whether the coffee is phin or machine-made, and with sugar/milk. Traditional spots usually serve slower than modern ones. Pick a place with a comfortable space to rest after the market.",
        },
        {
          id: "notes",
          title: "Notes",
          body: "Vietnamese coffee is often strong because it uses robusta. If you are caffeine-sensitive, ask about the ratio or choose a lighter option. Prices vary by café, so ask before ordering.",
        },
      ],
      faq: [
        {
          q: "How is Vietnamese coffee different?",
          a: "The most common styles are the small phin drip and iced milk coffee with condensed milk. The beans are usually robusta, giving a stronger, bolder taste.",
        },
        {
          q: "Are there cafés around Han Market?",
          a: "Yes, from sidewalk traditional spots to modern cafés. They are close to the market, easy to visit after shopping.",
        },
        {
          q: "What is iced milk coffee?",
          a: "It is coffee mixed with condensed milk and ice, sweet and creamy. Some places also serve coconut or egg coffee by recipe.",
        },
        {
          q: "Is there a low-caffeine option?",
          a: "Ask the café about the ratio or choose a lighter option. This guide does not confirm specific caffeine levels; choose to taste.",
        },
      ],
    },
  },
  {
    id: "vegetarian-near-han-market",
    group: "food",
    slug: { vi: "mon-chay-gan-cho-han", en: "vegetarian-near-han-market" },
    related: ["what-to-eat", "street-food-around-han-market", "lunch-near-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Món chay gần Chợ Hàn Đà Nẵng: gợi ý & lưu ý",
      metaDescription:
        "Gợi ý ăn chay quanh Chợ Hàn: quán chay, ngày rằm và món từ rau củ. Hỏi kỹ thành phần và xác nhận trước khi ăn.",
      h1: "Món chay gần Chợ Hàn: gợi ý và lưu ý",
      lead: "Việt Nam có nhiều lựa chọn ăn chay, đặc biệt vào các ngày rằm và mùng một âm lịch. Quanh Chợ Hàn có quán chay và món từ rau củ. Dưới đây là gợi ý và lưu ý.",
      sections: [
        {
          id: "ngay-chay",
          title: "Ngày chay và quán",
          body: "Nhiều người ăn chay vào rằm (ngày 15 âm lịch) và mùng một. Quanh chợ thường có quán chay phục vụ suốt hoặc theo ngày. Hãy hỏi người bán để biết quán nào đang mở.",
          bullets: [
            "Quán chay: hỏi giờ phục vụ, thực đơn",
            "Món từ đậu, rau củ: phổ biến và dễ tìm",
            "Ngày rằm: nhiều lựa chọn hơn bình thường",
          ],
        },
        {
          id: "chon-mon",
          title: "Chọn món và xác nhận",
          body: "Với món chay, hãy hỏi kỹ có dùng nước mắm, hành hay trứng không nếu bạn kiêng. Kiểm tra không gian sạch sẽ và đông khách. Giá thường rõ ràng, nhưng vẫn nên hỏi trước.",
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Chọn quầy sạch, đông khách và hỏi thành phần nếu dị ứng. Cẩm nang không xác nhận an toàn tuyệt đối; hãy tự đánh giá.",
        },
      ],
      faq: [
        {
          q: "Gần Chợ Hàn có ăn chay được không?",
          a: "Có, Việt Nam có nhiều lựa chọn chay, nhất là ngày rằm và mùng một. Quanh chợ có quán chay và món rau củ.",
        },
        {
          q: "Ngày nào dễ tìm món chay nhất?",
          a: "Các ngày rằm (15 âm lịch) và mùng một thường có nhiều quán mở hơn. Ngày thường cũng có quán chay, hãy hỏi người bán.",
        },
        {
          q: "Món chay có dùng nước mắm không?",
          a: "Một số món chay vẫn dùng nước mắm chay hoặc gia vị có thể không phù hợp. Hãy hỏi kỹ thành phần nếu bạn kiêng.",
        },
        {
          q: "Giá món chay có đắt không?",
          a: "Giá thường rõ ràng và phải chăng. Hỏi trước khi gọi để tránh nhầm.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Vegetarian Food near Han Market Da Nang: Ideas & Tips",
      metaDescription:
        "Vegetarian ideas near Han Market: vegetarian eateries, full-moon days and vegetable dishes. Ask about ingredients and confirm before eating.",
      h1: "Vegetarian food near Han Market: ideas and tips",
      lead: "Vietnam offers many vegetarian options, especially on the full-moon (rằm) and first-day lunar dates. Around Han Market you’ll find vegetarian eateries and plant-based dishes. Here are ideas and notes.",
      sections: [
        {
          id: "days",
          title: "Vegetarian days and spots",
          body: "Many people eat vegetarian on the full moon (15th lunar day) and the first day. Around the market there are eateries that serve all day or by date. Ask sellers which are open.",
          bullets: [
            "Vegetarian eateries: ask hours and menu",
            "Tofu, vegetable dishes: common and easy to find",
            "Full-moon days: more options than usual",
          ],
        },
        {
          id: "choose",
          title: "Choosing and confirming",
          body: "For vegetarian dishes, ask whether fish sauce, onion or egg is used if you avoid them. Check for a clean, busy space. Prices are usually clear, but still ask first.",
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Pick clean, busy stalls and ask about ingredients if you have allergies. This guide does not guarantee absolute safety; use your own judgement.",
        },
      ],
      faq: [
        {
          q: "Can I eat vegetarian near Han Market?",
          a: "Yes, Vietnam has many vegetarian choices, especially on full-moon and first-day lunar dates. Around the market there are vegetarian eateries and plant dishes.",
        },
        {
          q: "When is vegetarian food easiest to find?",
          a: "Full-moon (15th lunar) and first-day dates usually have more eateries open. Ordinary days also have options; ask sellers.",
        },
        {
          q: "Do vegetarian dishes use fish sauce?",
          a: "Some vegetarian dishes still use vegetarian fish sauce or seasonings that may not suit you. Ask about ingredients if you avoid them.",
        },
        {
          q: "Is vegetarian food expensive?",
          a: "Prices are usually clear and reasonable. Ask before ordering to avoid confusion.",
        },
      ],
    },
  },
  {
    id: "souvenirs-and-gifts",
    group: "shopping",
    slug: { vi: "qua-luu-niem-va-qua-tang", en: "souvenirs-and-gifts" },
    related: ["what-to-buy", "ao-dai-shopping", "local-snacks-to-buy", "han-market-vs-con-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Quà lưu niệm & quà tặng Chợ Hàn: gợi ý & lưu ý",
      metaDescription:
        "Gợi ý quà lưu niệm ở Chợ Hàn: nón lá, tranh sơn mài, thổ cẩm, cà phê. So sánh vài quầy và hỏi rõ nguồn gốc trước khi mua.",
      h1: "Quà lưu niệm và quà tặng ở Chợ Hàn",
      lead: "Chợ Hàn có nhiều lựa chọn quà tặng từ thủ công đến đặc sản. Dưới đây là gợi ý chọn quà và cách mua không nhầm.",
      sections: [
        {
          id: "goi-y",
          title: "Gợi ý quà tặng",
          body: "Các mặt hàng thường gặp gồm nón lá, tranh sơn mài, đồ thổ cẩm, cà phê và đồ khô. Mẫu mã và hàng có sẵn thay đổi theo ngày, nên so sánh vài quầy.",
          bullets: [
            "Thủ công: hỏi chất liệu, cách bảo quản",
            "Đặc sản: kiểm tra hạn dùng, bao bì",
            "Quà nhỏ: dễ mang, dễ gói gọn",
          ],
        },
        {
          id: "so-sanh",
          title: "So sánh và hỏi giá",
          body: "Tại các quầy lưu niệm, việc hỏi giá và so sánh là bình thường. Hỏi tổng giá bằng đồng Việt Nam, số lượng và xác nhận lại khi thanh toán. Trao đổi lịch sự và chỉ mua khi giá đã rõ.",
        },
        {
          id: "hai-quan",
          title: "Lưu ý mang về",
          body: "Nếu mua thực phẩm khô mang về nước ngoài, hãy kiểm tra quy định hải quan nơi đến. Giữ bao bì gốc và hóa đơn nếu cần trình khi xuất cảnh.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn có quà lưu niệm gì?",
          a: "Các mặt hàng phổ biến gồm nón lá, tranh sơn mài, thổ cẩm, cà phê và đồ khô. So sánh vài quầy và hỏi rõ nguồn gốc.",
        },
        {
          q: "Có nên mặc cả quà lưu niệm không?",
          a: "Ở quầy lưu niệm, hỏi giá và so sánh là bình thường. Trao đổi lịch sự và chỉ mua khi giá đã rõ.",
        },
        {
          q: "Mua quà mang về nước ngoài có được không?",
          a: "Tùy quy định hải quan nơi đến, nhất là thực phẩm khô. Kiểm tra trước, giữ bao bì gốc và hóa đơn.",
        },
        {
          q: "Quà nào dễ mang nhất?",
          a: "Đồ nhỏ, nhẹ như nón lá, cà phê gói hoặc tranh nhỏ thường dễ mang và đóng gói gọn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Souvenirs & Gifts at Han Market: Ideas & Tips",
      metaDescription:
        "Souvenir ideas at Han Market: conical hats, lacquerware, textiles, coffee. Compare a few stalls and ask about origin before buying.",
      h1: "Souvenirs and gifts at Han Market",
      lead: "Han Market offers many gift choices, from handicrafts to local specialties. Here are ideas for choosing gifts and buying without confusion.",
      sections: [
        {
          id: "ideas",
          title: "Gift ideas",
          body: "Common items include conical hats (nón lá), lacquerware, textiles, coffee and dry goods. Styles and stock change by day, so compare a few stalls.",
          bullets: [
            "Handicrafts: ask material and care",
            "Specialties: check expiry and packaging",
            "Small gifts: easy to carry and pack",
          ],
        },
        {
          id: "compare",
          title: "Compare and ask prices",
          body: "At souvenir stalls, asking and comparing prices is normal. Ask the total in Vietnamese dong, the quantity, and confirm when paying. Negotiate politely and buy only when the price is clear.",
        },
        {
          id: "customs",
          title: "Taking gifts home",
          body: "If buying dried food to take abroad, check the destination’s customs rules. Keep original packaging and receipts in case you need to declare at exit.",
        },
      ],
      faq: [
        {
          q: "What souvenirs does Han Market have?",
          a: "Popular items include conical hats, lacquerware, textiles, coffee and dry goods. Compare a few stalls and ask about origin.",
        },
        {
          q: "Should I bargain for souvenirs?",
          a: "At souvenir stalls, asking and comparing prices is normal. Negotiate politely and buy only when the price is clear.",
        },
        {
          q: "Can I take gifts abroad?",
          a: "It depends on destination customs, especially for dried food. Check first and keep original packaging and receipts.",
        },
        {
          q: "Which gifts are easiest to carry?",
          a: "Small, light items like conical hats, packaged coffee or small paintings are usually easy to pack.",
        },
      ],
    },
  },
  {
    id: "local-snacks-to-buy",
    group: "shopping",
    slug: { vi: "do-an-vat-mua-ve", en: "local-snacks-to-buy" },
    related: ["what-to-buy", "souvenirs-and-gifts", "street-food-around-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Đồ ăn vặt mua về từ Chợ Hàn: gợi ý & bảo quản",
      metaDescription:
        "Gợi ý mua đồ ăn vặt về: bánh, mứt, hạt, cà phê. Kiểm tra hạn dùng, bao bì và quy định hải quan trước khi mua.",
      h1: "Đồ ăn vặt mua về từ Chợ Hàn",
      lead: "Ngoài quà lưu niệm, Chợ Hàn có đồ ăn vặt đóng gói để mang về. Dưới đây là gợi ý chọn và bảo quản.",
      sections: [
        {
          id: "goi-y",
          title: "Gợi ý món đóng gói",
          body: "Các món thường gặp gồm bánh, mứt, hạt và cà phê đóng gói. Hàng có sẵn thay đổi theo ngày, nên chọn bao bì còn nguyên và rõ nguồn gốc.",
          bullets: [
            "Bánh & mứt: kiểm tra hạn dùng",
            "Hạt & cà phê: chọn bao bì kín, rõ nhãn",
            "Đồ khô: hỏi cách bảo quản",
          ],
        },
        {
          id: "chon-mua",
          title: "Cách chọn và hỏi giá",
          body: "Hỏi giá theo gói và số lượng, so sánh vài quầy. Kiểm tra bao bì nguyên vẹn và hạn sử dụng trước khi mua. Giữ biên lai nếu cần đổi trả.",
        },
        {
          id: "hai-quan",
          title: "Lưu ý mang về nước ngoài",
          body: "Thực phẩm khô đóng gói vẫn có thể bị hạn chế khi mang qua biên giới. Kiểm tra quy định hải quan nơi đến và giữ bao bì gốc để trình bày khi cần.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn có đồ ăn vặt đóng gói không?",
          a: "Có, như bánh, mứt, hạt và cà phê đóng gói. Chọn bao bì còn nguyên và rõ nguồn gốc.",
        },
        {
          q: "Mua về có bị hải quan giữ không?",
          a: "Thực phẩm khô có thể bị giới hạn tùy nơi đến. Kiểm tra quy định và giữ bao bì gốc.",
        },
        {
          q: "Bảo quản đồ ăn vặt thế nào?",
          a: "Để nơi khô ráo, tránh ánh nắng và kiểm tra hạn dùng. Hỏi người bán cách bảo quản cụ thể.",
        },
        {
          q: "Giá đồ ăn vặt có rõ không?",
          a: "Hỏi giá theo gói và số lượng, so sánh vài quầy để biết mức hợp lý.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Local Snacks to Buy at Han Market: Ideas & Storage",
      metaDescription:
        "Snacks to take home from Han Market: cakes, jams, nuts, coffee. Check expiry, packaging and customs rules before buying.",
      h1: "Local snacks to buy from Han Market",
      lead: "Beyond souvenirs, Han Market has packaged snacks to take home. Here are ideas for choosing and storing them.",
      sections: [
        {
          id: "ideas",
          title: "Packaged snack ideas",
          body: "Common items include cakes, jams, nuts and packaged coffee. Stock changes daily, so choose intact packaging with a clear origin.",
          bullets: [
            "Cakes & jams: check expiry",
            "Nuts & coffee: sealed, labelled packaging",
            "Dry goods: ask about storage",
          ],
        },
        {
          id: "choose",
          title: "How to choose and ask",
          body: "Ask the price per pack and quantity, and compare a few stalls. Check that packaging is intact and within date before buying. Keep the receipt in case of returns.",
        },
        {
          id: "customs",
          title: "Taking snacks abroad",
          body: "Even packaged dried food may be restricted across borders. Check the destination’s customs rules and keep original packaging to show if needed.",
        },
      ],
      faq: [
        {
          q: "Does Han Market have packaged snacks?",
          a: "Yes, such as cakes, jams, nuts and packaged coffee. Choose intact packaging with a clear origin.",
        },
        {
          q: "Will customs hold my snacks?",
          a: "Dried food may be limited depending on the destination. Check the rules and keep original packaging.",
        },
        {
          q: "How do I store the snacks?",
          a: "Keep them dry, away from sunlight and check the expiry. Ask the seller for specific storage tips.",
        },
        {
          q: "Are snack prices clear?",
          a: "Ask the price per pack and quantity, and compare a few stalls to gauge a fair range.",
        },
      ],
    },
  },
  {
    id: "from-danang-airport",
    group: "transport",
    slug: { vi: "tu-san-bay-da-nang", en: "from-danang-airport" },
    related: ["getting-here", "grab-and-taxi", "money-exchange", "from-hoi-an"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Từ sân bay Đà Nẵng đến Chợ Hàn: khoảng cách & cách đi",
      metaDescription:
        "Đi từ sân bay Đà Nẵng đến Chợ Hàn: taxi, Grab và khoảng cách. Ước tính thời gian, hỏi giá và xác nhận trước khi lên xe.",
      h1: "Từ sân bay Đà Nẵng đến Chợ Hàn",
      lead: "Sân bay Quốc tế Đà Nẵng cách Chợ Hàn chỉ vài kilomet, thuận tiện bằng taxi hoặc ứng dụng gọi xe. Dưới đây là gợi ý và lưu ý.",
      sections: [
        {
          id: "khoang-cach",
          title: "Khoảng cách và thời gian",
          body: "Sân bay nằm về phía tây bắc trung tâm, cách Chợ Hàn khoảng vài kilomet. Thời gian di chuyển thường ngắn, nhưng thay đổi theo giao thông và giờ cao điểm. Hãy hỏi tài xế hoặc ứng dụng để biết ước tính cụ thể.",
          bullets: [
            "Khoảng cách: vài km từ chợ",
            "Thời gian: thay đổi theo giờ, đường sá",
            "Cao điểm: có thể lâu hơn bình thường",
          ],
        },
        {
          id: "cach-di",
          title: "Các cách di chuyển",
          body: "Taxi và các ứng dụng gọi xe phổ biến ở Đà Nẵng. Hãy xác nhận giá trước khi lên xe hoặc dùng ứng dụng hiển thị giá ước tính. Một số khách sạn cũng hỗ trợ đưa đón, hãy hỏi nơi lưu trú.",
        },
        {
          id: "luu-y",
          title: "Lưu ý khi đi",
          body: "Chọn phương tiện có định giá rõ ràng. Giữ địa chỉ chợ (119 Trần Phú, Hải Châu) và dùng bản đồ để theo dõi lộ trình. Xác nhận lại điểm đến với tài xế nếu cần.",
        },
      ],
      faq: [
        {
          q: "Từ sân bay Đà Nẵng đi Chợ Hàn bao xa?",
          a: "Khoảng vài kilomet, thời gian thường ngắn nhưng thay đổi theo giao thông. Hỏi tài xế hoặc ứng dụng để biết ước tính.",
        },
        {
          q: "Nên đi taxi hay Grab từ sân bay?",
          a: "Cả hai đều phổ biến. Dùng ứng dụng để xem giá ước tính hoặc xác nhận giá taxi trước khi lên xe.",
        },
        {
          q: "Có xe buýt từ sân bay không?",
          a: "Có một số tuyến xe buýt công cộng, nhưng lộ trình và giờ thay đổi. Hãy hỏi thông tin tại sân bay hoặc dùng bản đồ trước khi đi.",
        },
        {
          q: "Giá đi từ sân bay có cố định không?",
          a: "Giá có thể thay đổi theo phương tiện và giờ. Xác nhận trước khi lên xe để tránh nhầm.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "From Da Nang Airport to Han Market: Distance & Options",
      metaDescription:
        "Getting from Da Nang Airport to Han Market: taxi, ride apps and distance. Estimate time, ask fares and confirm before boarding.",
      h1: "From Da Nang Airport to Han Market",
      lead: "Da Nang International Airport is only a few kilometres from Han Market, easily reached by taxi or ride-hailing apps. Here are ideas and notes.",
      sections: [
        {
          id: "distance",
          title: "Distance and time",
          body: "The airport sits northwest of the centre, a few kilometres from Han Market. Travel time is usually short but varies with traffic and peak hours. Ask the driver or app for a specific estimate.",
          bullets: [
            "Distance: a few km from the market",
            "Time: varies by hour and roads",
            "Peak hours: may take longer",
          ],
        },
        {
          id: "options",
          title: "Ways to get there",
          body: "Taxis and ride-hailing apps are common in Da Nang. Confirm the fare before boarding or use an app that shows an estimate. Some hotels also offer transfers; ask your accommodation.",
        },
        {
          id: "notes",
          title: "Travel notes",
          body: "Pick transport with a clear price. Keep the market address (119 Tran Phu, Hai Chau) and use a map to follow the route. Reconfirm the destination with the driver if needed.",
        },
      ],
      faq: [
        {
          q: "How far is Han Market from Da Nang Airport?",
          a: "A few kilometres; travel time is usually short but varies with traffic. Ask the driver or app for an estimate.",
        },
        {
          q: "Taxi or Grab from the airport?",
          a: "Both are common. Use an app for an estimate or confirm the taxi fare before boarding.",
        },
        {
          q: "Is there a bus from the airport?",
          a: "Some public bus routes exist, but schedules and routes change. Ask at the airport or check a map before going.",
        },
        {
          q: "Is the airport fare fixed?",
          a: "Fares can vary by mode and hour. Confirm before boarding to avoid confusion.",
        },
      ],
    },
  },
  {
    id: "grab-and-taxi",
    group: "transport",
    slug: { vi: "grab-va-taxi", en: "grab-and-taxi" },
    related: ["getting-here", "from-danang-airport", "money-exchange", "from-hoi-an"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Grab & taxi ở Đà Nẵng: cách gọi & lưu ý",
      metaDescription:
        "Dùng Grab và taxi tại Đà Nẵng: gọi xe qua ứng dụng, xác nhận giá và điểm đón. Lưu ý an toàn và thanh toán khi đi Chợ Hàn.",
      h1: "Grab và taxi ở Đà Nẵng",
      lead: "Grab và taxi là cách phổ biến để đi quanh Đà Nẵng, kể cả đến Chợ Hàn. Dưới đây là cách gọi xe và lưu ý.",
      sections: [
        {
          id: "goi-xe",
          title: "Cách gọi xe",
          body: "Ứng dụng gọi xe hiển thị giá ước tính và điểm đón trước khi bạn xác nhận. Taxi có thể gọi tại điểm đỗ hoặc qua tổng đài. Hãy kiểm tra tên tài xế và biển số nếu dùng ứng dụng.",
          bullets: [
            "Grab: xem giá, chọn điểm, theo dõi xe",
            "Taxi: xác nhận giá hoặc đồng hồ",
            "Điểm đón: rõ ràng, dễ tìm",
          ],
        },
        {
          id: "gia-ca",
          title: "Giá và thanh toán",
          body: "Với ứng dụng, giá thường hiển thị trước. Với taxi, hãy xác nhận dùng đồng hồ hoặc giá thỏa thuận trước khi lên xe. Giữ địa chỉ chợ để nhập chính xác.",
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Chọn phương tiện có thông tin rõ ràng, chia sẻ lộ trình nếu cần. Kiểm tra biển số và theo dõi đường đi trên bản đồ. Xác nhận điểm đến trước khi xuống xe.",
        },
      ],
      faq: [
        {
          q: "Ở Đà Nẵng có dùng Grab được không?",
          a: "Có, các ứng dụng gọi xe phổ biến và tiện lợi, bao gồm cả đi Chợ Hàn. Giá thường hiển thị trước khi xác nhận.",
        },
        {
          q: "Taxi có tin cậy không?",
          a: "Taxi có mặt tại Đà Nẵng, nhưng hãy xác nhận giá hoặc đồng hồ trước khi lên xe để tránh nhầm.",
        },
        {
          q: "Giá Grab có cố định không?",
          a: "Giá ước tính thay đổi theo khoảng cách, giờ và nhu cầu. Xem trên ứng dụng trước khi đặt.",
        },
        {
          q: "Có nên trả tiền mặt hay qua ứng dụng?",
          a: "Tùy bạn; ứng dụng thường cho thanh toán trong app, còn taxi có thể thu tiền mặt. Xác nhận trước khi đi.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Grab & Taxis in Da Nang: How to Book & Tips",
      metaDescription:
        "Using Grab and taxis in Da Nang: book via app, confirm fare and pickup. Safety and payment notes for reaching Han Market.",
      h1: "Grab and taxis in Da Nang",
      lead: "Grab and taxis are common ways to get around Da Nang, including to Han Market. Here is how to book and what to note.",
      sections: [
        {
          id: "book",
          title: "How to book",
          body: "Ride apps show an estimated fare and pickup point before you confirm. Taxis can be hailed at stands or by phone. Check the driver name and plate if using an app.",
          bullets: [
            "Grab: view price, pick point, track car",
            "Taxi: confirm meter or fare first",
            "Pickup: clear and easy to find",
          ],
        },
        {
          id: "fares",
          title: "Fares and payment",
          body: "With apps, the price is usually shown upfront. With taxis, confirm the meter or agreed fare before boarding. Keep the market address handy for accurate entry.",
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Choose transport with clear info and share the route if needed. Check the plate and follow the path on a map. Confirm the destination before alighting.",
        },
      ],
      faq: [
        {
          q: "Can I use Grab in Da Nang?",
          a: "Yes, ride apps are common and convenient, including trips to Han Market. The price is usually shown before you confirm.",
        },
        {
          q: "Are taxis reliable?",
          a: "Taxis operate in Da Nang, but confirm the meter or fare before boarding to avoid confusion.",
        },
        {
          q: "Is the Grab fare fixed?",
          a: "The estimate varies by distance, hour and demand. Check it on the app before booking.",
        },
        {
          q: "Cash or in-app payment?",
          a: "It is up to you; apps often allow in-app payment while taxis may take cash. Confirm before the trip.",
        },
      ],
    },
  },
  {
    id: "from-hoi-an",
    group: "transport",
    slug: { vi: "tu-hoi-an-den-cho-han", en: "from-hoi-an" },
    related: ["getting-here", "from-danang-airport", "grab-and-taxi", "con-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Từ Hội An đi Chợ Hàn Đà Nẵng: khoảng cách & cách đi",
      metaDescription:
        "Di chuyển từ Hội An đến Chợ Hàn: xe buýt, taxi, Grab và khoảng cách. Ước tính thời gian và xác nhận trước khi đi.",
      h1: "Từ Hội An đến Chợ Hàn Đà Nẵng",
      lead: "Hội An cách Đà Nẵng khoảng vài chục kilomet, dễ kết hợp trong một ngày. Dưới đây là gợi ý di chuyển đến Chợ Hàn.",
      sections: [
        {
          id: "khoang-cach",
          title: "Khoảng cách và thời gian",
          body: "Hội An nằm về phía nam Đà Nẵng, cách trung tâm thành phố khoảng vài chục kilomet. Thời gian di chuyển thay đổi theo đường và giờ, nên hỏi tuyến hoặc ứng dụng để biết ước tính.",
          bullets: [
            "Khoảng cách: vài chục km",
            "Thời gian: thay đổi theo đường, giờ",
            "Kết hợp: dễ ghé trong ngày từ Hội An",
          ],
        },
        {
          id: "cach-di",
          title: "Các cách di chuyển",
          body: "Xe buýt, taxi và ứng dụng gọi xe đều có thể đi được tuyến này. Hãy xác nhận giá và điểm đón trước khi lên xe. Một số tour cũng chạy tuyến Đà Nẵng–Hội An, nhưng hãy hỏi lịch trình cụ thể.",
        },
        {
          id: "luu-y",
          title: "Lưu ý khi đi",
          body: "Giữ địa chỉ chợ (119 Trần Phú, Hải Châu) và dùng bản đồ để theo dõi. Xác nhận lại điểm đến với tài xế. Giá và giờ thay đổi, nên hỏi trước.",
        },
      ],
      faq: [
        {
          q: "Từ Hội An đi Chợ Hàn bao xa?",
          a: "Khoảng vài chục kilomet về phía nam Đà Nẵng. Thời gian thay đổi theo đường và giờ; hỏi tuyến hoặc ứng dụng để biết ước tính.",
        },
        {
          q: "Đi bằng gì từ Hội An?",
          a: "Xe buýt, taxi và Grab đều đi được. Xác nhận giá và điểm đón trước khi lên xe.",
        },
        {
          q: "Có thể đi trong ngày không?",
          a: "Có, Hội An và Đà Nẵng dễ kết hợp trong một ngày. Hãy sắp xếp giờ để tránh di chuyển muộn.",
        },
        {
          q: "Giá đi từ Hội An có cố định không?",
          a: "Giá thay đổi theo phương tiện và giờ. Xác nhận trước khi lên xe để tránh nhầm.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "From Hoi An to Han Market Da Nang: Distance & Options",
      metaDescription:
        "Travel from Hoi An to Han Market: bus, taxi, Grab and distance. Estimate time and confirm before you go.",
      h1: "From Hoi An to Han Market Da Nang",
      lead: "Hoi An is a few tens of kilometres south of Da Nang, easy to combine in one day. Here are ideas for getting to Han Market.",
      sections: [
        {
          id: "distance",
          title: "Distance and time",
          body: "Hoi An lies south of Da Nang, a few tens of kilometres from the city centre. Travel time varies with the road and hour, so ask the route or app for an estimate.",
          bullets: [
            "Distance: a few tens of km",
            "Time: varies by road and hour",
            "Combine: easy as a day trip from Hoi An",
          ],
        },
        {
          id: "options",
          title: "Ways to travel",
          body: "Buses, taxis and ride apps can all cover this route. Confirm the fare and pickup before boarding. Some tours also run the Da Nang–Hoi An line, but ask for the specific schedule.",
        },
        {
          id: "notes",
          title: "Travel notes",
          body: "Keep the market address (119 Tran Phu, Hai Chau) and use a map to follow along. Reconfirm the destination with the driver. Prices and times vary, so ask first.",
        },
      ],
      faq: [
        {
          q: "How far is Han Market from Hoi An?",
          a: "A few tens of kilometres south of Da Nang. Time varies with road and hour; ask the route or app for an estimate.",
        },
        {
          q: "How do I get there from Hoi An?",
          a: "Buses, taxis and Grab all work. Confirm the fare and pickup before boarding.",
        },
        {
          q: "Can I do it as a day trip?",
          a: "Yes, Hoi An and Da Nang combine easily in one day. Plan your hours to avoid a late transfer.",
        },
        {
          q: "Is the Hoi An fare fixed?",
          a: "Fares vary by mode and hour. Confirm before boarding to avoid confusion.",
        },
      ],
    },
  },
  {
    id: "evening-walk",
    group: "routes",
    slug: { vi: "di-choi-chieu", en: "evening-walk" },
    related: ["two-hour-walk", "half-day-hai-chau", "night-market", "dragon-bridge", "photo-spots"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Đi dạo buổi tối quanh Chợ Hàn: lộ trình & gợi ý",
      metaDescription:
        "Lộ trình đi buổi tối quanh Chợ Hàn: chợ, cầu Rồng, bờ sông và chợ đêm. Thời gian, ánh sáng và lưu ý an toàn.",
      h1: "Đi dạo buổi tối quanh Chợ Hàn",
      lead: "Buổi tối quanh Chợ Hàn có bờ sông, cầu Rồng và các khu chợ đêm. Dưới đây là gợi ý lộ trình và lưu ý.",
      sections: [
        {
          id: "lo-trinh",
          title: "Gợi ý lộ trình",
          body: "Bắt đầu từ Chợ Hàn, đi dọc bờ sông Hàn về phía cầu Rồng, sau đó ghé các khu chợ đêm gần đó. Khoảng cách giữa các điểm thường đi bộ được, nhưng hãy theo dõi bản đồ.",
          bullets: [
            "Chợ Hàn: điểm xuất phát, xem đèn đường",
            "Cầu Rồng: đi bộ dọc sông, xem kiến trúc",
            "Chợ đêm: ghé nếu đang mở cửa",
          ],
        },
        {
          id: "thoi-gian",
          title: "Thời gian và ánh sáng",
          body: "Buổi tối trời tối sớm, nên đi sớm để thấy ánh sáng đẹp. Các show tại cầu Rồng nếu có thường vào tối cuối tuần, nhưng lịch có thể thay đổi—hãy xác nhận tại chỗ.",
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Đi theo tuyến có đèn, giữ tư trang và theo dõi lộ trình trên bản đồ. Xác nhận giờ các điểm trước khi đi xa.",
        },
      ],
      faq: [
        {
          q: "Buổi tối quanh Chợ Hàn có gì chơi?",
          a: "Có bờ sông, cầu Rồng và các khu chợ đêm. Khoảng cách đi bộ được, phù hợp dạo tối.",
        },
        {
          q: "Cầu Rồng có show vào tối không?",
          a: "Nếu có chương trình, thường vào tối cuối tuần, nhưng lịch có thể thay đổi. Hãy xác nhận tại chỗ trước khi đi.",
        },
        {
          q: "Đi dạo tối có an toàn không?",
          a: "Chọn tuyến có đèn, giữ tư trang và theo dõi bản đồ. Cẩm nang không xác nhận an toàn tuyệt đối; hãy tự đánh giá.",
        },
        {
          q: "Nên đi lúc mấy giờ?",
          a: "Đi sớm khi trời vừa tối để thấy ánh sáng đẹp và tránh các điểm đóng muộn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Evening Walk around Han Market: Route & Ideas",
      metaDescription:
        "Evening route around Han Market: market, Dragon Bridge, riverside and night market. Timing, lighting and safety notes.",
      h1: "Evening walk around Han Market",
      lead: "Around Han Market in the evening there is the riverside, Dragon Bridge and night-market areas. Here are route ideas and notes.",
      sections: [
        {
          id: "route",
          title: "Route idea",
          body: "Start at Han Market, walk along the Han River toward Dragon Bridge, then visit nearby night-market areas. Distances between points are usually walkable, but follow a map.",
          bullets: [
            "Han Market: starting point, see the lit frontage",
            "Dragon Bridge: walk the river, view the structure",
            "Night market: visit if open",
          ],
        },
        {
          id: "timing",
          title: "Timing and light",
          body: "It gets dark early in the evening, so go early for good light. Any Dragon Bridge show, if scheduled, is often on weekend evenings, but the schedule can change—confirm locally.",
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Stick to lit routes, keep belongings close and follow the path on a map. Confirm each spot’s hours before going far.",
        },
      ],
      faq: [
        {
          q: "What is there to do near Han Market in the evening?",
          a: "There is the riverside, Dragon Bridge and night-market areas. Distances are walkable, good for an evening stroll.",
        },
        {
          q: "Does Dragon Bridge have a show in the evening?",
          a: "If a programme runs, it is often on weekend evenings, but the schedule can change. Confirm locally before going.",
        },
        {
          q: "Is an evening walk safe?",
          a: "Use lit routes, keep belongings close and follow a map. This guide does not guarantee absolute safety; use your own judgement.",
        },
        {
          q: "What time should I go?",
          a: "Go early as it gets dark for nice light and to avoid points that close later.",
        },
      ],
    },
  },
  {
    id: "family-with-kids",
    group: "routes",
    slug: { vi: "di-cho-cung-tre-em", en: "family-with-kids" },
    related: ["two-hour-walk", "half-day-hai-chau", "rainy-day-itinerary", "getting-here"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Đi Chợ Hàn cùng trẻ em: lưu ý & gợi ý",
      metaDescription:
        "Gợi ý đi Chợ Hàn cùng trẻ em: giữ an toàn, nghỉ chân, đồ ăn và lộ trình phù hợp. Lưu ý đông đúc và thời tiết.",
      h1: "Đi Chợ Hàn cùng trẻ em",
      lead: "Chợ Hàn đông đúc và nhiều màu sắc, có thể thú vị với trẻ em nếu chuẩn bị phù hợp. Dưới đây là gợi ý và lưu ý.",
      sections: [
        {
          id: "an-toan",
          title: "Giữ an toàn",
          body: "Chợ thường đông, nên giữ trẻ gần mình và thỏa thuận điểm gặp nếu lạc. Tránh giờ cao điểm nếu trẻ nhỏ dễ mệt. Theo dõi lộ trình trên bản đồ.",
          bullets: [
            "Giữ trẻ gần, thỏa thuận điểm gặp",
            "Tránh giờ đông nhất nếu cần",
            "Mang nước và đồ ăn nhẹ",
          ],
        },
        {
          id: "nghi-chan",
          title: "Nghỉ chân và ăn uống",
          body: "Chọn quầy sạch, đông khách cho trẻ. Có quầy trái cây và đồ ăn nhẹ phù hợp. Nghỉ chân trong bóng râm nếu trời nóng.",
        },
        {
          id: "thoi-tiet",
          title: "Lưu ý thời tiết",
          body: "Đà Nẵng nắng gắt một số mùa, nên mang mũ, kem chống nắng và nước. Kiểm tra dự báo trước khi đi để chọn khung giờ thoải mái.",
        },
      ],
      faq: [
        {
          q: "Chợ Hàn có phù hợp cho trẻ em không?",
          a: "Có, chợ nhiều màu sắc và đồ ăn, nhưng đông đúc. Giữ trẻ gần và chọn giờ thoải mái.",
        },
        {
          q: "Có đồ ăn cho trẻ không?",
          a: "Có trái cây và đồ ăn nhẹ tại một số quầy. Chọn quầy sạch, đông khách và hỏi kỹ thành phần.",
        },
        {
          q: "Giờ nào đỡ đông nhất?",
          a: "Đầu giờ sáng hoặc giữa trưa thường dễ chịu hơn một số khung giờ. Tránh cao điểm nếu trẻ dễ mệt.",
        },
        {
          q: "Cần chuẩn bị gì khi đi cùng trẻ?",
          a: "Mang nước, mũ, kem chống nắng và đồ ăn nhẹ. Theo dõi thời tiết và giữ trẻ gần bạn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Visiting Han Market with Kids: Tips & Ideas",
      metaDescription:
        "Ideas for Han Market with children: safety, rest stops, food and a suitable route. Notes on crowds and weather.",
      h1: "Visiting Han Market with kids",
      lead: "Han Market is busy and colourful, which can be fun for children with the right preparation. Here are ideas and notes.",
      sections: [
        {
          id: "safety",
          title: "Staying safe",
          body: "The market is often crowded, so keep children close and agree on a meeting point if separated. Avoid peak hours if little ones tire easily. Follow the route on a map.",
          bullets: [
            "Keep children close, agree a meeting point",
            "Avoid the busiest hour if needed",
            "Bring water and light snacks",
          ],
        },
        {
          id: "rest",
          title: "Rest and food",
          body: "Pick clean, busy stalls for children. Some stalls have fruit and light snacks. Rest in shade if it is hot.",
        },
        {
          id: "weather",
          title: "Weather notes",
          body: "Da Nang can be intensely sunny in some seasons, so bring hats, sunscreen and water. Check the forecast before going to pick a comfortable window.",
        },
      ],
      faq: [
        {
          q: "Is Han Market suitable for children?",
          a: "Yes, it is colourful and has food, but crowded. Keep children close and pick a comfortable hour.",
        },
        {
          q: "Is there food for kids?",
          a: "Some stalls have fruit and light snacks. Pick clean, busy stalls and ask about ingredients.",
        },
        {
          q: "When is it least crowded?",
          a: "Early morning or midday is often easier than some peaks. Avoid the rush if children tire easily.",
        },
        {
          q: "What should I prepare with kids?",
          a: "Bring water, hats, sunscreen and light snacks. Watch the weather and keep children close.",
        },
      ],
    },
  },
  {
    id: "photo-spots",
    group: "routes",
    slug: { vi: "dia-diem-chup-anh-dep", en: "photo-spots" },
    related: ["evening-walk", "dragon-bridge", "son-tra-peninsula", "my-khe-beach", "two-hour-walk"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Địa điểm chụp ảnh đẹp quanh Chợ Hàn: gợi ý & lưu ý",
      metaDescription:
        "Gợi ý chụp ảnh quanh Chợ Hàn: mặt tiền chợ, bờ sông, cầu Rồng và chợ đêm. Thời điểm sáng, tối và lưu ý.",
      h1: "Địa điểm chụp ảnh đẹp quanh Chợ Hàn",
      lead: "Quanh Chợ Hàn có mặt tiền chợ nhộn nhịp, bờ sông và cầu Rồng—những bối cảnh chụp ảnh thú vị. Dưới đây là gợi ý và lưu ý.",
      sections: [
        {
          id: "goi-y",
          title: "Gợi ý địa điểm",
          body: "Mặt tiền Chợ Hàn sáng sớm đông đúc và nhiều màu sắc. Bờ sông Hàn và cầu Rồng là bối cảnh kiến trúc, đặc biệt lúc chiều tà hoặc tối. Các khu chợ đêm có ánh đèn sinh động.",
          bullets: [
            "Mặt tiền chợ: sáng sớm, đông và màu sắc",
            "Cầu Rồng & bờ sông: chiều tà, tối",
            "Chợ đêm: ánh đèn, nhịp sống",
          ],
        },
        {
          id: "thoi-diem",
          title: "Thời điểm chụp",
          body: "Sáng sớm và chiều tà thường có ánh sáng đẹp. Buổi tối hợp với đèn và kiến trúc. Kiểm tra giờ các điểm để chụp đúng lúc.",
        },
        {
          id: "luu-y",
          title: "Lưu ý khi chụp",
          body: "Tôn trọng người bán và khách khi chụp chân dung. Hỏi nếu chụp cận cảnh hàng hóa. Giữ máy ảnh cẩn thận trong đám đông.",
        },
      ],
      faq: [
        {
          q: "Quanh Chợ Hàn chụp ảnh ở đâu đẹp?",
          a: "Mặt tiền chợ, bờ sông Hàn và cầu Rồng là những bối cảnh phổ biến. Thời điểm sáng sớm hoặc tối đều có góc riêng.",
        },
        {
          q: "Chụp cầu Rồng lúc nào đẹp?",
          a: "Chiều tà và buổi tối thường đẹp với ánh sáng và kiến trúc. Nếu có show, thường cuối tuần—xác nhận tại chỗ.",
        },
        {
          q: "Chợ đêm có chụp được không?",
          a: "Có, ánh đèn và nhịp sống về đêm tạo cảnh thú vị. Hãy giữ thiết bị cẩn thận.",
        },
        {
          q: "Có cần xin phép chụp không?",
          a: "Chụp cảnh quan thường không sao, nhưng hãy hỏi nếu chụp chân dung người bán hoặc hàng hóa cận cảnh.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Photo Spots around Han Market: Ideas & Tips",
      metaDescription:
        "Photo ideas around Han Market: market frontage, riverside, Dragon Bridge and night market. Morning, evening timing and notes.",
      h1: "Photo spots around Han Market",
      lead: "Around Han Market there is the busy market frontage, the riverside and Dragon Bridge—interesting photo settings. Here are ideas and notes.",
      sections: [
        {
          id: "ideas",
          title: "Spot ideas",
          body: "Han Market’s frontage is busy and colourful early in the morning. The Han River and Dragon Bridge are architectural backdrops, especially at sunset or night. Night-market areas have lively lighting.",
          bullets: [
            "Market frontage: early morning, busy and colourful",
            "Dragon Bridge & riverside: sunset, night",
            "Night market: lights, street life",
          ],
        },
        {
          id: "timing",
          title: "When to shoot",
          body: "Early morning and sunset usually offer good light. Evening suits lights and architecture. Check each spot’s hours to catch the right moment.",
        },
        {
          id: "notes",
          title: "Shooting notes",
          body: "Respect sellers and shoppers when taking portraits. Ask if photographing goods up close. Keep your camera secure in the crowd.",
        },
      ],
      faq: [
        {
          q: "Where are good photo spots near Han Market?",
          a: "The market frontage, Han River and Dragon Bridge are common backdrops. Both early morning and night offer their own angles.",
        },
        {
          q: "When is Dragon Bridge best to shoot?",
          a: "Sunset and evening are usually best for light and structure. If a show runs, it is often weekends—confirm locally.",
        },
        {
          q: "Can I photograph the night market?",
          a: "Yes, the lights and nightlife make interesting scenes. Keep your gear secure.",
        },
        {
          q: "Do I need permission to photograph?",
          a: "Landscape shots are usually fine, but ask before portrait shots of sellers or close-ups of goods.",
        },
      ],
    },
  },
  {
    id: "fresh-juice-near-han-market",
    group: "food",
    slug: { vi: "nuoc-ep-gan-cho-han", en: "fresh-juice-near-han-market" },
    related: ["what-to-eat", "street-food-around-han-market", "coffee-near-han-market", "desserts-near-han-market", "breakfast-near-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Nước ép & sinh tố quanh Chợ Hàn: gợi ý & lưu ý",
      metaDescription:
        "Gợi ý nước ép, sinh tố gần Chợ Hàn: trái cây địa phương, dừa tươi. Hỏi giá, chọn quầy sạch và kiểm tra đá trước khi uống.",
      h1: "Nước ép và sinh tố quanh Chợ Hàn",
      lead: "Xung quanh Chợ Hàn có nhiều quầy nước ép, sinh tố từ trái cây tươi. Dưới đây là gợi ý chọn và những điều nên xác nhận trước khi uống.",
      sections: [
        {
          id: "goi-y",
          title: "Gợi ý món",
          body: "Các quầy thường ép trái cây theo mùa và làm sinh tố từ chuối, xoài, dứa hoặc dừa. Món cụ thể thay đổi theo ngày, nên hỏi người bán món nào đang có.",
          bullets: [
            "Nước ép: chọn trái cây theo mùa",
            "Sinh tố: hỏi sữa, đường hay không",
            "Dừa tươi: kiểm tra nguồn gốc nước",
          ],
        },
        {
          id: "chon-quay",
          title: "Cách chọn quầy",
          body: "Chọn quầy sạch, ép trước mặt bạn và dùng trái cây tươi. Nếu dễ dị ứng, hãy hỏi kỹ thành phần. Tránh quầy để trái cây lâu ngoài nắng.",
        },
        {
          id: "gia-ca",
          title: "Giá và vệ sinh",
          body: "Hỏi giá mỗi ly trước khi gọi. Giữ tiền lẻ để tiện thanh toán. Uống ngay sau khi ép và kiểm tra đá nếu không chắc nguồn nước.",
        },
      ],
      faq: [
        {
          q: "Quanh Chợ Hàn có nước ép không?",
          a: "Có, nhiều quầy ép trái cây và sinh tố quanh chợ. Món thay đổi theo mùa, hãy hỏi người bán khi đến.",
        },
        {
          q: "Giá nước ép có đắt không?",
          a: "Giá thay đổi theo loại trái cây và quầy. Hỏi giá mỗi ly trước khi uống và so sánh vài chỗ.",
        },
        {
          q: "Có an toàn cho du khách không?",
          a: "Chọn quầy ép trước mặt, trái cây tươi và hỏi kỹ thành phần nếu dị ứng. Cẩm nang không xác nhận an toàn tuyệt đối; hãy tự đánh giá.",
        },
        {
          q: "Nên uống khi nào?",
          a: "Buổi sáng và trưa thường trái cây tươi nhất. Uống ngay sau khi ép để đảm bảo chất lượng.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Fresh Juice & Smoothies near Han Market: Ideas & Tips",
      metaDescription:
        "Juice and smoothie ideas near Han Market: local fruit, fresh coconut. Ask prices, pick clean stalls and check ice before drinking.",
      h1: "Fresh juice and smoothies near Han Market",
      lead: "Around Han Market there are many stalls with fresh fruit juice and smoothies. Here are ideas for choosing and what to confirm before drinking.",
      sections: [
        {
          id: "ideas",
          title: "Drink ideas",
          body: "Stalls usually press seasonal fruit and blend smoothies from banana, mango, pineapple or coconut. Specific drinks change by day, so ask the seller what is available.",
          bullets: [
            "Juice: choose fruit in season",
            "Smoothies: ask about milk, sugar or none",
            "Fresh coconut: check the water source",
          ],
        },
        {
          id: "stalls",
          title: "How to pick a stall",
          body: "Pick a clean stall that presses in front of you with fresh fruit. If you have allergies, ask about ingredients. Avoid stalls leaving fruit in the sun for long.",
        },
        {
          id: "prices",
          title: "Prices and hygiene",
          body: "Ask the price per cup before ordering. Keep small change handy. Drink right after pressing and check the ice if you are unsure of the water.",
        },
      ],
      faq: [
        {
          q: "Is there fresh juice near Han Market?",
          a: "Yes, many stalls press fruit and blend smoothies around the market. Drinks change by season, so ask the seller on arrival.",
        },
        {
          q: "Is juice expensive?",
          a: "Prices vary by fruit and stall. Ask the price per cup before drinking and compare a few places.",
        },
        {
          q: "Is it safe for visitors?",
          a: "Pick stalls that press in front of you with fresh fruit and ask about ingredients if you have allergies. This guide does not guarantee absolute safety; use your own judgement.",
        },
        {
          q: "When is best to drink?",
          a: "Mornings and midday usually have the freshest fruit. Drink right after pressing for best quality.",
        },
      ],
    },
  },
  {
    id: "breakfast-near-han-market",
    group: "food",
    slug: { vi: "an-sang-gan-cho-han", en: "breakfast-near-han-market" },
    related: ["what-to-eat", "street-food-around-han-market", "coffee-near-han-market", "fresh-juice-near-han-market", "budget-food-near-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Ăn sáng quanh Chợ Hàn Đà Nẵng: gợi ý & lưu ý",
      metaDescription:
        "Gợi ý ăn sáng gần Chợ Hàn: phở, bún, bánh mì và quán vỉa hè. Giờ mở cửa, hỏi giá và chọn quầy đông khách.",
      h1: "Ăn sáng quanh Chợ Hàn",
      lead: "Buổi sáng quanh Chợ Hàn có nhiều quán phở, bún, bánh mì và hàng ăn vỉa hè. Dưới đây là gợi ý chọn và lưu ý khi ăn sáng.",
      sections: [
        {
          id: "goi-y",
          title: "Gợi ý món sáng",
          body: "Các món phổ biến gồm phở, bún, bánh mì và cháo. Nhiều quán mở sớm phục vụ người đi chợ. Món cụ thể thay đổi, nên hỏi người bán.",
          bullets: [
            "Phở, bún: món sáng quen thuộc",
            "Bánh mì: tiện mang đi, hỏi nhân",
            "Quán vỉa hè: mở sớm, chọn quầy đông",
          ],
        },
        {
          id: "gio-mo-cua",
          title: "Giờ mở cửa",
          body: "Nhiều quán sáng mở từ sớm và bán hết trước trưa. Giờ cụ thể thay đổi theo quán, nên hỏi hoặc đến sớm để có lựa chọn.",
        },
        {
          id: "luu-y",
          title: "Lưu ý",
          body: "Chọn quầy sạch, đông khách và hỏi giá trước. Nếu dị ứng, hãy hỏi kỹ thành phần. Giữ tư trang cẩn thận khi ăn vỉa hè.",
        },
      ],
      faq: [
        {
          q: "Quanh Chợ Hàn có ăn sáng được không?",
          a: "Có, có phở, bún, bánh mì và hàng vỉa hè quanh chợ, nhiều quán mở sớm.",
        },
        {
          q: "Mấy giờ nên đi ăn sáng?",
          a: "Đi sớm, thường trước trưa, để có nhiều lựa chọn và đồ tươi.",
        },
        {
          q: "Giá ăn sáng có rõ không?",
          a: "Hỏi giá trước khi ăn. Mức giá thay đổi theo quán và món.",
        },
        {
          q: "Có an toàn không?",
          a: "Chọn quầy sạch, đông khách và hỏi kỹ thành phần nếu dị ứng. Cẩm nang không xác nhận an toàn tuyệt đối.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Breakfast near Han Market Da Nang: Ideas & Tips",
      metaDescription:
        "Breakfast ideas near Han Market: pho, bun, banh mi and sidewalk eateries. Opening hours, ask prices and pick busy stalls.",
      h1: "Breakfast near Han Market",
      lead: "In the morning around Han Market there are many pho, bun, banh mi and sidewalk eateries. Here are ideas for choosing and notes for breakfast.",
      sections: [
        {
          id: "ideas",
          title: "Breakfast ideas",
          body: "Common dishes include pho, bun, banh mi and congee. Many stalls open early to serve market-goers. Specific dishes vary, so ask the seller.",
          bullets: [
            "Pho, bun: familiar morning dishes",
            "Banh mi: easy to take away, ask the filling",
            "Sidewalk eateries: open early, pick busy ones",
          ],
        },
        {
          id: "hours",
          title: "Opening hours",
          body: "Many breakfast spots open early and sell out before noon. Exact hours vary by stall, so ask or arrive early for the best choice.",
        },
        {
          id: "notes",
          title: "Notes",
          body: "Pick a clean, busy stall and ask the price first. If you have allergies, ask about ingredients. Keep belongings close when eating curbside.",
        },
      ],
      faq: [
        {
          q: "Can I get breakfast near Han Market?",
          a: "Yes, there is pho, bun, banh mi and sidewalk food around the market, with many stalls opening early.",
        },
        {
          q: "When should I go for breakfast?",
          a: "Go early, usually before noon, for the widest choice and freshest food.",
        },
        {
          q: "Are breakfast prices clear?",
          a: "Ask before eating. Prices vary by stall and dish.",
        },
        {
          q: "Is it safe?",
          a: "Pick clean, busy stalls and ask about ingredients if you have allergies. This guide does not guarantee absolute safety.",
        },
      ],
    },
  },
  {
    id: "desserts-near-han-market",
    group: "food",
    slug: { vi: "mon-trang-mieng-gan-cho-han", en: "desserts-near-han-market" },
    related: ["what-to-eat", "street-food-around-han-market", "coffee-near-han-market", "fresh-juice-near-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Món tráng miệng quanh Chợ Hàn: chè, bánh & gợi ý",
      metaDescription:
        "Gợi ý món ngọt quanh Chợ Hàn: chè, bánh, trái cây. Hỏi thành phần đường, chọn quầy sạch và kiểm tra độ tươi.",
      h1: "Món tráng miệng quanh Chợ Hàn",
      lead: "Xung quanh Chợ Hàn có các món ngọt như chè, bánh và trái cây theo mùa. Dưới đây là gợi ý chọn và lưu ý.",
      sections: [
        {
          id: "goi-y",
          title: "Gợi ý món ngọt",
          body: "Các quầy thường có chè, bánh ngọt và trái cây. Món cụ thể thay đổi theo ngày và mùa, nên hỏi người bán món nào đang bán.",
          bullets: [
            "Chè: hỏi đường, đậu, nước cốt",
            "Bánh ngọt: chọn quầy sạch",
            "Trái cây: theo mùa, kiểm tra độ chín",
          ],
        },
        {
          id: "chon-quay",
          title: "Cách chọn",
          body: "Chọn quầy sạch, đông khách và còn hàng tươi. Nếu dị ứng, hãy hỏi rõ thành phần trước khi ăn.",
        },
        {
          id: "luu-y",
          title: "Lưu ý",
          body: "Hỏi giá trước khi dùng. Giữ tiền lẻ để thanh toán. Uống nước đóng chai nếu không chắc nguồn nước.",
        },
      ],
      faq: [
        {
          q: "Quanh Chợ Hàn có món tráng miệng không?",
          a: "Có, từ chè, bánh ngọt đến trái cây theo mùa. Món thay đổi theo ngày, hãy hỏi người bán.",
        },
        {
          q: "Giá món ngọt có đắt không?",
          a: "Mức giá thay đổi theo quầy và món. Hỏi giá trước khi dùng.",
        },
        {
          q: "Có an toàn không?",
          a: "Chọn quầy sạch, đông khách và hỏi kỹ thành phần nếu dị ứng. Cẩm nang không xác nhận an toàn tuyệt đối.",
        },
        {
          q: "Nên ăn khi nào?",
          a: "Buổi sáng và chiều thường tươi nhất. Tránh sát giờ chợ dọn nếu cần món cụ thể.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Desserts near Han Market: Sweet Soup, Cakes & Ideas",
      metaDescription:
        "Sweet ideas near Han Market: che, cakes, fruit. Ask about sugar, pick clean stalls and check freshness.",
      h1: "Desserts around Han Market",
      lead: "Around Han Market there are sweet items like chè (sweet soup), cakes and seasonal fruit. Here are ideas for choosing and notes.",
      sections: [
        {
          id: "ideas",
          title: "Sweet ideas",
          body: "Stalls usually have chè, sweet cakes and fruit. Specific items change by day and season, so ask the seller what is available.",
          bullets: [
            "Chè: ask about sugar, beans, coconut milk",
            "Cakes: pick a clean stall",
            "Fruit: in season, check ripeness",
          ],
        },
        {
          id: "stalls",
          title: "How to choose",
          body: "Pick a clean, busy stall with fresh stock. If you have allergies, ask about ingredients before eating.",
        },
        {
          id: "notes",
          title: "Notes",
          body: "Ask the price before eating. Keep small change handy. Drink bottled water if you are unsure of the source.",
        },
      ],
      faq: [
        {
          q: "Are there desserts near Han Market?",
          a: "Yes, from chè and sweet cakes to seasonal fruit. Items change daily, so ask the seller.",
        },
        {
          q: "Are sweets expensive?",
          a: "Prices vary by stall and item. Ask before eating.",
        },
        {
          q: "Is it safe?",
          a: "Pick clean, busy stalls and ask about ingredients if you have allergies. This guide does not guarantee absolute safety.",
        },
        {
          q: "When to eat them?",
          a: "Mornings and afternoons are usually freshest. Avoid arriving right at closing if you need a specific item.",
        },
      ],
    },
  },
  {
    id: "budget-food-near-han-market",
    group: "food",
    slug: { vi: "an-re-gan-cho-han", en: "budget-food-near-han-market" },
    related: ["what-to-eat", "street-food-around-han-market", "breakfast-near-han-market", "lunch-near-han-market", "souvenirs-and-gifts"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Ăn rẻ quanh Chợ Hàn: gợi ý tiết kiệm & lưu ý",
      metaDescription:
        "Gợi ý ăn ngon giá rẻ quanh Chợ Hàn: quán vỉa hè, bánh mì, bún. So sánh giá, hỏi trước và chọn quầy đông khách.",
      h1: "Ăn ngon giá rẻ quanh Chợ Hàn",
      lead: "Chợ Hàn có nhiều lựa chọn ăn uống vừa túi tiền từ quán vỉa hè đến bánh mì. Dưới đây là gợi ý tiết kiệm và lưu ý.",
      sections: [
        {
          id: "goi-y",
          title: "Gợi ý tiết kiệm",
          body: "Các quán vỉa hè, bánh mì và bún thường có mức giá phải chăng. So sánh vài quầy gần nhau để biết mức hợp lý.",
          bullets: [
            "Bánh mì: tiện và rẻ",
            "Bún, phở: chọn quầy đông khách",
            "Quán vỉa hè: hỏi giá trước",
          ],
        },
        {
          id: "so-sanh",
          title: "So sánh và hỏi giá",
          body: "Tại khu chợ, việc hỏi giá và so sánh là bình thường. Hỏi tổng giá bằng đồng Việt Nam và xác nhận lại khi thanh toán.",
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Chọn quầy sạch, đông khách. Nếu dị ứng, hãy hỏi kỹ thành phần. Cẩm nang không xác nhận an toàn tuyệt đối; hãy tự đánh giá.",
        },
      ],
      faq: [
        {
          q: "Quanh Chợ Hàn có ăn rẻ không?",
          a: "Có, từ bánh mì, bún đến quán vỉa hè đều có mức giá phải chăng. So sánh vài quầy để biết mức hợp lý.",
        },
        {
          q: "Món nào rẻ nhất?",
          a: "Bánh mì và một số món vỉa hè thường tiện và rẻ. Hỏi giá trước để so sánh.",
        },
        {
          q: "Có an toàn không?",
          a: "Chọn quầy sạch, đông khách và hỏi kỹ thành phần nếu dị ứng. Cẩm nang không xác nhận an toàn tuyệt đối.",
        },
        {
          q: "Giá có cố định không?",
          a: "Giá thay đổi theo quầy và món. Hỏi và so sánh trước khi ăn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Budget Food near Han Market: Cheap Eats & Tips",
      metaDescription:
        "Cheap eat ideas near Han Market: sidewalk stalls, banh mi, bun. Compare prices, ask first and pick busy stalls.",
      h1: "Affordable food near Han Market",
      lead: "Han Market has many budget-friendly options from sidewalk stalls to banh mi. Here are money-saving ideas and notes.",
      sections: [
        {
          id: "ideas",
          title: "Money-saving ideas",
          body: "Sidewalk eateries, banh mi and bun usually come at reasonable prices. Compare a few nearby stalls to gauge a fair range.",
          bullets: [
            "Banh mi: cheap and handy",
            "Bun, pho: pick busy stalls",
            "Sidewalk food: ask price first",
          ],
        },
        {
          id: "compare",
          title: "Compare and ask",
          body: "At the market, asking and comparing prices is normal. Ask the total in Vietnamese dong and confirm when paying.",
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Pick clean, busy stalls. If you have allergies, ask about ingredients. This guide does not guarantee absolute safety; use your own judgement.",
        },
      ],
      faq: [
        {
          q: "Is there cheap food near Han Market?",
          a: "Yes, from banh mi and bun to sidewalk food, prices are reasonable. Compare a few stalls for a fair range.",
        },
        {
          q: "What is the cheapest option?",
          a: "Banh mi and some sidewalk items are usually cheap and handy. Ask the price to compare.",
        },
        {
          q: "Is it safe?",
          a: "Pick clean, busy stalls and ask about ingredients if you have allergies. This guide does not guarantee absolute safety.",
        },
        {
          q: "Are prices fixed?",
          a: "Prices vary by stall and dish. Ask and compare before eating.",
        },
      ],
    },
  },
  {
    id: "things-to-avoid-han-market",
    group: "shopping",
    slug: { vi: "nhung-dieu-can-tranh-o-cho-han", en: "things-to-avoid-han-market" },
    related: ["what-to-buy", "bargaining-tips", "souvenirs-and-gifts", "han-market-vs-con-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Những điều cần tránh ở Chợ Hàn: lưu ý mua sắm",
      metaDescription:
        "Lưu ý khi mua sắm ở Chợ Hàn: tránh mua hàng không rõ nguồn, kiểm tra kỹ trước khi trả tiền và giữ tư trang.",
      h1: "Những điều cần tránh khi mua sắm ở Chợ Hàn",
      lead: "Chợ Hàn sầm uất nhưng cũng có những điều nên cân nhắc khi mua sắm. Dưới đây là lưu ý để trải nghiệm thuận lợi hơn.",
      sections: [
        {
          id: "hang-hoa",
          title: "Về hàng hóa",
          body: "Với hàng hiệu, đồ điện tử hay sản phẩm có thương hiệu, hãy cân nhắc kỹ nguồn gốc và chỉ mua khi tin tưởng. Kiểm tra kỹ trước khi trả tiền.",
          bullets: [
            "Hàng hiệu: cân nhắc nguồn gốc",
            "Đồ dễ vỡ: kiểm tra trước khi mang",
            "Thực phẩm: xem hạn dùng",
          ],
        },
        {
          id: "gia-ca",
          title: "Về giá cả",
          body: "Hỏi giá trước khi quyết định. So sánh vài quầy và giao dịch lịch sự. Chỉ trả tiền khi đã rõ mức giá và sản phẩm.",
        },
        {
          id: "tu-trang",
          title: "Về tư trang",
          body: "Chợ đông người, hãy giữ túi và điện thoại cẩn thận. Thỏa thuận điểm gặp nếu đi cùng trẻ em hoặc nhóm đông.",
        },
      ],
      faq: [
        {
          q: "Có gì cần tránh khi mua sắm ở Chợ Hàn?",
          a: "Cân nhắc kỹ nguồn gốc hàng hiệu, kiểm tra hàng trước khi trả tiền và giữ tư trang cẩn thận.",
        },
        {
          q: "Có nên mua đồ hiệu ở chợ không?",
          a: "Hãy cân nhắc nguồn gốc và chỉ mua khi tin tưởng. Cẩm nang không xác nhận xuất xứ cụ thể; tự đánh giá.",
        },
        {
          q: "Làm sao tránh bị hớ giá?",
          a: "Hỏi giá, so sánh vài quầy và giao dịch lịch sự. Chỉ mua khi giá đã rõ.",
        },
        {
          q: "An toàn tư trang thế nào?",
          a: "Giữ túi, điện thoại cẩn thận trong đám đông. Thỏa thuận điểm gặp nếu đi cùng nhóm.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Things to Avoid at Han Market: Shopping Cautions",
      metaDescription:
        "Shopping cautions at Han Market: avoid unclear-source goods, check before paying and keep belongings safe.",
      h1: "Things to avoid when shopping at Han Market",
      lead: "Han Market is lively but there are a few things to consider while shopping. Here are notes for a smoother experience.",
      sections: [
        {
          id: "goods",
          title: "About goods",
          body: "For branded items, electronics or labelled products, consider the source carefully and only buy when confident. Check thoroughly before paying.",
          bullets: [
            "Branded goods: consider the source",
            "Fragile items: inspect before carrying",
            "Food: check expiry",
          ],
        },
        {
          id: "prices",
          title: "About prices",
          body: "Ask the price before deciding. Compare a few stalls and negotiate politely. Only pay when the price and product are clear.",
        },
        {
          id: "belongings",
          title: "About belongings",
          body: "The market is crowded, so keep your bag and phone secure. Agree on a meeting point if with children or a group.",
        },
      ],
      faq: [
        {
          q: "What should I avoid when shopping at Han Market?",
          a: "Consider the source of branded goods, check items before paying and keep your belongings secure.",
        },
        {
          q: "Should I buy branded goods at the market?",
          a: "Consider the source and only buy when confident. This guide does not confirm specific origins; use your own judgement.",
        },
        {
          q: "How do I avoid overpaying?",
          a: "Ask the price, compare a few stalls and negotiate politely. Only buy when the price is clear.",
        },
        {
          q: "How to keep belongings safe?",
          a: "Keep your bag and phone secure in the crowd. Agree on a meeting point if with a group.",
        },
      ],
    },
  },
  {
    id: "from-hue",
    group: "transport",
    slug: { vi: "tu-hue-den-cho-han", en: "from-hue" },
    related: ["getting-here", "from-danang-airport", "grab-and-taxi", "from-hoi-an"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Từ Huế đi Chợ Hàn Đà Nẵng: khoảng cách & cách đi",
      metaDescription:
        "Di chuyển từ Huế đến Chợ Hàn: tàu, xe khách, taxi và khoảng cách. Ước tính thời gian và xác nhận trước khi đi.",
      h1: "Từ Huế đến Chợ Hàn Đà Nẵng",
      lead: "Huế cách Đà Nẵng khoảng một trăm kilomet về phía bắc, dễ kết hợp trong một chuyến. Dưới đây là gợi ý di chuyển đến Chợ Hàn.",
      sections: [
        {
          id: "khoang-cach",
          title: "Khoảng cách và thời gian",
          body: "Huế nằm về phía bắc Đà Nẵng, khoảng một trăm kilomet. Thời gian di chuyển thay đổi theo đường và giờ, nên hỏi tuyến hoặc ứng dụng để biết ước tính.",
          bullets: [
            "Khoảng cách: khoảng một trăm km",
            "Thời gian: thay đổi theo đường, giờ",
            "Kết hợp: dễ ghé trong chuyến miền Trung",
          ],
        },
        {
          id: "cach-di",
          title: "Các cách di chuyển",
          body: "Tàu, xe khách và taxi đều có thể đi được tuyến này. Hãy xác nhận giá và điểm đón trước khi lên xe. Một số tour cũng chạy tuyến Huế–Đà Nẵng, nhưng hãy hỏi lịch trình cụ thể.",
        },
        {
          id: "luu-y",
          title: "Lưu ý khi đi",
          body: "Giữ địa chỉ chợ (119 Trần Phú, Hải Châu) và dùng bản đồ để theo dõi. Xác nhận lại điểm đến với tài xế. Giá và giờ thay đổi, nên hỏi trước.",
        },
      ],
      faq: [
        {
          q: "Từ Huế đi Chợ Hàn bao xa?",
          a: "Khoảng một trăm kilomet về phía bắc Đà Nẵng. Thời gian thay đổi theo đường và giờ; hỏi tuyến hoặc ứng dụng để biết ước tính.",
        },
        {
          q: "Đi bằng gì từ Huế?",
          a: "Tàu, xe khách và taxi đều đi được. Xác nhận giá và điểm đón trước khi lên xe.",
        },
        {
          q: "Có thể đi trong ngày không?",
          a: "Có, Huế và Đà Nẵng dễ kết hợp trong một chuyến miền Trung. Hãy sắp xếp giờ để tránh di chuyển muộn.",
        },
        {
          q: "Giá đi từ Huế có cố định không?",
          a: "Giá thay đổi theo phương tiện và giờ. Xác nhận trước khi lên xe để tránh nhầm.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "From Hue to Han Market Da Nang: Distance & Options",
      metaDescription:
        "Travel from Hue to Han Market: train, bus, taxi and distance. Estimate time and confirm before you go.",
      h1: "From Hue to Han Market Da Nang",
      lead: "Hue is about a hundred kilometres north of Da Nang, easy to combine on a Central Vietnam trip. Here are ideas for getting to Han Market.",
      sections: [
        {
          id: "distance",
          title: "Distance and time",
          body: "Hue lies north of Da Nang, about a hundred kilometres away. Travel time varies with the road and hour, so ask the route or app for an estimate.",
          bullets: [
            "Distance: about a hundred km",
            "Time: varies by road and hour",
            "Combine: easy on a Central Vietnam trip",
          ],
        },
        {
          id: "options",
          title: "Ways to travel",
          body: "Trains, buses and taxis can all cover this route. Confirm the fare and pickup before boarding. Some tours also run the Hue–Da Nang line, but ask for the specific schedule.",
        },
        {
          id: "notes",
          title: "Travel notes",
          body: "Keep the market address (119 Tran Phu, Hai Chau) and use a map to follow along. Reconfirm the destination with the driver. Prices and times vary, so ask first.",
        },
      ],
      faq: [
        {
          q: "How far is Han Market from Hue?",
          a: "About a hundred kilometres north of Da Nang. Time varies with road and hour; ask the route or app for an estimate.",
        },
        {
          q: "How do I get there from Hue?",
          a: "Trains, buses and taxis all work. Confirm the fare and pickup before boarding.",
        },
        {
          q: "Can I do it as a day trip?",
          a: "Yes, Hue and Da Nang combine easily on a Central Vietnam trip. Plan your hours to avoid a late transfer.",
        },
        {
          q: "Is the Hue fare fixed?",
          a: "Fares vary by mode and hour. Confirm before boarding to avoid confusion.",
        },
      ],
    },
  },
  {
    id: "motorbike-rental-da-nang",
    group: "transport",
    slug: { vi: "thue-xe-may-da-nang", en: "motorbike-rental-da-nang" },
    related: ["getting-here", "grab-and-taxi", "from-danang-airport"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Thuê xe máy ở Đà Nẵng: lưu ý & cách đi Chợ Hàn",
      metaDescription:
        "Thuê xe máy tại Đà Nẵng để đến Chợ Hàn: giấy tờ, an toàn và gửi xe. Kiểm tra xe trước khi thuê và tuân thủ luật giao thông.",
      h1: "Thuê xe máy ở Đà Nẵng và đi Chợ Hàn",
      lead: "Xe máy là cách linh hoạt để đi quanh Đà Nẵng, kể cả đến Chợ Hàn. Dưới đây là lưu ý khi thuê và gửi xe.",
      sections: [
        {
          id: "giay-to",
          title: "Giấy tờ và yêu cầu",
          body: "Việc thuê xe thường cần giấy tờ tùy thân và giấy phép lái xe phù hợp. Quy định cụ thể thay đổi, nên hỏi nơi cho thuê và kiểm tra trước khi nhận xe.",
          bullets: [
            "Giấy tờ: hỏi nơi cho thuê",
            "Bảo hiểm: xác nhận trước",
            "Giấy phép lái: theo quy định địa phương",
          ],
        },
        {
          id: "an-toan",
          title: "Lưu ý an toàn",
          body: "Kiểm tra phanh, đèn và lốp trước khi đi. Đội mũ bảo hiểm và tuân thủ luật giao thông. Chỉ thuê khi cảm thấy tự tin điều khiển.",
        },
        {
          id: "gui-xe",
          title: "Gửi xe tại chợ",
          body: "Quanh Chợ Hàn có các điểm giữ xe. Hỏi giá giữ xe và giữ vé cẩn thận. Xác nhận điểm gửi trước khi rời xe.",
        },
      ],
      faq: [
        {
          q: "Có thuê xe máy ở Đà Nẵng không?",
          a: "Có, nhiều nơi cho thuê xe máy. Giấy tờ và quy định cụ thể thay đổi, hãy hỏi nơi cho thuê.",
        },
        {
          q: "Cần giấy tờ gì để thuê?",
          a: "Thường cần giấy tờ tùy thân và giấy phép lái xe phù hợp. Hãy xác nhận với nơi cho thuê trước khi nhận xe.",
        },
        {
          q: "Gửi xe máy ở Chợ Hàn thế nào?",
          a: "Có các điểm giữ xe quanh chợ. Hỏi giá và giữ vé cẩn thận.",
        },
        {
          q: "Có an toàn không?",
          a: "Kiểm tra xe kỹ, đội mũ bảo hiểm và tuân thủ luật. Chỉ thuê khi tự tin lái. Cẩm nang không xác nhận an toàn tuyệt đối.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Motorbike Rental in Da Nang: Notes & Riding to Han Market",
      metaDescription:
        "Rent a motorbike in Da Nang to reach Han Market: documents, safety and parking. Check the bike before renting and follow traffic rules.",
      h1: "Motorbike rental in Da Nang and riding to Han Market",
      lead: "A motorbike is a flexible way to get around Da Nang, including to Han Market. Here are notes for renting and parking.",
      sections: [
        {
          id: "documents",
          title: "Documents and requirements",
          body: "Renting usually requires identification and a suitable driving licence. Specific rules vary, so ask the rental shop and check before taking the bike.",
          bullets: [
            "Documents: ask the rental shop",
            "Insurance: confirm first",
            "Licence: per local rules",
          ],
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Check the brakes, lights and tyres before riding. Wear a helmet and follow traffic rules. Only rent when you are confident riding.",
        },
        {
          id: "parking",
          title: "Parking at the market",
          body: "There are parking attendants around Han Market. Ask the parking fee and keep the ticket safe. Confirm the spot before leaving the bike.",
        },
      ],
      faq: [
        {
          q: "Can I rent a motorbike in Da Nang?",
          a: "Yes, many shops rent motorbikes. Documents and rules vary, so ask the rental shop.",
        },
        {
          q: "What documents do I need?",
          a: "Usually identification and a suitable driving licence. Confirm with the shop before taking the bike.",
        },
        {
          q: "How do I park at Han Market?",
          a: "There are parking attendants around the market. Ask the fee and keep the ticket safe.",
        },
        {
          q: "Is it safe?",
          a: "Check the bike, wear a helmet and follow the rules. Only rent when confident. This guide does not guarantee absolute safety.",
        },
      ],
    },
  },
  {
    id: "da-nang-bus-to-han-market",
    group: "transport",
    slug: { vi: "xe-buyt-da-nang-den-cho-han", en: "da-nang-bus-to-han-market" },
    related: ["getting-here", "grab-and-taxi", "motorbike-rental-da-nang", "from-danang-airport"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Xe buýt Đà Nẵng đi Chợ Hàn: gợi ý & lưu ý",
      metaDescription:
        "Đi Chợ Hàn bằng xe buýt Đà Nẵng: tìm tuyến, điểm dừng và giờ chạy. Kiểm tra lộ trình và xác nhận trước khi lên xe.",
      h1: "Xe buýt Đà Nẵng đi Chợ Hàn",
      lead: "Xe buýt công cộng là lựa chọn tiết kiệm để đến Chợ Hàn. Dưới đây là gợi ý tìm tuyến và lưu ý.",
      sections: [
        {
          id: "tim-tuyen",
          title: "Tìm tuyến và điểm dừng",
          body: "Đà Nẵng có mạng lưới xe buýt với các tuyến qua trung tâm. Tuyến và điểm dừng thay đổi, nên dùng bản đồ hoặc hỏi thông tin trước khi đi.",
          bullets: [
            "Tuyến: dùng bản đồ để tra",
            "Điểm dừng: gần chợ nhất có thể cách vài phút đi bộ",
            "Giờ: kiểm tra lịch chạy",
          ],
        },
        {
          id: "luu-y",
          title: "Lưu ý khi đi",
          body: "Chuẩn bị tiền lẻ và hỏi tài xế hoặc tiếp viên điểm xuống gần nhất. Kiểm tra giờ cuối chuyến nếu đi xa.",
        },
        {
          id: "ket-hop",
          title: "Kết hợp di chuyển",
          body: "Có thể kết hợp buýt với đi bộ hoặc ứng dụng gọi xe cho chặng ngắn. Xác nhận lộ trình trên bản đồ để tiết kiệm thời gian.",
        },
      ],
      faq: [
        {
          q: "Có xe buýt đến Chợ Hàn không?",
          a: "Có, Đà Nẵng có các tuyến buýt qua trung tâm. Tuyến cụ thể thay đổi, hãy dùng bản đồ hoặc hỏi thông tin.",
        },
        {
          q: "Đi buýt mất bao lâu?",
          a: "Thời gian thay đổi theo tuyến, giờ và khoảng cách. Hỏi thông tin hoặc dùng bản đồ để ước tính.",
        },
        {
          q: "Giá vé buýt có rẻ không?",
          a: "Buýt thường là lựa chọn tiết kiệm. Giá cụ thể thay đổi theo tuyến, hãy hỏi khi lên xe.",
        },
        {
          q: "Có dễ đi với hành lý không?",
          a: "Buýt có thể đông giờ cao điểm. Nếu mang nhiều hành lý, hãy cân nhắc gọi xe cho chặng ngắn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Da Nang Bus to Han Market: Ideas & Tips",
      metaDescription:
        "Reaching Han Market by Da Nang bus: find routes, stops and schedules. Check the route and confirm before boarding.",
      h1: "Da Nang bus to Han Market",
      lead: "Public buses are a budget option to reach Han Market. Here are ideas for finding routes and notes.",
      sections: [
        {
          id: "routes",
          title: "Find routes and stops",
          body: "Da Nang has a bus network with lines through the centre. Lines and stops change, so use a map or ask for info before going.",
          bullets: [
            "Lines: check on a map",
            "Stops: the nearest may be a short walk from the market",
            "Hours: check the schedule",
          ],
        },
        {
          id: "notes",
          title: "Riding notes",
          body: "Prepare small change and ask the driver or conductor for the nearest drop-off. Check the last trip time if travelling far.",
        },
        {
          id: "combine",
          title: "Combine transport",
          body: "You can combine the bus with walking or a ride app for short legs. Confirm the route on a map to save time.",
        },
      ],
      faq: [
        {
          q: "Is there a bus to Han Market?",
          a: "Yes, Da Nang has bus lines through the centre. Specific lines change, so use a map or ask for info.",
        },
        {
          q: "How long does the bus take?",
          a: "Time varies by line, hour and distance. Ask for info or use a map to estimate.",
        },
        {
          q: "Is the bus fare cheap?",
          a: "Buses are usually a budget option. The exact fare varies by line, so ask when boarding.",
        },
        {
          q: "Is it easy with luggage?",
          a: "Buses can be crowded at peak times. With lots of luggage, consider a ride app for short legs.",
        },
      ],
    },
  },
  {
    id: "marble-mountains",
    group: "nearby",
    slug: { vi: "ngu-hanh-son", en: "marble-mountains" },
    related: ["getting-here", "from-danang-airport", "grab-and-taxi", "son-tra-peninsula", "my-khe-beach"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Ngũ Hành Sơn Đà Nẵng: gợi ý từ Chợ Hàn & lưu ý",
      metaDescription:
        "Đi Ngũ Hành Sơn từ Chợ Hàn: khoảng cách, cách đi và các hang động, chùa. Kiểm tra giờ mở cửa và xác nhận trước khi đi.",
      h1: "Ngũ Hành Sơn từ Chợ Hàn",
      lead: "Ngũ Hành Sơn (Núi Ngũ Hành) là quần thể núi đá vôi với hang động và chùa, nằm về phía nam Đà Nẵng. Dưới đây là gợi ý đi từ Chợ Hàn.",
      sections: [
        {
          id: "khoang-cach",
          title: "Khoảng cách và cách đi",
          body: "Ngũ Hành Sơn nằm về phía nam trung tâm Đà Nẵng, cách Chợ Hàn một khoảng di chuyển bằng xe. Khoảng cách và thời gian thay đổi, nên dùng bản đồ để định tuyến.",
          bullets: [
            "Vị trí: phía nam Đà Nẵng",
            "Di chuyển: taxi, Grab hoặc xe buýt",
            "Thời gian: thay đổi theo giờ, đường",
          ],
        },
        {
          id: "goi-y",
          title: "Gợi ý tham quan",
          body: "Khu vực có các hang động, chùa và viewpoint. Chi tiết mở cửa và đường đi thay đổi, nên hỏi thông tin tại chỗ hoặc xem bản đồ trước khi đi.",
        },
        {
          id: "luu-y",
          title: "Lưu ý",
          body: "Mang giày thoải mái, nước và mũ. Kiểm tra giờ mở cửa và điều kiện thời tiết trước khi đi. Giữ bản đồ để theo dõi lộ trình.",
        },
      ],
      faq: [
        {
          q: "Từ Chợ Hàn đi Ngũ Hành Sơn thế nào?",
          a: "Ngũ Hành Sơn nằm phía nam Đà Nẵng. Đi bằng taxi, Grab hoặc xe buýt; khoảng cách và giờ thay đổi, hãy dùng bản đồ.",
        },
        {
          q: "Ngũ Hành Sơn có gì?",
          a: "Có các hang động, chùa và điểm ngắm cảnh. Chi tiết thay đổi, hãy hỏi thông tin tại chỗ.",
        },
        {
          q: "Mất bao lâu để tham quan?",
          a: "Thời gian thay đổi theo lộ trình và tốc độ. Hãy dành đủ thời gian và kiểm tra giờ mở cửa.",
        },
        {
          q: "Có nên đi lúc nào?",
          a: "Tránh giữa trưa nắng gắt; sáng sớm hoặc chiều mát thường dễ chịu hơn.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Marble Mountains from Han Market: Ideas & Tips",
      metaDescription:
        "Visiting Marble Mountains from Han Market: distance, how to get there and caves, pagodas. Check opening hours and confirm before going.",
      h1: "Marble Mountains from Han Market",
      lead: "Marble Mountains (Ngu Hanh Son) is a cluster of limestone hills with caves and pagodas, south of Da Nang. Here are ideas for going from Han Market.",
      sections: [
        {
          id: "distance",
          title: "Distance and getting there",
          body: "Marble Mountains lie south of central Da Nang, a ride from Han Market. Distance and time vary, so use a map to route from the market.",
          bullets: [
            "Location: south of Da Nang",
            "Transport: taxi, Grab or bus",
            "Time: varies by hour and road",
          ],
        },
        {
          id: "ideas",
          title: "Visiting ideas",
          body: "The area has caves, pagodas and viewpoints. Opening details and paths change, so ask locally or check a map before going.",
        },
        {
          id: "notes",
          title: "Notes",
          body: "Wear comfortable shoes, bring water and a hat. Check opening hours and weather before going. Keep a map to follow the route.",
        },
      ],
      faq: [
        {
          q: "How do I get from Han Market to Marble Mountains?",
          a: "Marble Mountains are south of Da Nang. Go by taxi, Grab or bus; distance and time vary, so use a map.",
        },
        {
          q: "What is there to see?",
          a: "There are caves, pagodas and viewpoints. Details change, so ask locally.",
        },
        {
          q: "How long to visit?",
          a: "Time varies by route and pace. Allow enough time and check opening hours.",
        },
        {
          q: "When should I go?",
          a: "Avoid the hot midday; early morning or cooler afternoon is usually more pleasant.",
        },
      ],
    },
  },
  {
    id: "han-river-cruise",
    group: "nearby",
    slug: { vi: "du-thuyen-song-han", en: "han-river-cruise" },
    related: ["dragon-bridge", "han-river-bridge", "evening-walk", "night-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Du thuyền sông Hàn Đà Nẵng: gợi ý từ Chợ Hàn",
      metaDescription:
        "Du thuyền sông Hàn gần Chợ Hàn: bến tàu, giờ chạy và ngắm cầu. Kiểm tra lịch trình và xác nhận trước khi đi.",
      h1: "Du thuyền sông Hàn từ Chợ Hàn",
      lead: "Sông Hàn chảy qua trung tâm Đà Nẵng, ngay cạnh Chợ Hàn. Dưới đây là gợi ý về du thuyền ngắm sông và các cây cầu.",
      sections: [
        {
          id: "ben-tau",
          title: "Bến tàu và cách đi",
          body: "Các bến du thuyền thường nằm dọc sông Hàn, gần khu vực chợ. Vị trí và giờ chạy thay đổi, nên dùng bản đồ hoặc hỏi thông tin tại chỗ.",
          bullets: [
            "Bến: dọc sông, gần chợ",
            "Đi bộ: từ chợ ra bờ sông",
            "Giờ: kiểm tra lịch trình",
          ],
        },
        {
          id: "goi-y",
          title: "Gợi ý ngắm cảnh",
          body: "Tuyến thường đi ngang các cây cầu như Cầu Rồng, Cầu Sông Hàn. Chi tiết lộ trình thay đổi, hãy hỏi tại bến trước khi lên tàu.",
        },
        {
          id: "luu-y",
          title: "Lưu ý",
          body: "Hỏi giá và thời gian trước khi mua vé. Kiểm tra điều kiện thời tiết. Giữ vé và đến sớm trước giờ khởi hành.",
        },
      ],
      faq: [
        {
          q: "Từ Chợ Hàn đi du thuyền sông Hàn thế nào?",
          a: "Sông Hàn chảy ngay cạnh chợ. Các bến nằm dọc sông, đi bộ hoặc gọi xe đều được; hãy dùng bản đồ.",
        },
        {
          q: "Du thuyền có gì hay?",
          a: "Tuyến thường ngắm các cây cầu như Cầu Rồng, Cầu Sông Hàn. Chi tiết thay đổi, hỏi tại bến.",
        },
        {
          q: "Giá vé có đắt không?",
          a: "Giá thay đổi theo tuyến và thời lượng. Hỏi và xác nhận trước khi mua vé.",
        },
        {
          q: "Nên đi lúc nào?",
          a: "Chiều tà hoặc tối thường đẹp để ngắm cầu rực sáng. Kiểm tra lịch trình tại bến.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Han River Cruise from Han Market: Ideas & Tips",
      metaDescription:
        "Han River cruise near Han Market: piers, schedules and bridge views. Check the itinerary and confirm before going.",
      h1: "Han River cruise from Han Market",
      lead: "The Han River runs through central Da Nang, right next to Han Market. Here are ideas about river cruises and the bridges.",
      sections: [
        {
          id: "piers",
          title: "Piers and getting there",
          body: "Cruise piers are usually along the Han River, near the market area. Location and schedules vary, so use a map or ask locally.",
          bullets: [
            "Piers: along the river, near the market",
            "On foot: from the market to the riverbank",
            "Hours: check the schedule",
          ],
        },
        {
          id: "ideas",
          title: "Sightseeing ideas",
          body: "Routes usually pass bridges like Dragon Bridge and Han River Bridge. Itinerary details change, so ask at the pier before boarding.",
        },
        {
          id: "notes",
          title: "Notes",
          body: "Ask the price and duration before buying a ticket. Check the weather. Keep the ticket and arrive before departure.",
        },
      ],
      faq: [
        {
          q: "How do I get from Han Market to a Han River cruise?",
          a: "The Han River runs right next to the market. Piers are along the river, reachable on foot or by ride; use a map.",
        },
        {
          q: "What is nice about the cruise?",
          a: "Routes usually view bridges like Dragon Bridge and Han River Bridge. Details vary, ask at the pier.",
        },
        {
          q: "Is the ticket expensive?",
          a: "Prices vary by route and duration. Ask and confirm before buying.",
        },
        {
          q: "When should I go?",
          a: "Sunset or evening is usually nice for the lit bridges. Check the schedule at the pier.",
        },
      ],
    },
  },
  {
    id: "linh-ung-pagoda",
    group: "nearby",
    slug: { vi: "chua-linh-ung", en: "linh-ung-pagoda" },
    related: ["son-tra-peninsula", "marble-mountains", "from-danang-airport", "getting-here"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Chùa Linh Ứng Đà Nẵng: gợi ý từ Chợ Hàn & lưu ý",
      metaDescription:
        "Đi chùa Linh Ứng (bán đảo Sơn Trà) từ Chợ Hàn: tượng Quan Âm, đường đi. Kiểm tra giờ mở cửa và xác nhận trước khi đi.",
      h1: "Chùa Linh Ứng từ Chợ Hàn",
      lead: "Chùa Linh Ứng trên bán đảo Sơn Trà có tượng Quan Thế Âm cao nổi bật. Dưới đây là gợi ý đi từ Chợ Hàn.",
      sections: [
        {
          id: "vi-tri",
          title: "Vị trí và cách đi",
          body: "Chùa nằm trên bán đảo Sơn Trà, phía đông bắc Đà Nẵng, cách Chợ Hàn một khoảng di chuyển bằng xe. Khoảng cách và giờ thay đổi, nên dùng bản đồ.",
          bullets: [
            "Vị trí: bán đảo Sơn Trà",
            "Di chuyển: taxi, Grab hoặc tour",
            "Thời gian: thay đổi theo đường",
          ],
        },
        {
          id: "goi-y",
          title: "Gợi ý tham quan",
          body: "Điểm nhấn là tượng Quan Thế Âm cao và không gian chùa hướng biển. Chi tiết mở cửa thay đổi, hãy hỏi thông tin tại chỗ.",
        },
        {
          id: "luu-y",
          title: "Lưu ý",
          body: "Mặc trang phục lịch sự khi vào chùa. Mang nước, mũ và kiểm tra thời tiết. Kết hợp tham quan bán đảo Sơn Trà trong cùng ngày.",
        },
      ],
      faq: [
        {
          q: "Từ Chợ Hàn đi chùa Linh Ứng thế nào?",
          a: "Chùa ở bán đảo Sơn Trà, phía đông bắc Đà Nẵng. Đi bằng taxi, Grab hoặc tour; khoảng cách thay đổi, hãy dùng bản đồ.",
        },
        {
          q: "Chùa Linh Ứng có gì?",
          a: "Điểm nhấn là tượng Quan Thế Âm cao và không gian hướng biển. Chi tiết thay đổi, hỏi thông tin tại chỗ.",
        },
        {
          q: "Có mất phí không?",
          a: "Thông tin phí có thể thay đổi theo thời điểm. Hãy xác nhận tại chùa trước khi đi.",
        },
        {
          q: "Nên đi lúc nào?",
          a: "Buổi sáng thường mát và ít đông. Kiểm tra thời tiết và kết hợp tham quan Sơn Trà.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Linh Ung Pagoda from Han Market: Ideas & Tips",
      metaDescription:
        "Visiting Linh Ung Pagoda (Son Tra peninsula) from Han Market: the tall Goddess statue, how to get there. Check hours and confirm before going.",
      h1: "Linh Ung Pagoda from Han Market",
      lead: "Linh Ung Pagoda on the Son Tra peninsula has a prominent tall Goddess of Mercy statue. Here are ideas for going from Han Market.",
      sections: [
        {
          id: "location",
          title: "Location and getting there",
          body: "The pagoda sits on the Son Tra peninsula, northeast of Da Nang, a ride from Han Market. Distance and hours vary, so use a map.",
          bullets: [
            "Location: Son Tra peninsula",
            "Transport: taxi, Grab or tour",
            "Time: varies by road",
          ],
        },
        {
          id: "ideas",
          title: "Visiting ideas",
          body: "The highlight is the tall Goddess of Mercy statue and the sea-facing temple grounds. Opening details vary, so ask locally.",
        },
        {
          id: "notes",
          title: "Notes",
          body: "Dress modestly when entering the temple. Bring water, a hat and check the weather. Combine with a Son Tra peninsula visit the same day.",
        },
      ],
      faq: [
        {
          q: "How do I get from Han Market to Linh Ung Pagoda?",
          a: "The pagoda is on the Son Tra peninsula, northeast of Da Nang. Go by taxi, Grab or tour; distance varies, so use a map.",
        },
        {
          q: "What is there to see?",
          a: "The highlight is the tall Goddess of Mercy statue and the sea-facing grounds. Details vary, ask locally.",
        },
        {
          q: "Is there a fee?",
          a: "Fee information may change over time. Confirm at the pagoda before going.",
        },
        {
          q: "When should I go?",
          a: "Mornings are usually cooler and less crowded. Check the weather and combine with Son Tra.",
        },
      ],
    },
  },
  {
    id: "morning-walk",
    group: "routes",
    slug: { vi: "di-bo-buoi-sang", en: "morning-walk" },
    related: ["two-hour-walk", "evening-walk", "photo-spots", "da-nang-cathedral", "breakfast-near-han-market"],
    vi: {
      updated: "01/11/2026",
      metaTitle: "Đi dạo buổi sáng quanh Chợ Hàn: lộ trình & gợi ý",
      metaDescription:
        "Lộ trình đi bộ buổi sáng quanh Chợ Hàn: chợ, bờ sông và nhà thờ. Thời gian, ánh sáng và lưu ý an toàn.",
      h1: "Đi dạo buổi sáng quanh Chợ Hàn",
      lead: "Buổi sáng quanh Chợ Hàn có không khí chợ búa và ánh sáng đẹp. Dưới đây là gợi ý lộ trình và lưu ý.",
      sections: [
        {
          id: "lo-trinh",
          title: "Gợi ý lộ trình",
          body: "Bắt đầu từ Chợ Hàn lúc sáng sớm, đi dọc bờ sông Hàn về phía nhà thờ hoặc các con phố lân cận. Khoảng cách giữa các điểm thường đi bộ được, nhưng hãy theo dõi bản đồ.",
          bullets: [
            "Chợ Hàn: điểm xuất phát buổi sáng",
            "Bờ sông: đi bộ, ánh sáng đẹp",
            "Nhà thờ: kiến trúc gần chợ",
          ],
        },
        {
          id: "thoi-gian",
          title: "Thời gian và ánh sáng",
          body: "Sáng sớm trời mát và đông vui nhất ở chợ. Đây cũng là lúc ánh sáng đẹp để chụp ảnh mặt tiền chợ.",
        },
        {
          id: "luu-y",
          title: "Lưu ý an toàn",
          body: "Đi theo tuyến có đèn nếu trời còn tối, giữ tư trang và theo dõi lộ trình trên bản đồ. Xác nhận giờ các điểm trước khi đi xa.",
        },
      ],
      faq: [
        {
          q: "Buổi sáng quanh Chợ Hàn có gì hay?",
          a: "Có không khí chợ búa, bờ sông và kiến trúc nhà thờ gần đó. Khoảng cách đi bộ được, phù hợp dạo sáng.",
        },
        {
          q: "Mấy giờ nên đi dạo?",
          a: "Sáng sớm khi trời mát và chợ đông nhất. Đây cũng là lúc ánh sáng đẹp để chụp ảnh.",
        },
        {
          q: "Có an toàn không?",
          a: "Chọn tuyến có đèn nếu trời còn tối, giữ tư trang và theo dõi bản đồ. Cẩm nang không xác nhận an toàn tuyệt đối.",
        },
        {
          q: "Kết hợp được gì?",
          a: "Có thể ghé ăn sáng hoặc cà phê gần chợ sau khi dạo. Xem các gợi ý ăn sáng, cà phê quanh chợ.",
        },
      ],
    },
    en: {
      updated: "1 November 2026",
      metaTitle: "Morning Walk around Han Market: Route & Ideas",
      metaDescription:
        "Morning route around Han Market: market, riverside and cathedral. Timing, light and safety notes.",
      h1: "Morning walk around Han Market",
      lead: "Mornings around Han Market have a lively market atmosphere and nice light. Here are route ideas and notes.",
      sections: [
        {
          id: "route",
          title: "Route idea",
          body: "Start at Han Market early, walk along the Han River toward the cathedral or nearby streets. Distances between points are usually walkable, but follow a map.",
          bullets: [
            "Han Market: morning starting point",
            "Riverside: walk, nice light",
            "Cathedral: architecture near the market",
          ],
        },
        {
          id: "timing",
          title: "Timing and light",
          body: "Early morning is cool and busiest at the market. It is also the best light for photos of the market frontage.",
        },
        {
          id: "safety",
          title: "Safety notes",
          body: "Use lit routes if still dark, keep belongings close and follow the path on a map. Confirm each spot’s hours before going far.",
        },
      ],
      faq: [
        {
          q: "What is nice near Han Market in the morning?",
          a: "There is market atmosphere, the riverside and nearby cathedral architecture. Distances are walkable, good for a morning stroll.",
        },
        {
          q: "When should I walk?",
          a: "Early morning when it is cool and the market is busiest. It is also the best light for photos.",
        },
        {
          q: "Is it safe?",
          a: "Use lit routes if still dark, keep belongings close and follow a map. This guide does not guarantee absolute safety.",
        },
        {
          q: "What can I combine?",
          a: "You can grab breakfast or coffee near the market after walking. See the breakfast and coffee ideas around the market.",
        },
      ],
    },
  },
];

export function getTopic(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function topicSlugs(lang: "vi" | "en"): string[] {
  return TOPICS.map((t) => t.slug[lang]);
}

export function topicsByGroup(lang: "vi" | "en"): Record<TopicGroupId, Topic[]> {
  const result = {} as Record<TopicGroupId, Topic[]>;
  for (const id of Object.keys(TOPIC_GROUPS) as TopicGroupId[]) {
    result[id] = TOPICS.filter((t) => t.group === id);
  }
  return result;
}

export function topicRelated(topic: Topic, lang: "vi" | "en"): { title: string; href: string }[] {
  return topic.related
    .map((id) => getTopic(id))
    .filter((t): t is Topic => Boolean(t))
    .map((t) => ({
      title: t[lang].h1,
      href: lang === "vi" ? `/${t.slug.vi}/` : `/en/${t.slug.en}/`,
    }));
}
