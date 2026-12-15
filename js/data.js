// LÀNH LAB — Official Product Catalog (with Mini / Standard / 50ml Variants), Batch QR Records, Routines & Reviews
window.LANH_LAB_DATA = {
  brand: {
    name: "LÀNH LAB",
    intlName: "LANH LAB",
    tagline: "Thuần chay có bằng chứng • Clean Clinical Vegan",
    freeShipThreshold: 500000,
    promoCodes: {
      "MINI80": { type: "fixed", value: 80000, minOrder: 300000, label: "Voucher nâng cấp từ Starter Kit (-80.000đ)" },
      "LANHLAB15": { type: "percent", value: 0.15, minOrder: 250000, label: "Ưu đãi khách mới -15%" },
      "XANH50": { type: "fixed", value: 50000, minOrder: 400000, label: "Voucher Sống Xanh (-50.000đ)" }
    }
  },

  products: [
    {
      id: "LL-SRM-01",
      sku: "LL-SRM-01",
      nameEn: "LANH LAB Calm Barrier B5+ Vegan Serum",
      nameVi: "Tinh chất Phục hồi Hàng rào Da Thuần chay B5 5% & Phytoceramide",
      shortCategory: "Serum",
      categoryTag: "pha-1",
      phaseLabel: "Hero Pha 1 • Mở bán",
      inStock: true,
      volume: "30ml",
      ph: "5.3 – 5.6",
      isoPct: 93.4,
      price: 389000,
      originalPrice: 440000,
      defaultVariantIndex: 1,
      variants: [
        { code: "LL-SRM-10", label: "Mini 10ml", note: "Dùng thử 14 ngày", price: 119000, originalPrice: 139000 },
        { code: "LL-SRM-30", label: "Tiêu chuẩn 30ml", note: "Dùng 45–60 ngày", price: 389000, originalPrice: 440000 },
        { code: "LL-SRM-50", label: "Tiết kiệm 50ml", note: "Tiết kiệm hơn 15%", price: 569000, originalPrice: 680000 }
      ],
      rating: 4.9,
      reviewsCount: 186,
      soldText: "1,2k+ đã bán",
      batchCode: "B260501",
      image: "assets/images/serum-b5.jpg",
      skinGoals: ["nhay-cam", "sau-treatment", "me-bau"],
      badges: ["Hero SKU", "0% Mùi tinh dầu", "Patch Test"],
      summary: "Tinh chất water-gel thấm nhanh 5–10 giây kết hợp Panthenol B5 5%, Phytoceramide từ gạo & Rau má chuẩn hóa khử mùi nồng — hỗ trợ làm dịu đỏ rát và củng cố hàng rào da nhạy cảm. Có đủ 3 dung tích Mini 10ml, 30ml và 50ml.",
      texture: "Water-gel trong mướt, thấm ráo mịn sau 5–10 giây, không bóng dính trong thời tiết nóng ẩm Việt Nam.",
      packaging: "Chai thủy tinh mờ chống tia UV + Hộp giấy FSC mực đậu nành + Mã QR kiểm định theo số lô.",
      actives: [
        { name: "Panthenol (Vitamin B5) 5%", origin: "Đức • Sinh học thuần chay", benefit: "Làm dịu nhanh vùng da khô rát, hỗ trợ phục hồi biểu bì." },
        { name: "Chiết xuất Rau má chuẩn hóa (Madecassoside)", origin: "Việt Nam / Hàn Quốc • Khử mùi nồng", benefit: "Làm dịu da yếu, chống oxy hóa mà không có mùi thảo mộc gắt." },
        { name: "Phytoceramide (Ceramide thực vật từ Gạo)", origin: "Pháp • 100% Gốc thực vật", benefit: "Bù đắp lớp lipid bảo vệ da, giảm mất nước phòng điều hòa." },
        { name: "HA Đa phân tử & Betaine thực vật", origin: "Hàn Quốc • Lên men sinh học", benefit: "Cấp ẩm đa tầng bền lâu, không gây khô căng ngược." }
      ],
      inci: "Aqua, Panthenol (5%), Glycerin, Pentylene Glycol, Centella Asiatica Extract, Madecassoside, Ceramide NP (Plant-derived), Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Betaine, Allantoin, Dipotassium Glycyrrhizate, Ethylhexylglycerin.",
      usage: "Lấy 2–3 giọt thoa đều toàn mặt sáng và tối sau bước Nước dưỡng / Toner. Vỗ nhẹ 10 giây. Da siêu nhạy cảm nên test trước vùng quai hàm 24h."
    },
    {
      id: "LL-ESS-02",
      sku: "LL-ESS-02",
      nameEn: "LANH LAB Hydro Veil Essence-Lotion",
      nameVi: "Nước dưỡng Cấp ẩm Phục hồi Thuần chay Beta-Glucan & Ectoin",
      shortCategory: "Nước dưỡng cấp ẩm",
      categoryTag: "pha-1",
      phaseLabel: "Pha 1 • Mở bán",
      inStock: true,
      volume: "150ml",
      ph: "5.2 – 5.6",
      isoPct: 95.2,
      price: 319000,
      originalPrice: 360000,
      defaultVariantIndex: 2,
      variants: [
        { code: "LL-ESS-30", label: "Mini 30ml", note: "Thử 14 ngày", price: 89000, originalPrice: 109000 },
        { code: "LL-ESS-50", label: "Du lịch 50ml", note: "Gọn nhẹ mang bay", price: 139000, originalPrice: 165000 },
        { code: "LL-ESS-150", label: "Full-size 150ml", note: "Dùng 60–75 ngày", price: 319000, originalPrice: 360000 }
      ],
      rating: 4.9,
      reviewsCount: 124,
      soldText: "840+ đã bán",
      batchCode: "B260502",
      image: "assets/images/essence-lotion.jpg",
      skinGoals: ["nhay-cam", "sau-treatment", "me-bau"],
      badges: ["2-in-1 Thay Toner", "95,2% Thiên nhiên", "0% Cồn khô"],
      summary: "Nước dưỡng cấp ẩm đa tầng dạng lỏng nhẹ giàu Beta-Glucan thuần chay & Ectoin 0,8% — dùng thay luôn bước Toner cho người tối giản hoặc kết hợp Skin Flooding không khô căng ngược.",
      texture: "Lỏng mượt hơn serum một bậc, đậm ẩm hơn nước lã, vỗ tay thấm ráo sau 5 giây không nhờn rít.",
      packaging: "Chai nhựa tái sinh PCR (50–100%) nhẹ bền + Hộp giấy FSC + Tem niêm phong QR lô.",
      actives: [
        { name: "Beta-Glucan Thuần chay", origin: "Hàn Quốc • Yến mạch/Lên men", benefit: "Giữ nước vượt trội và làm dịu tức thì làn da đang nhạy cảm." },
        { name: "Ectoin (0,8%)", origin: "Đức • Lên men sinh học", benefit: "Tạo lớp khiên ẩm bảo vệ tế bào da trước khói bụi và máy lạnh." },
        { name: "Bisabolol thực vật & Allantoin", origin: "Brazil / Châu Âu • Thực vật", benefit: "Làm mềm mượt, giảm cảm giác căng rát ngay sau rửa mặt." }
      ],
      inci: "Aqua, Glycerin, Pentylene Glycol, Beta-Glucan, Ectoin, Panthenol, Bisabolol, Allantoin, Sodium PCA, Trehalose, Caprylyl Glycol, Ethylhexylglycerin.",
      usage: "Đổ 4–5 giọt ra lòng bàn tay, áp nhẹ lên mặt sáng & tối ngay sau khi rửa mặt. Có thể thấm bông đắp lotion mask 3 phút khi da khô căng."
    },
    {
      id: "LL-KIT-00",
      sku: "LL-KIT-00",
      nameEn: "LANH LAB 14-Day Calm Starter Kit",
      nameVi: "Bộ Trải nghiệm Phục hồi 14 Ngày cho Da Nhạy cảm (Mini Kit)",
      shortCategory: "Mini Trial Kit",
      categoryTag: "combo",
      phaseLabel: "Dùng thử • Tặng mã MINI80",
      inStock: true,
      volume: "10ml + 30ml",
      ph: "5.2 – 5.6",
      isoPct: 94.3,
      price: 139000,
      originalPrice: 169000,
      defaultVariantIndex: 0,
      variants: [
        { code: "LL-KIT-14D", label: "Mini 14 ngày (10ml+30ml)", note: "Tặng Voucher 80k", price: 139000, originalPrice: 169000 },
        { code: "LL-KIT-TRV", label: "Travel 3 món (+KCN 15ml)", note: "Tặng Voucher 80k", price: 249000, originalPrice: 299000 }
      ],
      rating: 5.0,
      reviewsCount: 215,
      soldText: "1,6k+ đã bán",
      batchCode: "B260501",
      image: "assets/images/starter-kit.jpg",
      skinGoals: ["nhay-cam", "sau-treatment", "me-bau"],
      badges: ["Dùng thử 14 ngày", "Tặng mã MINI80", "Rủi ro = 0"],
      summary: "Chưa chắc da mình hợp? Trải nghiệm trọn bộ đôi Pha 1 trong 14 ngày chỉ 139k — tặng kèm mã giảm 80.000đ (MINI80) khi quay lại nâng cấp chai Full-size và đủ quyền lợi Bảo hành 14 ngày!",
      texture: "Đầy đủ trải nghiệm kết cấu thật của Hydro Veil Essence-Lotion 30ml & Calm Barrier B5+ Serum 10ml.",
      packaging: "Hộp giấy FSC nhỏ gọn tiện mang du lịch + Thẻ Care Card hướng dẫn 14 ngày + Mã QR lô thật.",
      actives: [
        { name: "Calm Barrier B5+ Serum (10ml)", origin: "Đủ dùng sáng/tối 14 ngày", benefit: "Kiểm chứng trực tiếp độ êm, 0% mùi nồng & khả năng phục hồi da." },
        { name: "Hydro Veil Essence-Lotion (30ml)", origin: "Đủ dùng sáng/tối 14 ngày", benefit: "Cấp ẩm nền dịu nhẹ không gây bí lỗ chân lông." },
        { name: "Thẻ Voucher nâng cấp 80.000đ", origin: "Mã áp dụng: MINI80", benefit: "Trừ trực tiếp khi mua chai Full-size hoặc Combo Duo." }
      ],
      inci: "Gồm đầy đủ 2 bảng thành phần chuẩn ISO 16128 của LL-SRM-01 (93,4%) và LL-ESS-02 (95,2%), 100% thuần chay, 6 Không.",
      usage: "Ngày 1 test quai hàm 24h. Từ Ngày 2–14: Rửa mặt dịu → Vỗ Hydro Veil → Thoa 2 giọt Serum B5+ sáng và tối."
    },
    {
      id: "LL-CMB-01",
      sku: "LL-CMB-01",
      nameEn: "LANH LAB Minimalist Barrier Duo",
      nameVi: "Bộ đôi Phục hồi Tối giản Pha 1 (Serum + Nước dưỡng)",
      shortCategory: "Combo Tiết kiệm",
      categoryTag: "combo",
      phaseLabel: "Best Seller • Tiết kiệm 19–23%",
      inStock: true,
      volume: "30ml + 150ml",
      ph: "5.2 – 5.6",
      isoPct: 94.3,
      price: 649000,
      originalPrice: 800000,
      defaultVariantIndex: 0,
      variants: [
        { code: "LL-CMB-30", label: "Combo 30ml + 150ml", note: "Tiết kiệm 19% + Freeship", price: 649000, originalPrice: 800000 },
        { code: "LL-CMB-50", label: "Combo Lớn 50ml + 150ml", note: "Tiết kiệm 23% + Freeship", price: 799000, originalPrice: 1040000 }
      ],
      rating: 4.9,
      reviewsCount: 142,
      soldText: "920+ đã bán",
      batchCode: "B260501",
      image: "assets/images/combo-duo.jpg",
      skinGoals: ["nhay-cam", "sau-treatment", "me-bau"],
      badges: ["Tiết kiệm 151–241k", "Freeship", "Tặng bông hữu cơ"],
      summary: "Chu trình Skinimalism 2 bước chuẩn khoa học cho 60–90 ngày phục hồi hàng rào da — có cả bản Serum 30ml lẫn bản lớn 50ml, tự động Freeship toàn quốc và tặng kèm bông tẩy trang hữu cơ.",
      texture: "Kết hợp hoàn hảo không vón cục: Nước dưỡng mở đường ẩm → Serum B5+ khóa phục hồi êm mịn.",
      packaging: "Hộp quà giấy tái chế FSC không nilon thừa + Thẻ kích hoạt Zalo OA Bảo hành 14 ngày.",
      actives: [
        { name: "01 × Calm Barrier B5+ Vegan Serum (30ml / 50ml)", origin: "Chọn bản tiêu chuẩn hoặc 50ml", benefit: "Phục hồi hàng rào da chuyên sâu với B5 5% & Phytoceramide." },
        { name: "01 × Hydro Veil Essence-Lotion (150ml)", origin: "Giá lẻ 319.000đ", benefit: "Cấp ẩm đa tầng với Beta-Glucan & Ectoin." },
        { name: "Quà tặng kèm + Miễn phí vận chuyển", origin: "Trị giá ~60.000đ", benefit: "Túi bông tẩy trang cotton hữu cơ chưa tẩy trắng + Freeship." }
      ],
      inci: "100% Thuần chay, 0% hương liệu/tinh dầu/cồn khô/Paraben/chất cấm thai kỳ, đã kiểm nghiệm ISO 17025 & Patch Test.",
      usage: "Sử dụng đều sáng & tối: Bước 1 vỗ Hydro Veil Essence-Lotion → Bước 2 thoa 2–3 giọt Calm Barrier B5+ Serum."
    },
    {
      id: "LL-TON-03",
      sku: "LL-TON-03",
      nameEn: "LANH LAB Pure Balance Soothing Toner",
      nameVi: "Nước cân bằng Làm dịu Da Nhạy cảm Thuần chay pH 5.5",
      shortCategory: "Toner",
      categoryTag: "pha-1",
      phaseLabel: "Mở đặt trước • Đợt 2",
      inStock: true,
      volume: "200ml",
      ph: "5.3 – 5.5",
      isoPct: 96.0,
      price: 259000,
      originalPrice: 290000,
      defaultVariantIndex: 1,
      variants: [
        { code: "LL-TON-50", label: "Mini 50ml", note: "Thử & du lịch", price: 89000, originalPrice: 109000 },
        { code: "LL-TON-200", label: "Full-size 200ml", note: "Dùng 3–4 tháng", price: 259000, originalPrice: 290000 }
      ],
      rating: 4.9,
      reviewsCount: 54,
      soldText: "310+ đặt trước",
      batchCode: "B260503",
      image: "assets/images/soothing-toner.jpg",
      skinGoals: ["nhay-cam", "me-bau"],
      badges: ["96,0% Thiên nhiên", "pH 5.5", "0% Acid mạnh"],
      summary: "Nước cân bằng lỏng mát như nước tinh khiết với 96,0% thành phần gốc thiên nhiên — cân bằng pH 5.5 tức thì sau rửa mặt, 0% acid mạnh và cực hợp đắp Lotion Mask dịu da đỏ nóng.",
      texture: "Lỏng nhẹ như nước, thấm tức thì, hoàn toàn không dính rít hay châm chích.",
      packaging: "Chai nhựa tái sinh PCR miệng nhỏ giọt kiểm soát lượng + Hộp FSC.",
      actives: [
        { name: "Chiết xuất Hoa cúc & Diếp cá chuẩn hóa", origin: "Việt Nam / Hàn Quốc • Khử mùi gắt", benefit: "Làm mát dịu nhanh vùng da ửng đỏ đi nắng về." },
        { name: "Panthenol 1% & Chiết xuất Cam thảo", origin: "Đức / Thực vật", benefit: "Giảm căng rát sau bước làm sạch." },
        { name: "Sodium PCA & Glycerin thực vật", origin: "Châu Âu • Gốc thực vật", benefit: "Duy trì độ ẩm tự nhiên NMF và cân bằng pH 5.5." }
      ],
      inci: "Aqua, Glycerin, Houttuynia Cordata Extract, Chamomilla Recutita Flower Extract, Panthenol, Sodium PCA, Dipotassium Glycyrrhizate, Pentylene Glycol, Ethylhexylglycerin.",
      usage: "Thấm ra bông tẩy trang lau nhẹ theo chiều cấu tạo da hoặc đổ ra bông mỏng đắp Lotion Mask 3 phút cho vùng má đỏ nóng."
    },
    {
      id: "LL-CLN-04",
      sku: "LL-CLN-04",
      nameEn: "LANH LAB Cloud Soft Micellar Water",
      nameVi: "Nước tẩy trang Thuần chay Dịu êm Không cay mắt",
      shortCategory: "Nước tẩy trang",
      categoryTag: "pha-2",
      phaseLabel: "Pha 2 • Đặt trước Q3",
      inStock: true,
      volume: "400ml",
      ph: "5.3 – 5.8",
      isoPct: 94.5,
      price: 255000,
      originalPrice: 295000,
      defaultVariantIndex: 2,
      variants: [
        { code: "LL-CLN-50", label: "Mini 50ml", note: "Mang du lịch", price: 69000, originalPrice: 85000 },
        { code: "LL-CLN-200", label: "Vừa 200ml", note: "Dùng ~6 tuần", price: 159000, originalPrice: 185000 },
        { code: "LL-CLN-400", label: "Chai lớn 400ml", note: "Tiết kiệm nhất", price: 255000, originalPrice: 295000 }
      ],
      rating: 4.9,
      reviewsCount: 68,
      soldText: "Pre-order Q3",
      batchCode: "B260902",
      image: "assets/images/micellar-water.jpg",
      skinGoals: ["nhay-cam", "sau-treatment", "me-bau"],
      badges: ["Không PEG • Không cay mắt", "Có size Mini 50ml", "Patch Test vùng mắt"],
      summary: "Công nghệ Micellar 100% gốc dừa & ngô không chứa PEG — cuốn trôi kem chống nắng & bụi mịn chỉ trong 2–3 miếng bông mà tuyệt đối không cay mắt, không đắng môi, không khô căng.",
      texture: "Trong suốt tinh khiết như nước, không để lại màng nhớt, lau xong da vẫn mềm ẩm tự nhiên.",
      packaging: "Chai nhựa tái sinh PCR nắp bật tiện lợi — có đủ size Mini 50ml, 200ml & Chai đại 400ml.",
      actives: [
        { name: "Micellar Gốc Dừa & Ngô (Không PEG)", origin: "Đức / Châu Âu • 100% Thực vật", benefit: "Làm sạch sâu kem chống nắng dịu nhẹ mà không gây cay mắt hay phá vỡ hàng rào lipid." },
        { name: "Chiết xuất Yến mạch & Panthenol B5", origin: "Châu Âu • Thuần chay", benefit: "Giữ da mềm êm, không khô kít sau khi tẩy trang." },
        { name: "Betaine thực vật từ Củ cải đường", origin: "Phần Lan • Thực vật", benefit: "Bảo vệ cân bằng nước bề mặt da nhạy cảm." }
      ],
      inci: "Aqua, Polyglyceryl-4 Caprate, Coco-Glucoside, Glycerin, Betaine, Panthenol, Avena Sativa Kernel Extract, Pentylene Glycol, Sodium Benzoate.",
      usage: "Thấm đẫm bông tẩy trang, áp nhẹ 5 giây lên vùng mắt/môi rồi lau nhẹ nhàng toàn mặt mỗi tối trước bước rửa mặt."
    },
    {
      id: "LL-SUN-05",
      sku: "LL-SUN-05",
      nameEn: "LANH LAB Airy Shield Vegan Sun Fluid SPF 50+ PA++++",
      nameVi: "Sữa chống nắng Thuần chay Quang phổ rộng Ráo mịn Không cay mắt",
      shortCategory: "Kem chống nắng",
      categoryTag: "pha-2",
      phaseLabel: "Chủ lực Pha 2 • Test SPF 54.8",
      inStock: true,
      volume: "50ml",
      ph: "5.5 – 6.2",
      isoPct: 86.0,
      price: 379000,
      originalPrice: 430000,
      defaultVariantIndex: 1,
      variants: [
        { code: "LL-SUN-15", label: "Mini 15ml", note: "Thử & bỏ túi", price: 135000, originalPrice: 159000 },
        { code: "LL-SUN-50", label: "Tiêu chuẩn 50ml", note: "Dùng 1,5–2 tháng", price: 379000, originalPrice: 430000 }
      ],
      rating: 5.0,
      reviewsCount: 95,
      soldText: "Pre-order Q3",
      batchCode: "B260901",
      image: "assets/images/sun-fluid.jpg",
      skinGoals: ["nhay-cam", "sau-treatment", "me-bau"],
      badges: ["Công khai Test SPF 54.8", "PA++++", "Có Mini 15ml"],
      summary: "Sữa chống nắng thuần chay quang phổ rộng với màng lọc thế hệ mới siêu lành tính — công khai trực tiếp Phiếu Test SPF 54.8 & PA++++ qua mã QR, bôi đủ 2 đốt tay vẫn ráo mịn không vệt trắng.",
      texture: "Sữa lỏng Airy Fluid tan mượt trong 60 giây, finish bán lì tự nhiên, không vón khi chồng lên Serum B5+.",
      packaging: "Tuýp nhựa sinh học mía đường (Bio-PE) đầu vòi nhọn dễ định lượng + Hộp FSC + Mã QR phiếu Test SPF.",
      actives: [
        { name: "Tổ hợp Màng lọc Thế hệ mới (Tinosorb S/M, Uvinul A+)", origin: "Đức (BASF) • Thuần chay", benefit: "Bảo vệ phổ rộng UVA/UVB bền vững, không cay mắt, không chứa Oxybenzone/Octinoxate." },
        { name: "Squalane Thực vật (từ Mía đường)", origin: "Pháp • 100% Thực vật", benefit: "Giúp chất sữa tán mịn mướt, ráo thoáng không bóng dầu." },
        { name: "Ectoin & Chiết xuất Rau má chuẩn hóa", origin: "Đức / VN • Thực vật", benefit: "Làm dịu da trước tác động nhiệt và tia cực tím suốt ngày dài." }
      ],
      inci: "Aqua, Dibutyl Adipate, Diethylamino Hydroxybenzoyl Hexyl Benzoate (Uvinul A Plus), Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine (Tinosorb S), Methylene Bis-Benzotriazolyl Tetramethylbutylphenol (Tinosorb M), Squalane (Sugarcane), Ectoin, Centella Asiatica Extract, Glycerin.",
      usage: "Lắc nhẹ trước khi dùng. Thoa lượng đủ 2 đốt ngón tay cho toàn mặt & cổ mỗi sáng trước khi ra nắng 15 phút. Dễ làm sạch bằng Cloud Soft Micellar Water."
    }
  ],

  routines: {
    "sau-treatment": {
      title: "Cấp cứu Hàng rào Da sau Treatment / Mụn",
      subtitle: "Cắt bỏ toàn bộ acid mạnh rườm rà — chỉ giữ 2 bước phục hồi tinh gọn sáng & tối không mùi nồng.",
      steps: [
        { step: "Bước 1 (Sáng & Tối)", sku: "LL-ESS-02", note: "Vỗ nhẹ cấp ẩm nền làm dịu cảm giác xót rát tức thì" },
        { step: "Bước 2 (Sáng & Tối)", sku: "LL-SRM-01", note: "2–3 giọt B5 5% + Phytoceramide tiếp sức phục hồi hàng rào da" }
      ],
      bundleSku: "LL-CMB-01",
      bundleLabel: "Thêm Combo Minimalist Barrier Duo (649.000đ • Tiết kiệm 19%)"
    },
    "me-bau": {
      title: "Chu trình 3 Bước An toàn Tuyệt đối cho Mẹ bầu Nghén mùi",
      subtitle: "100% Thuần chay • 0% Hương liệu & Tinh dầu • 0% Retinoids/BHA cao • Đầy đủ kiểm định qua QR.",
      steps: [
        { step: "Bước 1 (Sáng & Tối)", sku: "LL-ESS-02", note: "Cấp ẩm mềm da khô thai kỳ, hoàn toàn không mùi gây buồn nôn" },
        { step: "Bước 2 (Sáng & Tối)", sku: "LL-SRM-01", note: "Phục hồi da khỏe, giảm nhạy cảm do thay đổi nội tiết" },
        { step: "Bước 3 (Buổi sáng)", sku: "LL-SUN-05", note: "Chống nắng phổ rộng lành tính giúp hạn chế sạm nám thai kỳ" }
      ],
      bundleSku: "LL-KIT-00",
      bundleLabel: "Bắt đầu an tâm với Starter Kit 14 ngày (139.000đ)"
    },
    "full-5": {
      title: "Hệ sinh thái Trọn bộ 5 Bước Thuần chay Đồng bộ",
      subtitle: "Khép kín từ Làm sạch → Cân bằng → Cấp ẩm → Phục hồi → Chống nắng, 100% không xung đột hoạt chất.",
      steps: [
        { step: "Bước 1 (Tối)", sku: "LL-CLN-04", note: "Tẩy sạch KCN & bụi mịn êm ru không cay mắt" },
        { step: "Bước 2 (Sáng & Tối)", sku: "LL-TON-03", note: "Cân bằng pH 5.5 & đắp lotion mask dịu mát" },
        { step: "Bước 3 (Sáng & Tối)", sku: "LL-ESS-02", note: "Cấp ẩm sâu đa tầng với Beta-Glucan & Ectoin" },
        { step: "Bước 4 (Sáng & Tối)", sku: "LL-SRM-01", note: "Khóa phục hồi chuyên sâu B5 5% & Phytoceramide" },
        { step: "Bước 5 (Sáng)", sku: "LL-SUN-05", note: "Bảo vệ toàn diện SPF 50+ PA++++ ráo mịn" }
      ],
      bundleSku: "LL-CMB-01",
      bundleLabel: "Đặt trước Combo Pha 1 ngay hôm nay (649.000đ)"
    }
  },

  batches: {
    "B260501": {
      code: "B260501", sku: "LL-SRM-01", name: "LANH LAB Calm Barrier B5+ Vegan Serum (10ml / 30ml / 50ml)",
      mfg: "01/05/2026", exp: "01/05/2028", pao: "12 tháng sau mở nắp", isoPct: 93.4,
      factory: "Nhà máy Gia công Đạt chuẩn CGMP-ASEAN (TP.HCM)",
      vegan: "100% Thuần chay • PETA & The Vegan Society",
      docs: [
        { title: "Phiếu Công bố Mỹ phẩm Sở Y tế", sub: "Số tiếp nhận: 1482/26/CBMP-HCM • Hiệu lực 5 năm", detail: "Cơ quan tiếp nhận: Sở Y tế TP.HCM (Tuân thủ TT 06/2011/TT-BYT).<br/>Sản phẩm: LANH LAB Calm Barrier B5+ Vegan Serum.<br/>Tính năng công bố: Giúp cấp ẩm, làm dịu da và hỗ trợ phục hồi hàng rào bảo vệ da.", stamp: "ĐÃ TIẾP NHẬN CÔNG BỐ" },
        { title: "Kiểm nghiệm Vi sinh & Kim loại nặng (ISO 17025)", sub: "Đạt chuẩn Chì, Thủy ngân, Asen & Vi sinh lô B260501", detail: "Phòng thí nghiệm đạt chuẩn ISO/IEC 17025.<br/>• Chì (Pb), Thủy ngân (Hg), Asen (As): KHÔNG PHÁT HIỆN.<br/>• pH đo thực tế lô B260501: 5.42.<br/>• Tổng số vi sinh vật & nấm mốc: ĐẠT CHUẨN AN TOÀN.", stamp: "PASS • ISO/IEC 17025" },
        { title: "Chứng nhận Patch Test Không Kích Ứng Da", sub: "Chỉ số kích ứng 0.00 trên nhóm da nhạy cảm (48 giờ)", detail: "Phương pháp: Dermatological Patch Test 48 giờ.<br/>Kết quả: Non-Irritating (Không gây kích ứng da).<br/>Phù hợp cho da nhạy cảm, da sau treatment và phụ nữ mang thai.", stamp: "DERMATOLOGICALLY TESTED" }
      ]
    },
    "B260502": {
      code: "B260502", sku: "LL-ESS-02", name: "LANH LAB Hydro Veil Essence-Lotion (30ml / 50ml / 150ml)",
      mfg: "02/05/2026", exp: "02/05/2028", pao: "12 tháng sau mở nắp", isoPct: 95.2,
      factory: "Nhà máy Gia công Đạt chuẩn CGMP-ASEAN (TP.HCM)",
      vegan: "100% Thuần chay • PETA & The Vegan Society",
      docs: [
        { title: "Phiếu Công bố Mỹ phẩm Sở Y tế", sub: "Số tiếp nhận: 1483/26/CBMP-HCM • Hiệu lực 5 năm", detail: "Tuân thủ Thông tư 06/2011/TT-BYT. Tính năng công bố: Cấp ẩm sâu, cân bằng và làm dịu làn da nhạy cảm.", stamp: "ĐÃ TIẾP NHẬN CÔNG BỐ" },
        { title: "Kiểm nghiệm ISO 17025 (Lô B260502)", sub: "Không kim loại nặng • pH 5.45 chuẩn sinh lý", detail: "Chì, Thủy ngân, Asen: Không phát hiện. Vi sinh vật hiếu khí & nấm mốc: ĐẠT CHUẨN.", stamp: "PASS • ISO/IEC 17025" },
        { title: "Patch Test Không Kích Ứng Da", sub: "An toàn cho da yếu & vùng da nhạy cảm", detail: "Chỉ số kích ứng trung bình 0.00 sau 48h kiểm nghiệm.", stamp: "DERMATOLOGICALLY TESTED" }
      ]
    },
    "B260503": {
      code: "B260503", sku: "LL-TON-03", name: "LANH LAB Pure Balance Soothing Toner (50ml / 200ml)",
      mfg: "04/05/2026", exp: "04/05/2028", pao: "12 tháng sau mở nắp", isoPct: 96.0,
      factory: "Nhà máy Gia công Đạt chuẩn CGMP-ASEAN (TP.HCM)",
      vegan: "100% Thuần chay • 0% Acid mạnh & Cồn khô",
      docs: [
        { title: "Phiếu Công bố Mỹ phẩm Sở Y tế", sub: "Số tiếp nhận: 1484/26/CBMP-HCM", detail: "Tính năng công bố: Làm sạch nhẹ nhàng, cân bằng độ pH và làm dịu da.", stamp: "ĐÃ TIẾP NHẬN CÔNG BỐ" },
        { title: "Kiểm nghiệm ISO 17025 & pH 5.5", sub: "Đạt chuẩn an toàn vi sinh & kim loại nặng", detail: "pH đo thực tế: 5.48. Không phát hiện kim loại nặng.", stamp: "PASS • ISO/IEC 17025" }
      ]
    },
    "B260901": {
      code: "B260901", sku: "LL-SUN-05", name: "LANH LAB Airy Shield Vegan Sun Fluid SPF 50+ PA++++ (15ml / 50ml)",
      mfg: "05/09/2026", exp: "05/09/2028", pao: "12 tháng sau mở nắp", isoPct: 86.0,
      factory: "Nhà máy Gia công Đạt chuẩn CGMP-ASEAN (Pha 2)",
      vegan: "100% Thuần chay • Thân thiện Rạn san hô",
      docs: [
        { title: "Phiếu Test Chỉ số Chống nắng SPF & PA Độc lập", sub: "SPF thực đo: 54.8 • PA++++ • Broad Spectrum >= 370nm", detail: "Phương pháp kiểm nghiệm chuẩn quốc tế ISO 24444.<br/>• Chỉ số SPF thực đo: <strong>54.8</strong> (Đạt chuẩn công bố SPF 50+).<br/>• Bảo vệ tia UVA: <strong>PA++++</strong>.<br/>• Không chứa Oxybenzone & Octinoxate.", stamp: "SPF 50+ PA++++ VERIFIED" },
        { title: "Phiếu Công bố SYT & Kiểm nghiệm ISO 17025", sub: "Số CBMP: 2190/26/CBMP-HCM • Đạt chuẩn an toàn", detail: "Đã hoàn tất công bố lưu hành & kiểm nghiệm kim loại nặng/vi sinh lô B260901.", stamp: "PASS • ISO/IEC 17025" },
        { title: "Patch Test Da Nhạy cảm & Không cay mắt", sub: "Dịu nhẹ vùng mắt khi đổ mồ hôi", detail: "Không ghi nhận phản ứng đỏ rát hay cay mắt trong thử nghiệm thực tế.", stamp: "DERMATOLOGICALLY TESTED" }
      ]
    },
    "B260902": {
      code: "B260902", sku: "LL-CLN-04", name: "LANH LAB Cloud Soft Micellar Water (50ml / 200ml / 400ml)",
      mfg: "06/09/2026", exp: "06/09/2028", pao: "12 tháng sau mở nắp", isoPct: 94.5,
      factory: "Nhà máy Gia công Đạt chuẩn CGMP-ASEAN (Pha 2)",
      vegan: "100% Thuần chay • Micellar Gốc Dừa Không PEG",
      docs: [
        { title: "Phiếu Công bố Mỹ phẩm Sở Y tế", sub: "Số tiếp nhận: 2191/26/CBMP-HCM", detail: "Tính năng công bố: Làm sạch lớp trang điểm, kem chống nắng và bụi bẩn dịu nhẹ.", stamp: "ĐÃ TIẾP NHẬN CÔNG BỐ" },
        { title: "Patch Test An toàn Da Nhạy cảm & Vùng mắt", sub: "0% PEG • 0% Cồn khô • Không cay mắt", detail: "Đạt chuẩn an toàn kích ứng da & dịu nhẹ vùng quanh mắt.", stamp: "EYE-SAFE TESTED" }
      ]
    }
  },

  reviews: [
    { name: "Minh Thư, 27t (TP.HCM)", tag: "Da yếu sau Retinol • Đã mua Serum 50ml & Hydro Veil", rating: 5, text: "Từng bỏ 2 chai thiên nhiên khác vì mùi thảo mộc nồng quá. Qua LÀNH LAB ấn tượng nhất là quét QR ra thẳng phiếu kiểm định của đúng số lô đáy chai, dùng hết chai 30ml êm quá mình lên thẳng chai 50ml luôn!" },
    { name: "Thanh Hà, 30t (Hà Nội)", tag: "Mẹ bầu tháng thứ 5 • Đã mua Serum & Hydro Veil", rating: 5, text: "Bầu nghén mùi kinh khủng mà hai chai này gần như không mùi luôn, bôi lên êm ru. Có đủ bảng 6 Không với giấy kiểm nghiệm công khai nên dùng mỗi tối nhẹ lòng cực kỳ, không bị áy náy lo ảnh hưởng bé." },
    { name: "Khánh Linh, 23t (Đà Nẵng)", tag: "Da dầu nhạy cảm • Đã thử Mini 10ml & Starter Kit", rating: 5, text: "Hãng tâm lý thực sự vì hầu hết sản phẩm đều có size Mini để test trước cho đỡ phí tiền. Dùng xong 10 ngày da êm quá nên mình dùng luôn mã MINI80 lên chai Serum 50ml siêu hời rồi nè!" }
  ],

  faqs: [
    { q: "LÀNH LAB có bán size Mini dùng thử và chai lớn 50ml tiết kiệm không?", a: "Có! Ngay trên từng thẻ sản phẩm, bạn có thể bấm chọn trực tiếp giữa dung tích Mini (10ml / 15ml / 30ml / 50ml), bản Tiêu chuẩn và bản Tiết kiệm (như Serum 50ml, Tẩy trang 400ml, Combo lớn 50ml + 150ml)." },
    { q: "LÀNH LAB khác gì so với mỹ phẩm thiên nhiên thông thường?", a: "100% sản phẩm LÀNH LAB đều thuần chay thật (không mật ong, không sáp ong), 0% hương liệu và 0% tinh dầu gây kích ứng mùi, sử dụng hệ bảo quản xanh chuẩn ECOCERT ổn định 12 tháng sau mở nắp, và mỗi vỏ hộp đều có mã QR tra cứu hồ sơ kiểm định thực tế của đúng số lô." },
    { q: "Sản phẩm có dùng được cho phụ nữ mang thai và sau sinh không?", a: "Có. Toàn bộ danh mục tuân thủ Hiến chương 6 Không (không Retinoids, không BHA nồng độ cao, không Paraben, không hương liệu/tinh dầu, không cồn khô) và đã qua Patch Test không kích ứng. Bảng INCI đầy đủ được công khai rõ ràng để mẹ bầu dễ dàng tham khảo thêm ý kiến bác sĩ." },
    { q: "Nếu tôi mua về mà da vẫn bị kích ứng thì sao?", a: "LÀNH LAB áp dụng chính sách Bảo hành An tâm 14 ngày: sau khi nhận hàng, bạn quét QR trên hộp để kích hoạt qua Zalo OA và test trước vùng quai hàm 24h. Nếu phát sinh kích ứng khi dùng đúng hướng dẫn, chuyên viên sẽ hỗ trợ 1-1 trong 2 giờ và hoàn tiền 100%." }
  ]
};
