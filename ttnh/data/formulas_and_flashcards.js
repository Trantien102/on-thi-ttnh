/* ============================================================================
 * ÔN THI TIỀN TỆ, NGÂN HÀNG & FINTECH — BÀI TẬP CÔNG THỨC (ĐỔI SỐ NGẪU NHIÊN),
 * THẺ GHI NHỚ (FLASHCARDS) & TÓM TẮT 6 CHƯƠNG (GẮN ĐÚNG CLIP VIDEO!)
 * ============================================================================ */

window.TTNH_CHAPTERS = [
  {
    id: 1,
    code: "CHƯƠNG 1",
    title: "Tổng quan về Tiền tệ & Hệ thống thanh toán",
    short: "Tiền tệ & Cung tiền M0–M4",
    icon: "💵",
    color: "#0f766e",
    bg: "#e6f6f2",
    hasFormula: true,
    summaryPoints: [
      { k: "Bản chất tiền tệ", v: "Karl Marx: hàng hóa đặc biệt làm vật ngang giá chung · Mishkin: tài sản được chấp nhận rộng rãi để thanh toán/trả nợ. Phân biệt Tiền (Money), Thu nhập (dòng chảy) và Của cải (tồn kho). Tài sản thuần = Tổng tài sản − Nợ phải trả.", clipId: "ch1_00" },
      { k: "3 Chức năng & Thanh khoản", v: "1. Phương tiện trao đổi (quan trọng nhất, xóa trùng khớp nhu cầu kép) · 2. Đơn vị đo lường giá trị (không có tiền cần N(N−1)/2 cặp giá, có tiền chỉ N giá) · 3. Lưu giữ giá trị (yếu đi khi lạm phát cao). Thanh khoản = tốc độ & chi phí chuyển ra tiền mặt.", clipId: "ch1_01" },
      { k: "Hóa tệ & Chế độ bản vị", v: "Hóa tệ có giá trị nội tại (muối, trà, vỏ sò, vàng/bạc; xu đầu tiên Lydia TK VII TCN). Các chế độ: Song bản vị → Bản vị vàng cổ điển (sụp 1914–1918) → Vàng thoi/Hối đoái vàng (1929–33) → Bretton Woods (1944–1971).", clipId: "ch1_02" },
      { k: "Tiền pháp định (Fiat)", v: "Giá trị nội tại < danh nghĩa, lưu hành nhờ pháp luật & niềm tin. 3 ưu điểm: nhẹ, chi phí thấp, linh hoạt cung tiền. Tại VN: đơn vị Đồng (VND), NHNN độc quyền phát hành, nghiêm cấm từ chối tiền hợp pháp. Mặt trái: siêu lạm phát (Zimbabwe 2008).", clipId: "ch1_03" },
      { k: "Séc & E-Money vs Bitcoin", v: "Tờ séc KHÔNG phải tiền (số dư tài khoản mới là tiền). E-Money (thẻ ghi nợ xuất hiện sớm nhất, thẻ tín dụng, ví điện tử) gắn với tiền pháp định — khác hoàn toàn Bitcoin biến động giá quá mạnh.", clipId: "ch1_04" },
      { k: "CBDC (Tiền số NHTW)", v: "3 đặc điểm lõi: Khoản nợ trực tiếp của NHTW · Kiểm soát tập trung · Có khả năng truy xuất. Gồm CBDC Bán lẻ (dân cư/DN) và Bán buôn (liên ngân hàng). Giải pháp bảo vệ NHTM: mô hình 2 tầng (e-CNY), không trả lãi, giới hạn số dư.", clipId: "ch1_05" },
      { k: "Cung tiền M0–M4", v: "M0/MB = C + R · M1 = C + D (thanh khoản cao nhất) · M2 = M1 + T + MMF · M3 = M2 + K (Mỹ ngừng công bố từ 2006) · M4 = M3 + S. Quy tắc vàng: chuyển trong cùng khối M ➔ tổng khối M không đổi (rút ATM ➔ M1 không đổi; chuyển sang tiết kiệm ➔ M1 giảm, M2 không đổi).", clipId: "ch1_06" }
    ]
  },
  {
    id: 2,
    code: "CHƯƠNG 2",
    title: "Thị trường Tài chính & Công cụ Tài chính",
    short: "Tiền tệ · Trái phiếu · Cổ phiếu · FX",
    icon: "📈",
    color: "#1d4ed8",
    bg: "#e8f0fe",
    hasFormula: true,
    summaryPoints: [
      { k: "Thị trường Tiền tệ (< 1 năm)", v: "3 đặc trưng: kỳ hạn < 1 năm, thanh khoản rất cao, rủi ro vỡ nợ thấp. 2 mục đích: lưu trữ vốn tạm nhàn rỗi & bổ sung thanh khoản kịp thời. 6 chủ thể: Kho bạc, NHTW, NHTM, DN, Bảo hiểm/Quỹ hưu trí, Cá nhân.", clipId: "ch2_01" },
      { k: "Tín phiếu Kho bạc (TPKB)", v: "Bán chiết khấu (P < F), không trả lãi định kỳ. Đáo hạn: i = (F−P)/P × (360 hoặc 365)/n. Bán trước đáo hạn (thứ cấp): Y = (SP−PP)/PP × (365/n) — Bẫy thi: dùng giá bán SP & số ngày thực nắm n!", clipId: "ch2_02" },
      { k: "Repo · CCTG · Thương phiếu · CPNH", v: "Repo = vay ngắn hạn thế chấp CK (KHÔNG có thị trường thứ cấp) · CCTG = công cụ VÔ DANH của NHTM · Thương phiếu = không bảo đảm, ≤ 270 ngày, bán chiết khấu · CPNH = phổ biến trong xuất nhập khẩu.", clipId: "ch2_03" },
      { k: "Trái phiếu & Dòng tiền", v: "Thị trường vốn (≥ 1 năm). Mua trái phiếu = BẠN CHO VAY (Chủ nợ). 3 thông số khóa cứng: Mệnh giá (gốc), Lãi suất Coupon cố định (nhận lãi đều mỗi năm), Kỳ hạn (đáo hạn nhận lãi cuối + đủ gốc).", clipId: "ch2_04" },
      { k: "3 Loại Trái phiếu", v: "1. TP Chính phủ (an toàn nhất, lãi thấp nhất) · 2. TP Đô thị gồm Nghĩa vụ chung (lấy thuế chung trả) & Doanh thu (lấy tiền thu phí dự án trả) · 3. TP Doanh nghiệp (rủi ro cao hơn ➔ lãi coupon cao hơn).", clipId: "ch2_04" },
      { k: "Quy luật Giá ⇅ Lợi suất TP", v: "Vì tiền lãi Coupon bị KHÓA CỨNG: khi lãi suất thị trường TĂNG (8% → 12%), giá TP cũ BUỘC GIẢM (100tr → 96,4tr để 11,6/96,4 = 12%). Khi lãi suất GIẢM (8% → 5%), giá TP cũ TĂNG (100tr → 102,9tr để 5,1/102,9 = 5%).", clipId: "ch2_04" },
      { k: "Cổ phiếu · Thế chấp · Thuê TC", v: "CP Phổ thông: cổ tức biến động, CÓ quyền bỏ phiếu, bồi thường sau cùng. CP Ưu đãi: cổ tức CỐ ĐỊNH, thường KHÔNG bỏ phiếu, ưu tiên bồi thường TRƯỚC cổ đông phổ thông. Vay thế chấp bảo đảm bằng TS; Cho thuê TC có mô hình 2 bên & 3 bên.", clipId: "ch2_07" },
      { k: "Ngoại hối (FX) & 5 Công cụ", v: "Mua bán chủ yếu là TIỀN GỬI NGÂN HÀNG các đồng tiền (không phải tiền mặt). 5 công cụ: Spot (T+2) · Forward (chốt hôm nay giao tương lai) · Future (chuẩn hóa trên sàn) · Swap (mua+bán cùng lượng khác ngày) · Option (Call mua / Put bán: CÓ QUYỀN, KHÔNG CÓ NGHĨA VỤ!).", clipId: "ch2_08" },
      { k: "Tỷ giá Hối đoái", v: "Nội tệ TĂNG giá ➔ hàng nội đắt hơn (bất lợi XK, lợi NK). Nội tệ GIẢM giá ➔ hàng nội rẻ hơn (kích thích XK). 3 nhân tố Dài hạn (mức giá chung, thuế quan/hạn ngạch, năng suất) · 7 nhân tố Ngắn hạn (nổi bật nhất là lãi suất trong/ngoài nước).", clipId: "ch2_08" }
    ]
  },
  {
    id: 3,
    code: "CHƯƠNG 3",
    title: "Ngân hàng Thương mại & Quản trị Rủi ro",
    short: "Nghiệp vụ · Digital Bank · 8 Rủi ro",
    icon: "🏦",
    color: "#0369a1",
    bg: "#e0f2fe",
    hasFormula: true,
    summaryPoints: [
      { k: "Bản chất & 4 Loại hình NH", v: "Doanh nghiệp kinh doanh tiền tệ (nhận tiền gửi, cấp tín dụng, thanh toán), lợi nhuận từ chênh lệch lãi suất. 4 loại: NHTM (Cổ phần & TNHH), NH Đầu tư (IPO, M&A), NH Chuyên doanh (SME/cá nhân giàu), NH Đa năng.", clipId: "ch3_00" },
      { k: "5 Chức năng & 4 Vai trò", v: "3 Vi mô: Trung gian tín dụng (quan trọng nhất), Trung gian thanh toán, Trung gian đầu tư. 2 Vĩ mô đặc biệt: TẠO TIỀN (bút tệ, rr thấp → tạo tiền nhiều) & TRUYỀN DẪN CSTT.", clipId: "ch3_01" },
      { k: "Huy động vốn & Thanh toán", v: "Huy động: tiền gửi KKH, CKH, tiết kiệm, phát hành CD/kỳ phiếu/trái phiếu NH. Thanh toán: mở TK, phát hành thẻ, Séc, UNC, nhờ thu, UNT, L/C, thu hộ – chi hộ.", clipId: "ch3_07" },
      { k: "Cấp tín dụng & Tài trợ Dự án", v: "Cho vay truyền thống/thấu chi · Tài trợ dự án (nguồn trả nợ dựa vào DÒNG TIỀN NỘI BỘ chính dự án, không dựa công ty mẹ) · Tài trợ BĐS TM/XK · Chiết khấu hối phiếu (thu tiền mặt sớm).", clipId: "ch3_07" },
      { k: "Bao thanh toán & Bảo lãnh", v: "Bao thanh toán (Factoring): chuyển nhượng khoản phải thu/trả nhận tiền sớm (4 loại tại VN: bán/mua, trong nước/quốc tế; 3 hình thức: theo món/hạn mức/đồng BTT). Bảo lãnh NH: cam kết văn bản 3 bên, độc lập, ngoại bảng — bảo vệ BÊN NHẬN BẢO LÃNH.", clipId: "ch3_07" },
      { k: "E-Banking · Digital Banking · Digital Bank", v: "E-Banking: chỉ là kênh hỗ trợ giao dịch cơ bản · Digital Banking: số hóa TOÀN BỘ quy trình từ lõi đến vận hành · Digital Bank: ngân hàng số thuần KHÔNG CÓ CHI NHÁNH VẬT LÝ. 4 hạn chế: an ninh mạng, chi phí lớn, nhân lực, người lớn tuổi.", clipId: "ch3_07" },
      { k: "8 Loại Rủi ro Ngân hàng", v: "4 Rủi ro Tài chính: Thị trường, Tín dụng, Hoạt động (lỗi hệ thống/nhập sai), Thanh khoản. 4 Phi tài chính: Tuân thủ (AML), Chiến lược, Danh tiếng, Mô hình. Dây chuyền: Tin đồn (Danh tiếng) → Rút tiền ồ ạt → Rủi ro Thanh khoản!", clipId: "ch3_07" }
    ]
  },
  {
    id: 4,
    code: "CHƯƠNG 4",
    title: "Ngân hàng Trung ương & Chính sách Tiền tệ",
    short: "OMO · Số nhân m1, m2 · Fisher/Keynes",
    icon: "🏛️",
    color: "#7c3aed",
    bg: "#f3e8ff",
    hasFormula: true,
    summaryPoints: [
      { k: "Lịch sử, 5 Chức năng & Độc lập", v: "Sveriges Riksbank (1668), Fed (1913), NHNN VN (6/5/1951; 1961 đổi tên; 1990 hệ 2 cấp). 5 chức năng (Người cho vay cuối cùng; KHÔNG nhận tiền gửi dân cư!). 4 mức độc lập: Goal > Target > Instrument > Limited. Độc lập càng cao ➔ lạm phát càng thấp.", clipId: "ch4_00" },
      { k: "Bảng CĐ, OMO & Bẫy MB", v: "Tài sản: Chứng khoán + Cho vay TCTD. Nợ: MB = C + R. OMO mua/bán tác động R & MB đúng 1:1 (4 ưu điểm: chính xác, tức thời, chủ động, dễ đảo ngược). Thuế & chi tiêu công là Tài khóa. Bẫy: dân rút tiền mặt ➔ C↑ bằng R↓ ➔ MB KHÔNG ĐỔI!", clipId: "ch4_02" },
      { k: "Số nhân tiền m1 & m2", v: "Giản đơn (c=0, e=0): ΔD = (1/rr)×ΔR. Thực tế: m1 = (1+c)/(rr+e+c); m2 = (1+c+t+f)/(rr+e+c). Chỉ rr do NHTW quy định (c, t do dân; e do NHTM). Hễ rr, e hoặc c TĂNG ➔ số nhân GIẢM!", clipId: "ch4_04" },
      { k: "3 Lý thuyết Cầu tiền", v: "Fisher: MV=PY, V cố định ngắn hạn, lãi suất KHÔNG ảnh hưởng. Keynes: Ưa thích thanh khoản (3 động cơ: giao dịch, dự phòng, đầu cơ), nghịch biến lãi suất i, V không hằng số. Friedman: Thu nhập thường xuyên Yp, 3 TS thay thế, πe↑ ➔ cầu tiền↓, i ít ảnh hưởng.", clipId: "ch4_05" },
      { k: "Công cụ, Mục tiêu & Truyền dẫn", v: "3 công cụ: OMO, Chiết khấu, rr (+ trả lãi dự trữ sau 2008; VN: NĐ 102/2022). 3 mục tiêu cuối: ổn định tiền tệ, tăng trưởng bền vững, việc làm cao (KHÔNG phải tối đa hóa lợi nhuận NHTM!). 3 kênh truyền dẫn: Lãi suất, Tobin's q & của cải, Tín dụng NH.", clipId: "ch4_07" }
    ]
  },
  {
    id: 5,
    code: "CHƯƠNG 5",
    title: "Công nghệ Tài chính (Fintech)",
    short: "3 Làn sóng · 6 Mô hình · Lee & Shin",
    icon: "📱",
    color: "#b45309",
    bg: "#fef3c7",
    hasFormula: true,
    summaryPoints: [
      { k: "Khái niệm, Số liệu VN & 3 Làn sóng", v: "Định nghĩa BIS / IMF / FSB. Tại VN: 100→272 cty (2015–2023), 17,8→36,6tr người dùng, 11,5→32,2 tỷ $ thanh toán số. 3 làn sóng: 1. Thanh toán ĐT → 2. Blockchain (bất biến, phi tập trung) → 3. AI (6 ứng dụng).", clipId: "ch5_00" },
      { k: "6 Mô hình Fintech", v: "1. P2P Lending (NĐ 94/2025, KHÔNG nhận tiền gửi, cạnh tranh TC vi mô) · 2. Tài chính cá nhân (robo-advisor) · 3. Thanh toán (lớn nhất: MoMo, ZaloPay, VNPay) · 4. Crowdfunding · 5. Insurtech · 6. Regtech (KYC, AML).", clipId: "ch5_01" },
      { k: "Hệ sinh thái & 5 Rủi ro", v: "Lee & Shin (2018) — 5 bên: Startup Fintech (TRUNG TÂM), TCTD truyền thống, Nhà PT công nghệ, Cơ quan quản lý (Regulatory Sandbox), Khách hàng (18–34t, nguồn doanh thu chính). World Bank (2022) — 5 rủi ro: An ninh mạng, Gian lận OTP, Ổn định hệ thống, Quyền riêng tư DL, Cạnh tranh không lành mạnh.", clipId: "ch5_03" }
    ]
  },
  {
    id: 6,
    code: "CHƯƠNG 6",
    title: "Công nghệ Thúc đẩy Fintech",
    short: "Big Data 7V · AI/ML · Blockchain · API",
    icon: "🤖",
    color: "#be123c",
    bg: "#ffe4e6",
    hasFormula: true,
    summaryPoints: [
      { k: "6.1 Dữ liệu lớn (Big Data & 7V)", v: "Khởi nguồn giữa thập niên 1990, phổ biến từ 2004 (Google MapReduce). 7V: Volume (TB/PB/ZB), Variety (Có cấu trúc · Không cấu trúc · Bán cấu trúc XML/JSON/HTML/metadata), Velocity (thời gian thực), Veracity (làm sạch & thiên lệch mẫu), Value, Variability, Visualization. 5 ứng dụng TCNH.", clipId: "ch6_00" },
      { k: "6.2 Trí tuệ nhân tạo & Học máy", v: "AI (NASA 2025, McKinsey 2025) & Machine Learning (Mitchell, 1997 — học từ dữ liệu không cần lập trình rõ ràng từng nhiệm vụ). 7 ứng dụng TCNH: Phát hiện gian lận, Chấm điểm tín dụng, Giám sát AML, Phân khúc KH, Giao dịch thuật toán, Quản lý rủi ro (tín dụng/thị trường/thanh khoản), Cá nhân hóa & Chatbots.", clipId: "ch6_00" },
      { k: "6.3 Chuỗi khối (Blockchain)", v: "Sổ cái phân tán bất biến liên kết bằng hàm băm (Yaga et al., 2019). 6 đặc điểm: Phi tập trung, Bất biến, Bảo mật (hàm băm), Công khai & riêng tư, Minh bạch, Hiệu quả. 7 ứng dụng: Thanh toán QT (Ripple), P2P, KYC, Hợp đồng thông minh (Smart Contracts), Token hóa tài sản, Kiểm toán, Chuỗi cung ứng tài chính.", clipId: "ch6_02" },
      { k: "6.4 Giao diện lập trình (API)", v: "Cầu nối phần mềm trao đổi dữ liệu theo quy tắc chuẩn. 5 đặc điểm: Ẩn danh (cần hợp đồng), Mở rộng (Scalability), Tương tác (Interoperability), Nhất quán (Consistency), Trừu tượng (Abstraction). 4 ứng dụng TCNH: Ngân hàng mở (Open Banking), Tích hợp DV tài chính, Xác thực không chia sẻ mật khẩu, Phân tích tài chính.", clipId: "ch6_03" }
    ]
  }
];

/* ============================================================================
 * 10 BÀI TẬP CÔNG THỨC TƯƠNG TÁC — ĐỔI SỐ NGẪU NHIÊN MỖI LẦN + GẮN ĐÚNG CLIP!
 * ============================================================================ */
function rndInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

window.TTNH_FORMULA_GENERATORS = [
  {
    id: "f_networth",
    chapter: 1,
    clipId: "ch1_00",
    title: "Tính Giá trị Tài sản thuần (Net Worth)",
    formula: "Tài sản thuần = Tổng Tài sản − Nợ phải trả",
    unit: "tỷ đồng",
    generate() {
      const nha = pick([2.4, 3.0, 3.5, 4.2, 5.0]);
      const xe = pick([0.4, 0.5, 0.6, 0.8]);
      const tien = pick([0.2, 0.3, 0.5, 0.7]);
      const no = pick([0.8, 1.0, 1.2, 1.5, 1.8]);
      const tongTS = +(nha + xe + tien).toFixed(2);
      const ans = +(tongTS - no).toFixed(2);
      return {
        prompt: `Một cá nhân sở hữu nhà trị giá ${nha} tỷ, xe ô tô ${xe} tỷ, tiền gửi ngân hàng ${tien} tỷ và đang vay ngân hàng ${no} tỷ đồng. Hãy tính Giá trị Tài sản thuần (Net Worth) của người này (tỷ đồng).`,
        answer: ans,
        tolerance: 0.02,
        steps: [
          `Bước 1: Tổng Tài sản = Nhà (${nha}) + Xe (${xe}) + Tiền gửi (${tien}) = ${tongTS} tỷ đồng.`,
          `Bước 2: Tài sản thuần = Tổng Tài sản − Nợ phải trả = ${tongTS} − ${no} = ${ans} tỷ đồng.`,
          `Lưu ý bẫy: Không chỉ tính mỗi tiền gửi (${tien} tỷ) và tuyệt đối không quên trừ khoản nợ (${no} tỷ)!`
        ]
      };
    }
  },
  {
    id: "f_price_pairs",
    chapter: 1,
    clipId: "ch1_01",
    title: "Số cặp tỷ giá trao đổi (Không có tiền tệ)",
    formula: "Số cặp giá = N × (N − 1) / 2",
    unit: "cặp giá",
    generate() {
      const n = pick([20, 50, 80, 100, 200, 500, 1000]);
      const ans = (n * (n - 1)) / 2;
      return {
        prompt: `Trong nền kinh tế hàng đổi hàng (chưa có tiền tệ) gồm ${n} loại hàng hóa khác nhau, cần niêm yết bao nhiêu cặp tỷ giá trao đổi?`,
        answer: ans,
        tolerance: 0.5,
        steps: [
          `Áp dụng công thức tổ hợp chập 2: N × (N − 1) / 2.`,
          `Thay N = ${n}: ${n} × ${n - 1} / 2 = ${ans.toLocaleString("vi-VN")} cặp giá.`,
          `Khi có tiền tệ làm đơn vị đo lường giá trị, nền kinh tế chỉ cần đúng ${n} mức giá!`
        ]
      };
    }
  },
  {
    id: "f_tbill_hold",
    chapter: 2,
    clipId: "ch2_02",
    title: "Lãi suất chiết khấu TPKB (Nắm giữ đến đáo hạn)",
    formula: "i = (F − P) / P × (360 / n)   [hoặc 365/n theo đầu tư]",
    unit: "%/năm",
    generate() {
      const F = pick([1000, 5000, 10000]);
      const disc = pick([2, 3, 4, 5, 8, 12]) * (F / 1000);
      const P = F - disc;
      const n = pick([28, 60, 90, 91, 180]);
      const base = pick([360, 365]);
      const ans = +(((F - P) / P) * (base / n) * 100).toFixed(2);
      return {
        prompt: `Một Tín phiếu Kho bạc kỳ hạn n = ${n} ngày, mệnh giá F = ${F.toLocaleString("vi-VN")}$, được bán với giá chiết khấu P = ${P.toLocaleString("vi-VN")}$. Tính lãi suất hàng năm theo quy ước ${base} ngày/năm (%, làm tròn 2 chữ số thập phân).`,
        answer: ans,
        tolerance: 0.03,
        steps: [
          `Chênh lệch chiết khấu: F − P = ${F.toLocaleString("vi-VN")} − ${P.toLocaleString("vi-VN")} = ${disc.toLocaleString("vi-VN")}$.`,
          `Áp dụng: i = (${disc} / ${P}) × (${base} / ${n}) = ${ans}% / năm.`
        ]
      };
    }
  },
  {
    id: "f_tbill_sell",
    chapter: 2,
    clipId: "ch2_02",
    title: "Lợi suất TPKB bán trước đáo hạn (Thị trường thứ cấp)",
    formula: "Y = (SP − PP) / PP × (365 / n thực nắm)",
    unit: "%/năm",
    generate() {
      const F = 10000;
      const origTerm = pick([91, 182]);
      const PP = pick([9850, 9880, 9900, 9920]);
      const gain = pick([40, 50, 60, 70, 80]);
      const SP = PP + gain;
      const holdDays = pick([30, 45, 60, 75]);
      const ans = +(((SP - PP) / PP) * (365 / holdDays) * 100).toFixed(2);
      return {
        prompt: `Nhà đầu tư mua Tín phiếu Kho bạc kỳ hạn gốc ${origTerm} ngày (mệnh giá ${F.toLocaleString("vi-VN")}$) với giá PP = ${PP.toLocaleString("vi-VN")}$, sau đúng ${holdDays} ngày bán lại trên thị trường thứ cấp với giá SP = ${SP.toLocaleString("vi-VN")}$. Tính lợi suất đầu tư hàng năm Y theo cơ sở 365 ngày (%, làm tròn 2 chữ số).`,
        answer: ans,
        tolerance: 0.03,
        steps: [
          `⚠ BẪY ĐỀ THI: Dùng giá bán SP = ${SP.toLocaleString("vi-VN")}$ (KHÔNG dùng mệnh giá ${F.toLocaleString("vi-VN")}$) và số ngày thực nắm n = ${holdDays} ngày (KHÔNG dùng ${origTerm} ngày)!`,
          `Y = (${SP} − ${PP}) / ${PP} × (365 / ${holdDays}) = (${gain} / ${PP}) × (365 / ${holdDays}) = ${ans}% / năm.`
        ]
      };
    }
  },
  {
    id: "f_repo",
    chapter: 2,
    clipId: "ch2_03",
    title: "Lợi suất Hợp đồng Mua lại (Repo)",
    formula: "i_Repo = (Giá bán lại − Giá mua) / Giá mua × (360 / n)",
    unit: "%/năm",
    generate() {
      const sell = 1000000;
      const diff = pick([1500, 2000, 2500, 3000, 4000]);
      const buy = sell - diff;
      const n = pick([10, 14, 15, 20, 30]);
      const ans = +(((sell - buy) / buy) * (360 / n) * 100).toFixed(2);
      return {
        prompt: `Trong một hợp đồng Repo, nhà đầu tư mua chứng khoán với giá ${buy.toLocaleString("vi-VN")}$ và cam kết bán lại sau ${n} ngày với giá ${sell.toLocaleString("vi-VN")}$. Tính lợi suất Repo hàng năm theo cơ sở 360 ngày (%, làm tròn 2 chữ số).`,
        answer: ans,
        tolerance: 0.03,
        steps: [
          `Tiền lời Repo = ${sell.toLocaleString("vi-VN")} − ${buy.toLocaleString("vi-VN")} = ${diff.toLocaleString("vi-VN")}$.`,
          `i_Repo = (${diff} / ${buy}) × (360 / ${n}) = ${ans}% / năm.`
        ]
      };
    }
  },
  {
    id: "f_bond_price",
    chapter: 2,
    clipId: "ch2_04",
    title: "Định giá Trái phiếu còn 1 năm đáo hạn (Giá ⇅ Lợi suất)",
    formula: "P = (Mệnh giá + Tiền lãi Coupon) / (1 + r thị trường)",
    unit: "triệu đồng",
    generate() {
      const F = 100;
      const cRate = pick([6, 7, 8, 9, 10]);
      let rMkt = pick([4, 5, 6, 10, 11, 12, 14]);
      if (rMkt === cRate) rMkt = cRate + 3;
      const cf = F + cRate;
      const ans = +(cf / (1 + rMkt / 100)).toFixed(2);
      const dir = rMkt > cRate ? "TĂNG vượt lãi coupon ➔ Giá TP BUỘC PHẢI GIẢM thấp hơn 100tr" : "GIẢM thấp hơn lãi coupon ➔ Giá TP TĂNG VỌT cao hơn 100tr";
      return {
        prompt: `Bạn giữ 1 tờ Trái phiếu mệnh giá 100 triệu đồng, lãi suất coupon khóa cứng ${cRate}%/năm, còn ĐÚNG 1 năm nữa đáo hạn. Hiện tại lãi suất thị trường thay đổi thành ${rMkt}%/năm. Giá hợp lý của tờ trái phiếu lúc này là bao nhiêu triệu đồng (làm tròn 2 chữ số)?`,
        answer: ans,
        tolerance: 0.08,
        steps: [
          `Dòng tiền chắc chắn nhận được sau 1 năm = 100 triệu gốc + ${cRate} triệu lãi coupon = ${cf} triệu đồng.`,
          `Chiết khấu về hiện tại theo lãi suất thị trường mới ${rMkt}%: P = ${cf} / (1 + ${(rMkt / 100).toFixed(2)}) = ${ans} triệu đồng.`,
          `Kết luận: Vì lãi suất thị trường ${dir}!`
        ]
      };
    }
  },
  {
    id: "f_simple_mult",
    chapter: 4,
    clipId: "ch4_04",
    title: "Tạo tiền Giản đơn (c = 0, e = 0)",
    formula: "ΔD = (1 / rr) × ΔR",
    unit: "tỷ đồng",
    generate() {
      const rrPct = pick([5, 10, 12.5, 20, 25]);
      const dR = pick([20, 50, 80, 100, 150, 200]);
      const mult = +(100 / rrPct).toFixed(2);
      const ans = +(mult * dR).toFixed(2);
      return {
        prompt: `Trong mô hình tạo tiền giản đơn (công chúng không giữ tiền mặt c = 0, NHTM không giữ dự trữ dư thừa e = 0), tỷ lệ dự trữ bắt buộc rr = ${rrPct}%. Khi dự trữ hệ thống tăng thêm ΔR = ${dR} tỷ đồng, tổng tiền gửi tạo thêm tối đa ΔD bằng bao nhiêu tỷ đồng?`,
        answer: ans,
        tolerance: 0.1,
        steps: [
          `Số nhân tiền gửi giản đơn = 1 / rr = 1 / ${(rrPct / 100).toFixed(3).replace(/0+$/, "")} = ${mult}.`,
          `Tổng tiền gửi tạo thêm ΔD = ${mult} × ${dR} = ${ans} tỷ đồng.`
        ]
      };
    }
  },
  {
    id: "f_real_m1",
    chapter: 4,
    clipId: "ch4_04",
    title: "Số nhân tiền thực tế m1",
    formula: "m1 = (1 + c) / (rr + e + c)",
    unit: "lần",
    generate() {
      const rr = pick([0.05, 0.1, 0.15, 0.2]);
      const e = pick([0, 0.05, 0.1]);
      const c = pick([0.2, 0.3, 0.4, 0.5]);
      const ans = +((1 + c) / (rr + e + c)).toFixed(2);
      return {
        prompt: `Cho tỷ lệ dự trữ bắt buộc rr = ${Math.round(rr * 100)}%, tỷ lệ dự trữ dư thừa e = ${Math.round(e * 100)}% và tỷ lệ tiền mặt so với tiền gửi thanh toán c = ${c}. Hãy tính số nhân tiền thực tế m1 (làm tròn 2 chữ số thập phân).`,
        answer: ans,
        tolerance: 0.03,
        steps: [
          `Áp dụng công thức: m1 = (1 + c) / (rr + e + c).`,
          `Thay số: m1 = (1 + ${c}) / (${rr} + ${e} + ${c}) = ${(1 + c).toFixed(2)} / ${(rr + e + c).toFixed(2)} = ${ans}.`,
          `Ý nghĩa: Khi tiền cơ sở MB tăng thêm 1 đồng, cung tiền M1 tăng ${ans} đồng!`
        ]
      };
    }
  },
  {
    id: "f_fisher",
    chapter: 4,
    clipId: "ch4_05",
    title: "Phương trình Trao đổi Fisher (M × V = P × Y)",
    formula: "V = (P × Y) / M",
    unit: "vòng/năm",
    generate() {
      const M = pick([400, 500, 800, 1000, 2000]);
      const V = pick([2.5, 3, 4, 5, 6]);
      const PY = M * V;
      return {
        prompt: `Theo phương trình trao đổi Fisher (M × V = P × Y), biết tổng GDP danh nghĩa P × Y = ${PY.toLocaleString("vi-VN")} tỷ đồng và cung tiền M = ${M.toLocaleString("vi-VN")} tỷ đồng. Tốc độ lưu thông tiền tệ V bằng bao nhiêu vòng/năm?`,
        answer: V,
        tolerance: 0.02,
        steps: [
          `Từ M × V = P × Y ➔ V = (P × Y) / M.`,
          `Thay số: V = ${PY.toLocaleString("vi-VN")} / ${M.toLocaleString("vi-VN")} = ${V} vòng/năm.`
        ]
      };
    }
  }
];

/* ============================================================================
 * THẺ GHI NHỚ (FLASHCARDS) 6 CHƯƠNG — MỖI THẺ GẮN SẴN CLIP VIDEO ĐỐI CHIẾU!
 * ============================================================================ */
window.TTNH_FLASHCARDS = [
  { ch: 1, clipId: "ch1_00", front: "Phân biệt Tiền (Money), Thu nhập (Income) và Của cải (Wealth)?", back: "• Thu nhập: dòng chảy theo thời gian (VD: lương/tháng).\n• Của cải: tổng lượng tồn tại 1 thời điểm (nhà, xe, CP trừ nợ).\n• Tiền: phần của cải dùng NGAY để thanh toán!" },
  { ch: 1, clipId: "ch1_01", front: "Không có tiền tệ, nền kinh tế có N hàng hóa cần bao nhiêu cặp giá?", back: "Cần N × (N − 1) / 2 cặp giá!\nVD: 100 hàng → 4.950 cặp; 1.000 hàng → 499.500 cặp. Có tiền chỉ cần đúng N mức giá." },
  { ch: 1, clipId: "ch1_03", front: "Tại Việt Nam, cơ quan nào có quyền phát hành tiền?", back: "Ngân hàng Nhà nước Việt Nam là cơ quan DUY NHẤT có quyền phát hành tiền. Đơn vị: Đồng (VND). Pháp luật nghiêm cấm từ chối tiền hợp pháp." },
  { ch: 1, clipId: "ch1_04", front: "Tờ séc có phải là tiền không? E-Money có phải là Bitcoin không?", back: "• Tờ séc KHÔNG phải tiền — số dư trong tài khoản thanh toán mới là tiền!\n• E-Money gắn với tiền pháp định (VND, USD) — KHÔNG phải tiền mã hóa như Bitcoin." },
  { ch: 1, clipId: "ch1_05", front: "3 đặc điểm lõi và 2 loại hình của CBDC?", back: "• 3 đặc điểm lõi: (1) Khoản nợ trực tiếp của NHTW · (2) Kiểm soát tập trung · (3) Có khả năng truy xuất.\n• 2 loại: CBDC Bán lẻ (Retail) và CBDC Bán buôn (Wholesale)." },
  { ch: 1, clipId: "ch1_06", front: "Rút 2tr ATM hoặc chuyển 5tr sang tiết kiệm ảnh hưởng thế nào đến M1, M2?", back: "• Rút 2tr ATM: C (+2tr), D (−2tr) ➔ M1 = C + D KHÔNG ĐỔI!\n• Chuyển 5tr sang tiết kiệm 6 tháng: D (−5tr) ➔ M1 GIẢM 5tr, nhưng T (+5tr) nên M2 KHÔNG ĐỔI!" },

  { ch: 2, clipId: "ch2_01", front: "3 đặc trưng cốt lõi của Thị trường Tiền tệ?", back: "1. Kỳ hạn ngắn (< 1 năm)\n2. Tính thanh khoản rất cao\n3. Rủi ro vỡ nợ thấp" },
  { ch: 2, clipId: "ch2_02", front: "Bẫy thi khi tính lợi suất Tín phiếu Kho bạc bán trước đáo hạn?", back: "Y = (SP − PP) / PP × (365 / n).\nPHẢI dùng Giá bán SP (không dùng Mệnh giá F) và số ngày THỰC NẮM n (không dùng tổng kỳ hạn gốc)!" },
  { ch: 2, clipId: "ch2_03", front: "Điểm đặc biệt của Repo, CCTG, Thương phiếu và CPNH?", back: "• Repo: vay thế chấp CK, KHÔNG có thị trường thứ cấp.\n• CCTG: công cụ VÔ DANH dễ chuyển nhượng.\n• Thương phiếu: KHÔNG bảo đảm, ≤ 270 ngày.\n• CPNH: phổ biến nhất trong Xuất Nhập Khẩu." },
  { ch: 2, clipId: "ch2_04", front: "Phân biệt Trái phiếu Đô thị Nghĩa vụ chung vs Doanh thu?", back: "• Nghĩa vụ chung: xây trường học, công viên (không thu vé) ➔ trả bằng NGÂN SÁCH THUẾ chung.\n• Doanh thu: xây cầu thu phí, metro ➔ trả bằng TIỀN THU PHÍ của chính dự án đó!" },
  { ch: 2, clipId: "ch2_04", front: "Tại sao Lãi suất thị trường TĂNG thì Giá Trái phiếu cũ GIẢM?", back: "Vì tiền lãi Coupon (VD: 8tr/năm) bị KHÓA CỨNG không đổi! Khi lãi thị trường lên 12%, muốn bán TP cũ 100tr (còn 1 năm đáo hạn nhận 108tr) phải hạ giá xuống 96,4tr (11,6 ÷ 96,4 = 12%)." },
  { ch: 2, clipId: "ch2_07", front: "3 tiêu chí phân biệt Cổ phiếu Phổ thông và Cổ phiếu Ưu đãi?", back: "1. Cổ tức: Phổ thông biến động · Ưu đãi CỐ ĐỊNH.\n2. Biểu quyết: Phổ thông CÓ · Ưu đãi thường KHÔNG.\n3. Thứ tự bồi thường khi phá sản: Chủ nợ → Cổ đông Ưu đãi → Cổ đông Phổ thông." },
  { ch: 2, clipId: "ch2_08", front: "Điểm khác biệt cốt lõi nhất của Hợp đồng Quyền chọn (Option) so với Forward?", back: "Người mua Option CÓ QUYỀN nhưng KHÔNG CÓ NGHĨA VỤ thực hiện giao dịch (bất lợi thì bỏ quyền, chỉ mất phí quyền chọn). Forward thì BẮT BUỘC thực hiện!" },
  { ch: 2, clipId: "ch2_08", front: "Đồng nội tệ tăng giá ảnh hưởng thế nào đến Xuất khẩu & Nhập khẩu?", back: "Nội tệ TĂNG giá ➔ hàng trong nước ĐẮT hơn trong mắt khách nước ngoài ➔ BẤT LỢI cho Xuất khẩu, nhưng hàng Nhập khẩu RẺ hơn!" },

  { ch: 3, clipId: "ch3_01", front: "5 chức năng của Ngân hàng Thương mại (3 Vi mô + 2 Vĩ mô)?", back: "• 3 Vi mô: Trung gian tín dụng (quan trọng nhất), Trung gian thanh toán, Trung gian đầu tư.\n• 2 Vĩ mô: TẠO TIỀN (bút tệ) và TRUYỀN DẪN CHÍNH SÁCH TIỀN TỆ." },
  { ch: 3, clipId: "ch3_07", front: "Nguồn trả nợ của Tài trợ Dự án (Project Finance) đến từ đâu?", back: "Phụ thuộc hoàn toàn vào DÒNG TIỀN NỘI BỘ do chính dự án đó tạo ra (điện gió, cao tốc...), KHÔNG dựa vào tài sản tổng thể của công ty mẹ!" },
  { ch: 3, clipId: "ch3_07", front: "Bảo lãnh Ngân hàng bảo vệ quyền lợi của ai & có 3 đặc điểm gì?", back: "• Bảo vệ quyền lợi BÊN NHẬN BẢO LÃNH.\n• 3 đặc điểm: Đa phương (3 bên) · Độc lập với hợp đồng gốc · Là nghiệp vụ NGOẠI BẢNG." },
  { ch: 3, clipId: "ch3_07", front: "Phân biệt E-Banking, Digital Banking và Digital Bank?", back: "• E-Banking: chỉ là kênh hỗ trợ giao dịch cơ bản.\n• Digital Banking: số hóa toàn bộ quy trình từ lõi đến vận hành.\n• Digital Bank: ngân hàng số thuần, KHÔNG CÓ CHI NHÁNH VẬT LÝ!" },
  { ch: 3, clipId: "ch3_07", front: "Kể tên 4 Rủi ro Tài chính và 4 Rủi ro Phi tài chính của ngân hàng?", back: "• 4 Tài chính: Thị trường, Tín dụng, Hoạt động, Thanh khoản.\n• 4 Phi tài chính: Tuân thủ, Chiến lược, Danh tiếng, Mô hình." },

  { ch: 4, clipId: "ch4_00", front: "Các mốc lịch sử vàng của NHTW thế giới & NHNN Việt Nam?", back: "• Sveriges Riksbank (Thụy Điển, 1668): NHTW đầu tiên.\n• Fed (Mỹ, 1913).\n• NHNN Việt Nam: thành lập 6/5/1951 · đổi tên 1961 · tách hệ thống NH 2 cấp năm 1990." },
  { ch: 4, clipId: "ch4_02", front: "Khi công chúng rút tiền gửi ngân hàng ra tiền mặt, Tiền cơ sở MB thay đổi thế nào?", back: "MB = C + R KHÔNG ĐỔI! Vì tiền mặt lưu hành C tăng đúng bằng lượng dự trữ R giảm đi." },
  { ch: 4, clipId: "ch4_04", front: "Trong m1 = (1+c)/(rr+e+c), biến nào do NHTW kiểm soát & tăng rr/e/c làm m1 đổi sao?", back: "• Chỉ duy nhất rr do NHTW quy định (c do công chúng; e do NHTM).\n• Hễ rr, e hoặc c TĂNG ➔ số nhân m1 GIẢM!" },
  { ch: 4, clipId: "ch4_05", front: "So sánh vai trò lãi suất i đối với cầu tiền trong Fisher, Keynes và Friedman?", back: "• Fisher: lãi suất KHÔNG ảnh hưởng cầu tiền.\n• Keynes: cầu tiền NGHỊCH BIẾN mạnh với lãi suất i (động cơ đầu cơ).\n• Friedman: lãi suất ÍT ảnh hưởng đến cầu tiền." },
  { ch: 4, clipId: "ch4_07", front: "3 Mục tiêu cuối cùng & 3 Kênh truyền dẫn Chính sách Tiền tệ?", back: "• 3 Mục tiêu: Ổn định tiền tệ (lạm phát thấp), Tăng trưởng bền vững, Việc làm cao (KHÔNG phải tối đa hóa lợi nhuận NHTM!).\n• 3 Kênh truyền dẫn: Kênh Lãi suất, Kênh Tobin's q & của cải, Kênh Tín dụng ngân hàng." },

  { ch: 5, clipId: "ch5_00", front: "Thứ tự 3 Làn sóng công nghệ trong lịch sử Fintech?", back: "1. Thanh toán điện tử (Internet + Smartphone)\n2. Blockchain & Tiền mã hóa\n3. Trí tuệ nhân tạo (AI)" },
  { ch: 5, clipId: "ch5_01", front: "Đặc điểm P2P Lending theo Nghị định 94/2025 & Regtech dùng để làm gì?", back: "• P2P Lending: kết nối trực tiếp bên vay & cho vay trên nền tảng số, KHÔNG được nhận tiền gửi.\n• Regtech: dùng AI/ML tự động hóa tuân thủ KYC, phòng chống rửa tiền (AML) & báo cáo giám sát." },
  { ch: 5, clipId: "ch5_03", front: "5 thành phần hệ sinh thái Fintech (Lee & Shin, 2018) & 5 nhóm rủi ro (World Bank, 2022)?", back: "• 5 bên: Startup Fintech (trung tâm), TCTD truyền thống, Nhà PT công nghệ, Cơ quan QL (Sandbox), Khách hàng (18–34t).\n• 5 rủi ro: An ninh mạng, Gian lận OTP, Ổn định hệ thống, Quyền riêng tư DL, Cạnh tranh không lành mạnh." },

  { ch: 6, clipId: "ch5_00", front: "Kể tên đủ 7 chữ V của Dữ liệu lớn (Big Data)?", back: "1. Volume (Khối lượng) · 2. Variety (Đa dạng) · 3. Velocity (Tốc độ) · 4. Veracity (Độ tin cậy) · 5. Value (Giá trị) · 6. Variability (Tính biến đổi) · 7. Visualization (Trực quan hóa)." },
  { ch: 6, clipId: "ch5_00", front: "Phân biệt dữ liệu Có cấu trúc, Không cấu trúc và Bán cấu trúc?", back: "• Có cấu trúc: bảng hàng-cột cố định (SQL, Excel, CRM/ERP).\n• Không cấu trúc: văn bản, email, ảnh, video, cảm biến.\n• Bán cấu trúc: linh hoạt có thẻ/metadata (XML, JSON, HTML)." },
  { ch: 6, clipId: "ch5_01", front: "6 đặc điểm chính của công nghệ Chuỗi khối (Blockchain)?", back: "1. Phi tập trung · 2. Bất biến · 3. Bảo mật (hàm băm hash) · 4. Công khai & riêng tư · 5. Minh bạch · 6. Hiệu quả (giao dịch gần như tức thì)." },
  { ch: 6, clipId: "ch5_03", front: "5 đặc điểm của API và ứng dụng Ngân hàng mở (Open Banking)?", back: "• 5 đặc điểm: Ẩn danh (cần hợp đồng), Mở rộng (Scalability), Tương tác (Interoperability), Nhất quán (Consistency), Trừu tượng (Abstraction).\n• Open Banking: ngân hàng mở dữ liệu qua API cho Fintech/bên thứ ba được ủy quyền mà không cần lộ mật khẩu khách hàng!" }
];
