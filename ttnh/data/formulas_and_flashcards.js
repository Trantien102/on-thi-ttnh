/* ============================================================================
 * ÔN THI TIỀN TỆ, NGÂN HÀNG & FINTECH — 6 CHƯƠNG, 11 CÔNG THỨC & 30 THẺ GHI NHỚ
 * 100% bám sát 6 chương giáo trình TTNH
 * ============================================================================ */

window.TTNH_CHAPTERS = [
  {
    "id": 1,
    "code": "CHƯƠNG 1",
    "title": "Tổng quan về Tiền tệ & Hệ thống thanh toán",
    "short": "Tiền tệ & Cung tiền M0–M4",
    "icon": "💵",
    "color": "#0f766e",
    "bg": "#e6f6f2",
    "hasFormula": true,
    "summaryPoints": [
      {
        "k": "Khái niệm tiền tệ & Tài sản thuần",
        "v": "Karl Marx (1962): hàng hóa đặc biệt giữ vai trò vật ngang giá chung · Mishkin (2019): tài sản được chấp nhận rộng rãi để thanh toán hoặc trả nợ. Kinh tế học: tài sản dùng ngay để thanh toán. Giá trị Tài sản thuần = Tổng Tài sản − Nợ phải trả.",
        "clipId": "ch1_00"
      },
      {
        "k": "3 Chức năng của tiền tệ",
        "v": "(1) Phương tiện trao đổi (Means of Payment) · (2) Đơn vị đo lường giá trị (Unit of Account) · (3) Lưu giữ giá trị (Store of Value).",
        "clipId": "ch1_01"
      },
      {
        "k": "Hóa tệ (Phi kim loại & Kim loại)",
        "v": "Tiền có giá trị nội tại. 6 tiêu chí: giá trị nội tại, dễ chuẩn hóa, chấp nhận xã hội, dễ chia nhỏ, dễ vận chuyển, ổn định giá trị. Phi kim loại (súc vật, trà, vỏ sò, thuốc lá, da thú, muối) dễ hư hỏng; kim loại (đồng, kẽm, chì; sau là bạc và vàng) bền hơn nhưng khan hiếm và khó vận chuyển lượng lớn.",
        "clipId": "ch1_02"
      },
      {
        "k": "Tiền pháp định (Fiat Money)",
        "v": "Tiền giấy và tiền xu, giá trị nội tại nhỏ hơn giá trị danh nghĩa, do Chính phủ quy định hợp pháp, giá trị đến từ niềm tin vào Chính phủ. Ưu điểm: nhẹ, chi phí phát hành thấp, linh hoạt thay đổi lượng tiền. Hạn chế: rủi ro lạm phát, phụ thuộc lòng tin, chịu tác động kinh tế toàn cầu.",
        "clipId": "ch1_03"
      },
      {
        "k": "Séc · Thanh toán điện tử · E-Money",
        "v": "Séc là văn kiện mệnh lệnh vô điều kiện yêu cầu ngân hàng chuyển tiền từ TK thanh toán (quy trình 3 bước). Thanh toán điện tử & Tiền điện tử (thẻ ghi nợ, ví điện tử, mobile banking) nhanh, tiết kiệm chi phí nhưng có rủi ro an ninh mạng và phụ thuộc công nghệ.",
        "clipId": "ch1_04"
      },
      {
        "k": "CBDC (Bindseil, 2020)",
        "v": "Tiền kỹ thuật số của NHTW, gồm CBDC bán lẻ (cá nhân/DN giao dịch hàng ngày) và CBDC bán buôn (cho tổ chức tài chính, tương tự dự trữ tại NHTW). 3 đặc điểm chính: là khoản nợ của NHTW, kiểm soát tập trung, có khả năng truy xuất. Rủi ro: quyền riêng tư, suy yếu NHTM, an ninh mạng.",
        "clipId": "ch1_05"
      },
      {
        "k": "5 Khối cung tiền M0–M4",
        "v": "M0 (MB) = C + R · M1 = C + D (thanh khoản cao nhất) · M2 = C + D + T + MMF · M3 = M2 + K (thêm tiền gửi tại tổ chức phi ngân hàng K) · M4 = M3 + S (thêm các giấy tờ có giá được chấp nhận thanh toán S).",
        "clipId": "ch1_06"
      }
    ]
  },
  {
    "id": 2,
    "code": "CHƯƠNG 2",
    "title": "Thị trường Tài chính & Công cụ Tài chính",
    "short": "Tiền tệ · Vốn · Ngoại hối",
    "icon": "📈",
    "color": "#1d4ed8",
    "bg": "#e8f0fe",
    "hasFormula": true,
    "summaryPoints": [
      {
        "k": "Thị trường Tiền tệ (< 1 năm)",
        "v": "Giao dịch công cụ tài chính ngắn hạn (< 1 năm), thanh khoản cao, rủi ro vỡ nợ thấp. 2 mục đích: lưu trữ vốn tạm thời nhàn rỗi & cung ứng nguồn vốn. 6 chủ thể: Kho bạc Nhà nước, NHTW, NHTM, Doanh nghiệp, Tổ chức TC khác (bảo hiểm, quỹ hưu trí...), Cá nhân.",
        "clipId": "ch2_01"
      },
      {
        "k": "Tín phiếu Kho bạc (TPKB)",
        "v": "Do Kho bạc NN phát hành. Giữ đến đáo hạn: i = [(F−P)/P] × (360/n) (hoặc 365/n dưới góc độ đầu tư). Bán trước đáo hạn: Y_T = [(SP−PP)/PP] × (365/n thực nắm).",
        "clipId": "ch2_02"
      },
      {
        "k": "Repo · CCTG · Thương phiếu · CPNH",
        "v": "Repo: bán CK và cam kết mua lại (vay ngắn hạn thế chấp CK), KHÔNG có thị trường thứ cấp, i_repo = [(Giá mua lại−Giá bán)/Giá bán]×(360/n) · CCTG: vô danh, NHTM phát hành (2 tuần–1 năm) · Thương phiếu: không bảo đảm, ≤ 270 ngày, i_CP = [(F−P)/P]×(360/n) · CPNH: ngân hàng đóng dấu chấp nhận hối phiếu XNK, lợi tức tính như Thương phiếu.",
        "clipId": "ch2_03"
      },
      {
        "k": "Thị trường Vốn & Trái phiếu",
        "v": "Giao dịch công cụ nợ dài hạn (≥ 1 năm) và công cụ vốn (không có ngày đáo hạn). Trái phiếu trả lãi coupon định kỳ và gốc khi đáo hạn; gồm TP Kho bạc, TP Đô thị (Nghĩa vụ chung & Doanh thu), TP Doanh nghiệp. Lợi suất trái phiếu có quan hệ NGƯỢC CHIỀU với giá trái phiếu hiện tại.",
        "clipId": "ch2_04"
      },
      {
        "k": "Cổ phiếu · Vay thế chấp · Thuê TC",
        "v": "Cổ phiếu phổ thông: có quyền bỏ phiếu, cổ tức biến động. Cổ phiếu ưu đãi: cổ tức cố định, thường không bỏ phiếu, quyền bồi thường trước cổ đông phổ thông. Hợp đồng vay thế chấp (tài sản bảo đảm) & cho thuê tài chính (2 bên hoặc 3 bên).",
        "clipId": "ch2_07"
      },
      {
        "k": "Ngoại hối (FX) & Tỷ giá hối đoái",
        "v": "Mua bán chủ yếu là tiền gửi ngân hàng bằng các đồng tiền khác nhau. 5 công cụ: giao ngay (2 ngày làm việc), kỳ hạn, tương lai, hoán đổi, quyền chọn (mua/bán — có quyền, không có nghĩa vụ). Nội tệ tăng giá ➔ hàng nội đắt hơn nước ngoài; giảm giá ➔ rẻ hơn. Nhân tố dài hạn (3) & ngắn hạn (7).",
        "clipId": "ch2_08"
      }
    ]
  },
  {
    "id": 3,
    "code": "CHƯƠNG 3",
    "title": "Ngân hàng Thương mại",
    "short": "Loại hình · Chức năng · Hoạt động · Rủi ro",
    "icon": "🏦",
    "color": "#0369a1",
    "bg": "#e0f2fe",
    "hasFormula": false,
    "summaryPoints": [
      {
        "k": "Khái niệm & 4 Loại hình Ngân hàng",
        "v": "Doanh nghiệp kinh doanh tiền tệ (nhận tiền gửi, cấp tín dụng, thanh toán qua tài khoản). 4 loại: (1) NHTM (cổ phần & TNHH) · (2) NH Đầu tư (huy động vốn IPO/TP, M&A, tư vấn) · (3) NH Chuyên doanh (phục vụ SME & cá nhân giàu) · (4) NH Toàn cầu/Đa năng.",
        "clipId": "ch3_00"
      },
      {
        "k": "5 Chức năng & 4 Vai trò của NHTM",
        "v": "Vi mô: Trung gian tín dụng (chức năng chính), Trung gian thanh toán, Trung gian đầu tư tài chính. Vĩ mô: Tạo tiền & Truyền dẫn chính sách tiền tệ. 4 Vai trò: Huy động và phân bổ vốn, Thúc đẩy hòa nhập tài chính, Hỗ trợ doanh nghiệp, Thúc đẩy ổn định & tăng trưởng kinh tế.",
        "clipId": "ch3_01"
      },
      {
        "k": "Hoạt động Truyền thống",
        "v": "Huy động vốn (TG KKH, CKH, tiết kiệm; phát hành CCTG, kỳ phiếu, tín phiếu, trái phiếu), Thanh toán (mở TK, séc, lệnh chi, UNC, nhờ thu, UNT, L/C, thẻ, thu/chi hộ) và Cấp tín dụng (Cho vay, Tài trợ dự án [hoàn trả từ dòng tiền nội bộ dự án], Tài trợ BĐS thương mại, xuất khẩu, thương mại, Bao thanh toán [4 loại, 3 hình thức], Bảo lãnh NH [văn bản 3 bên], Chiết khấu hối phiếu).",
        "clipId": "ch3_03"
      },
      {
        "k": "Hoạt động Hiện đại (Digital Banking)",
        "v": "E-Banking (online banking & mobile banking hỗ trợ giao dịch trên web/app) vs Digital Banking (số hóa toàn bộ hoạt động từ lõi đến vận hành) vs Digital Bank (ngân hàng số hoạt động qua kênh ảo, không có chi nhánh vật lý).",
        "clipId": "ch3_06"
      },
      {
        "k": "8 Loại Rủi ro Ngân hàng",
        "v": "4 Rủi ro Tài chính: Thị trường, Tín dụng, Hoạt động (lỗi hệ thống, gian lận, sai sót con người), Thanh khoản. 4 Rủi ro Phi tài chính: Tuân thủ, Chiến lược, Danh tiếng, Mô hình.",
        "clipId": "ch3_07"
      }
    ]
  },
  {
    "id": 4,
    "code": "CHƯƠNG 4",
    "title": "Ngân hàng Trung ương và Chính sách Tiền tệ",
    "short": "MB · Số nhân m1, m2 · Lý thuyết tiền tệ · CSTT",
    "icon": "🏛️",
    "color": "#7c3aed",
    "bg": "#f3e8ff",
    "hasFormula": true,
    "summaryPoints": [
      {
        "k": "NHTW: 5 Chức năng & 3 Cấu trúc",
        "v": "Chức năng: Xác định CSTT, Điều tiết tiền lưu thông, Giám sát liên NH, Cho NHTM vay thanh khoản (người cho vay cuối cùng), Cố vấn. 3 cấu trúc: Độc lập với Chính phủ (Mỹ, Đức, Nhật, Anh), Trực thuộc Chính phủ (Việt Nam, Hàn Quốc, Đài Loan, Indonesia), Trực thuộc Bộ Tài chính. 4 mức độc lập: Goal, Target, Instrument, Limited.",
        "clipId": "ch4_00"
      },
      {
        "k": "Bảng CĐKT NHTW & Biến động MB",
        "v": "Tài sản: Chứng khoán + Cho vay TCTD. Nợ phải trả: Tiền lưu hành (C) + Dự trữ (R) = MB. OMO mua chứng khoán hoặc cho vay NHTM làm tăng R và MB tỷ lệ 1:1; bán chứng khoán hoặc NHTM trả nợ làm giảm MB. Công chúng rút tiền mặt ➔ C tăng, R giảm ➔ MB không đổi!",
        "clipId": "ch4_02"
      },
      {
        "k": "Mô hình Tạo tiền & Số nhân m1, m2",
        "v": "Giản đơn (R = RR, cho vay chuyển khoản 100%): m = 1/rr, D = (1/rr)×R. Thực tế: m1 = (1+c)/(rr+e+c), M1 = m1×MB; m2 = (1+c+t+f)/(rr+e+c), M2 = m2×MB. Phụ thuộc: hành vi công chúng (c, t), quản trị NHTM (e), quy định NHTW (rr).",
        "clipId": "ch4_04"
      },
      {
        "k": "3 Lý thuyết Cầu tiền tệ",
        "v": "Irving Fisher: Md×V = P×Y (V hằng số, lãi suất không ảnh hưởng) · Keynes (Ưa thích thanh khoản): 3 động cơ (giao dịch, dự phòng, đầu cơ), cầu tiền nghịch biến lãi suất, V không hằng số · Milton Friedman: hàm của thu nhập thường xuyên Yp và lợi tức dự tính của trái phiếu, cổ phiếu, hàng hóa so với tiền; lãi suất ít ảnh hưởng.",
        "clipId": "ch4_05"
      },
      {
        "k": "CSTT: Công cụ, Mục tiêu & Truyền dẫn",
        "v": "3 công cụ: Hoạt động thị trường mở (OMO), Cho vay (chiết khấu) NHTM, Dự trữ bắt buộc (rr). CSTT mở rộng (chống suy thoái) vs thắt chặt (chống lạm phát). 3 mục tiêu: Ổn định tiền tệ, Tăng trưởng kinh tế, Công ăn việc làm cao. Truyền dẫn qua lãi suất, Tobin's q, giá cổ phiếu và tín dụng NH.",
        "clipId": "ch4_07"
      }
    ]
  },
  {
    "id": 5,
    "code": "CHƯƠNG 5",
    "title": "Công nghệ Tài chính (Fintech)",
    "short": "3 Làn sóng · 6 Mô hình · Hệ sinh thái · Rủi ro",
    "icon": "📱",
    "color": "#b45309",
    "bg": "#fef3c7",
    "hasFormula": false,
    "summaryPoints": [
      {
        "k": "Khái niệm & 3 Làn sóng Fintech",
        "v": "Định nghĩa BIS (2018), IMF (2018), FSB (2019), Forbes VN. 3 làn sóng công nghệ: (1) Thanh toán điện tử (Internet + Smartphone) · (2) Chuỗi khối (blockchain) và tiền điện tử · (3) Trí tuệ nhân tạo (6 ứng dụng: chấm điểm tín dụng, phát hiện gian lận, robo-advisors, eKYC, tự động hóa quy trình, phân tích dữ liệu & cá nhân hóa).",
        "clipId": "ch5_00"
      },
      {
        "k": "6 Mô hình Kinh doanh Fintech",
        "v": "(1) P2P Lending (Khoản 3 Điều 3 NĐ 94/2025/NĐ-CP) · (2) Tài chính cá nhân (AI, Big Data, Robo-advisor) · (3) Thanh toán (MoMo, ZaloPay, VNPay, thanh toán không tiếp xúc) · (4) Đầu tư (huy động vốn cộng đồng Crowdfunding) · (5) Insurtech (bảo hiểm trực tuyến dùng AI & Blockchain) · (6) Regtech (tự động hóa KYC, AML, báo cáo tuân thủ).",
        "clipId": "ch5_01"
      },
      {
        "k": "Hệ sinh thái Fintech (Lee & Shin, 2018)",
        "v": "5 thành phần: (1) Các công ty khởi nghiệp Fintech (vị trí TRUNG TÂM) · (2) Các tổ chức tài chính truyền thống · (3) Nhà phát triển công nghệ · (4) Cơ quan quản lý nhà nước · (5) Khách hàng (nguồn doanh thu chủ yếu).",
        "clipId": "ch5_03"
      },
      {
        "k": "5 Rủi ro trong Công nghệ Tài chính",
        "v": "(1) Rủi ro an ninh mạng · (2) Rủi ro gian lận và lừa đảo · (3) Rủi ro tính ổn định của hệ thống tài chính · (4) Rủi ro quyền riêng tư và bảo vệ dữ liệu · (5) Rủi ro cạnh tranh không lành mạnh.",
        "clipId": "ch5_04"
      }
    ]
  },
  {
    "id": 6,
    "code": "CHƯƠNG 6",
    "title": "Công nghệ Thúc đẩy Fintech",
    "short": "Big Data 7V · AI/ML · Blockchain · API",
    "icon": "🤖",
    "color": "#be123c",
    "bg": "#ffe4e6",
    "hasFormula": false,
    "summaryPoints": [
      {
        "k": "6.1 Dữ liệu lớn (Big Data & 7V)",
        "v": "Giới thiệu giữa thập niên 1990, phổ biến từ 2004 (Google MapReduce). 7V: Volume (TB/PB/ZB), Variety (Có cấu trúc, Không cấu trúc, Bán cấu trúc XML/JSON/HTML), Velocity (thời gian thực), Veracity (làm sạch dữ liệu & thiên lệch mẫu), Value, Variability, Visualization. 5 ứng dụng TCNH.",
        "clipId": "ch6_00"
      },
      {
        "k": "6.2 Trí tuệ nhân tạo & Học máy (AI/ML)",
        "v": "AI (NASA 2025, McKinsey 2025) & Machine Learning (Mitchell, 1997 — học từ dữ liệu không cần lập trình rõ ràng từng nhiệm vụ). 7 ứng dụng TCNH: Phát hiện gian lận, Chấm điểm KH, Giám sát & báo cáo tuân thủ, Phân khúc KH, Giao dịch thuật toán, Quản lý rủi ro (tín dụng/thị trường/thanh khoản), Cá nhân hóa & Chatbots.",
        "clipId": "ch6_02"
      },
      {
        "k": "6.3 Chuỗi khối (Blockchain)",
        "v": "Sổ cái phân tán bất biến liên kết bằng hàm băm (Yaga et al., 2019). 6 đặc điểm: Phi tập trung, Bất biến, Bảo mật (hàm băm), Công khai & riêng tư, Minh bạch, Hiệu quả. 7 ứng dụng TCNH: Thanh toán quốc tế (Ripple), P2P lending, Quản lý danh tính & KYC, Smart contracts, Token hóa tài sản, Báo cáo & Kiểm toán, Chuỗi cung ứng tài chính.",
        "clipId": "ch6_03"
      },
      {
        "k": "6.4 Giao diện Lập trình (API)",
        "v": "Giao diện cho phép phần mềm tương tác và trao đổi dữ liệu theo quy tắc chuẩn. 5 đặc điểm: Ẩn danh (cần hợp đồng), Mở rộng (Scalability), Tương tác (Interoperability), Nhất quán (Consistency), Trừu tượng (Abstraction). 4 ứng dụng TCNH: Ngân hàng mở (Open Banking), Tích hợp DVTC, Xác thực không chia sẻ mật khẩu, Phân tích & dự đoán tài chính.",
        "clipId": "ch6_04"
      }
    ]
  }
];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

window.TTNH_FORMULA_GENERATORS = (function () {
  return (Array.isArray(window.TTNH_CALC_FORMULAS) && window.TTNH_CALC_FORMULAS.length)
    ? window.TTNH_CALC_FORMULAS
    : [
        {
          id: "c_networth",
          chapter: 1,
          clipId: "calc_01",
          title: "1. Giá trị Tài sản thuần (Net Worth)",
          formula: "Giá trị Tài sản thuần = Tổng Tài sản − Nợ phải trả",
          unit: "tỷ đồng",
          generate() {
            const ts = pick([3.2, 3.7, 4.5, 5.4]);
            const no = pick([0.8, 1.0, 1.5]);
            const ans = +(ts - no).toFixed(2);
            return {
              prompt: `Tổng Tài sản là ${ts} tỷ đồng, Nợ phải trả là ${no} tỷ đồng. Tính Giá trị Tài sản thuần.`,
              answer: ans,
              tolerance: 0.02,
              unit: "tỷ đồng",
              steps: [`Giá trị Tài sản thuần = ${ts} − ${no} = ${ans} tỷ đồng.`]
            };
          }
        }
      ];
})();

/* ============================================================================
 * 30 THẺ GHI NHỚ (FLASHCARDS) 6 CHƯƠNG — 100% BÁM SÁT GIÁO TRÌNH & CLIP HỢP LỆ
 * ============================================================================ */
window.TTNH_FLASHCARDS = [
  {
    "ch": 1,
    "clipId": "ch1_00",
    "front": "Phân biệt khái niệm Tiền theo Marx (1962), Mishkin (2019) và công thức Tài sản thuần?",
    "back": "• Marx (1962): hàng hóa đặc biệt giữ vai trò vật ngang giá chung để trao đổi và lưu thông.\n• Mishkin (2019): tài sản được chấp nhận rộng rãi để thanh toán hoặc trả nợ.\n• Kinh tế học & TCNH: tài sản có thể dùng ngay lập tức để thanh toán.\n• Tài sản thuần (Net Worth) = Tổng Tài sản − Nợ phải trả."
  },
  {
    "ch": 1,
    "clipId": "ch1_01",
    "front": "Kể tên 3 chức năng của tiền tệ trong Chương 1?",
    "back": "1. Phương tiện trao đổi (Means of Payment)\n2. Đơn vị đo lường giá trị (Unit of Account)\n3. Lưu giữ giá trị (Store of Value)"
  },
  {
    "ch": 1,
    "clipId": "ch1_02",
    "front": "6 tiêu chí của Hóa tệ và so sánh Hóa tệ phi kim loại vs kim loại?",
    "back": "• 6 tiêu chí: Giá trị nội tại, Dễ chuẩn hóa, Chấp nhận xã hội, Dễ chia nhỏ, Dễ vận chuyển, Ổn định giá trị.\n• Phi kim loại (muối, trà, vỏ sò, thuốc lá, da thú, súc vật): dễ hư hỏng, không đồng nhất.\n• Kim loại (đồng, kẽm, chì; sau là bạc & vàng): bền, đồng nhất nhưng khan hiếm và khó chở lượng lớn."
  },
  {
    "ch": 1,
    "clipId": "ch1_03",
    "front": "Đặc điểm, 3 ưu điểm và 3 hạn chế của Tiền pháp định (Fiat Money)?",
    "back": "• Đặc điểm: giá trị nội tại < giá trị danh nghĩa; giá trị đến từ sự tin tưởng vào Chính phủ phát hành.\n• Ưu điểm: nhẹ và dễ vận chuyển, chi phí phát hành thấp, Chính phủ linh hoạt thay đổi lượng tiền.\n• Hạn chế: rủi ro lạm phát, phụ thuộc lòng tin, bị ảnh hưởng bởi biến động kinh tế toàn cầu."
  },
  {
    "ch": 1,
    "clipId": "ch1_05",
    "front": "Định nghĩa CBDC, 2 loại hình và 3 đặc điểm chính của CBDC?",
    "back": "• Định nghĩa (Bindseil, 2020): tiền kỹ thuật số do NHTW phát hành, vận hành điện tử và phổ cập công chúng.\n• 2 loại: CBDC bán lẻ (cá nhân/DN) và CBDC bán buôn (tổ chức tài chính, giống dự trữ tại NHTW).\n• 3 đặc điểm: Là khoản nợ của NHTW · Kiểm soát tập trung · Khả năng truy xuất."
  },
  {
    "ch": 1,
    "clipId": "calc_02",
    "front": "Công thức 5 khối cung tiền M0 (MB), M1, M2, M3 và M4?",
    "back": "• M0 = MB = C + R (tiền lưu thông C + dự trữ của NHTM tại NHTW R)\n• M1 = C + D (thêm tiền gửi thanh toán/không kỳ hạn D)\n• M2 = C + D + T + MMF (thêm tiền gửi có kỳ hạn T & quỹ MMF)\n• M3 = M2 + K (thêm tiền gửi tại tổ chức phi ngân hàng K)\n• M4 = M3 + S (thêm các giấy tờ có giá được chấp nhận thanh toán S)"
  },
  {
    "ch": 2,
    "clipId": "ch2_01",
    "front": "3 đặc trưng, 2 mục đích và 6 chủ thể của Thị trường Tiền tệ?",
    "back": "• Đặc trưng: kỳ hạn < 1 năm, tính thanh khoản cao, rủi ro vỡ nợ thấp.\n• Mục đích: (1) Lưu trữ nguồn vốn tạm thời nhàn rỗi · (2) Cung ứng nguồn vốn.\n• 6 chủ thể: Kho bạc Nhà nước, NHTW, NHTM, Doanh nghiệp, Tổ chức tài chính khác, Cá nhân."
  },
  {
    "ch": 2,
    "clipId": "calc_03",
    "front": "Công thức tính lãi suất TPKB giữ đến đáo hạn và bán trước đáo hạn?",
    "back": "• Giữ đến đáo hạn: i = [(F − P) / P] × (360 / n) (hoặc 365 / n dưới góc độ đầu tư — mẫu số luôn là giá mua P!).\n• Bán trước đáo hạn: Y_T = [(SP − PP) / PP] × (365 / n thực nắm) — dùng giá bán SP và số ngày thực nắm giữ n!"
  },
  {
    "ch": 2,
    "clipId": "calc_05",
    "front": "Đặc điểm và công thức lợi suất Hợp đồng Mua lại (Repo)?",
    "back": "• Bản chất: vay ngắn hạn có thế chấp bằng chứng khoán; thời hạn ngắn, rủi ro thấp nên lãi suất thấp và KHÔNG có thị trường thứ cấp.\n• Công thức: i_repo = [(Giá mua lại − Giá bán ban đầu) / Giá bán ban đầu] × (360 / n)."
  },
  {
    "ch": 2,
    "clipId": "calc_06",
    "front": "Đặc điểm của CCTG, Thương phiếu và Chấp phiếu Ngân hàng (CPNH)?",
    "back": "• CCTG: do NHTM phát hành (2 tuần–1 năm), công cụ vô danh, lợi tức = khoản lãi + chênh lệch giá.\n• Thương phiếu: giấy hứa trả tiền KHÔNG có bảo đảm của DN lớn, thời hạn ≤ 270 ngày, i_CP = [(F−P)/P]×(360/n).\n• CPNH: hối phiếu được ngân hàng đóng dấu Chấp nhận thanh toán, lợi tức tính tương tự Thương phiếu."
  },
  {
    "ch": 2,
    "clipId": "ch2_04",
    "front": "3 loại Trái phiếu và mối quan hệ giữa Giá trái phiếu với Lợi suất?",
    "back": "• 3 loại: Trái phiếu Kho bạc, Trái phiếu Đô thị (Nghĩa vụ chung & Doanh thu), Trái phiếu Doanh nghiệp.\n• Đặc điểm: lãi coupon cố định trả định kỳ, gốc trả khi đáo hạn.\n• Quy luật: Lợi suất trái phiếu có mối quan hệ NGƯỢC CHIỀU với giá trái phiếu ở hiện tại!"
  },
  {
    "ch": 2,
    "clipId": "ch2_07",
    "front": "Phân biệt Cổ phiếu Phổ thông và Cổ phiếu Ưu đãi?",
    "back": "• Cổ phiếu phổ thông: có quyền bỏ phiếu, cổ tức biến động.\n• Cổ phiếu ưu đãi: cổ tức cố định, thường không có quyền bỏ phiếu, nhưng có quyền yêu cầu bồi thường TRƯỚC cổ đông phổ thông."
  },
  {
    "ch": 2,
    "clipId": "ch2_08",
    "front": "5 công cụ Thị trường Ngoại hối & tác động của Tỷ giá tăng/giảm?",
    "back": "• 5 công cụ: Giao ngay (2 ngày làm việc), Kỳ hạn, Tương lai, Hoán đổi, Quyền chọn (mua/bán — có quyền, không có nghĩa vụ).\n• Nội tệ tăng giá ➔ hàng hóa trong nước đắt hơn nước ngoài.\n• Nội tệ giảm giá ➔ hàng hóa trong nước rẻ hơn nước ngoài."
  },
  {
    "ch": 3,
    "clipId": "ch3_00",
    "front": "Phân biệt 4 loại hình ngân hàng trong Chương 3?",
    "back": "1. NHTM: nhận tiền gửi, cho vay, thanh toán qua mạng lưới chi nhánh (Cổ phần & TNHH).\n2. NH Đầu tư: hỗ trợ huy động vốn (IPO, trái phiếu), M&A và tư vấn cho công ty lớn/chính phủ.\n3. NH Chuyên doanh: phục vụ SME và cá nhân giàu có.\n4. NH Toàn cầu (Đa năng): cung cấp cả nghiệp vụ NHTM lẫn NH đầu tư."
  },
  {
    "ch": 3,
    "clipId": "ch3_01",
    "front": "Kể tên 5 chức năng (3 vi mô + 2 vĩ mô) và 4 vai trò của NHTM?",
    "back": "• Vi mô: Trung gian tín dụng (chức năng chính), Trung gian thanh toán, Trung gian đầu tư tài chính.\n• Vĩ mô: Tạo tiền & Truyền dẫn chính sách tiền tệ.\n• 4 vai trò: Huy động & phân bổ vốn, Thúc đẩy hòa nhập tài chính, Hỗ trợ doanh nghiệp, Thúc đẩy ổn định & tăng trưởng kinh tế."
  },
  {
    "ch": 3,
    "clipId": "ch3_06",
    "front": "Phân biệt Tài trợ dự án, Bao thanh toán, Bảo lãnh NH & Digital Bank?",
    "back": "• Tài trợ dự án: hoàn trả dựa vào dòng tiền nội bộ chính dự án.\n• Bao thanh toán: chuyển nhượng khoản phải thu/trả (4 loại hình, 3 hình thức).\n• Bảo lãnh NH: cam kết bằng văn bản của NHTM bảo đảm nghĩa vụ KH.\n• Digital Bank: ngân hàng số không có chi nhánh vật lý; Digital Banking: số hóa toàn bộ từ lõi đến vận hành."
  },
  {
    "ch": 3,
    "clipId": "ch3_07",
    "front": "Kể tên 4 Rủi ro Tài chính và 4 Rủi ro Phi tài chính của NHTM?",
    "back": "• 4 Rủi ro Tài chính: Thị trường, Tín dụng, Hoạt động (lỗi hệ thống, gian lận, con người), Thanh khoản.\n• 4 Rủi ro Phi tài chính: Tuân thủ, Chiến lược, Danh tiếng, Mô hình."
  },
  {
    "ch": 4,
    "clipId": "ch4_00",
    "front": "5 chức năng, 3 cấu trúc và 4 mức độ độc lập của Ngân hàng Trung ương?",
    "back": "• 5 chức năng: Xác định CSTT, Điều tiết tiền lưu thông, Giám sát liên NH, Cho NHTM vay thanh khoản (người cho vay cuối cùng), Cố vấn.\n• 3 cấu trúc: Độc lập CP (Mỹ, Đức, Nhật, Anh), Trực thuộc CP (VN, Hàn Quốc, Đài Loan, Indonesia), Trực thuộc Bộ TC.\n• 4 mức độc lập: Goal, Target, Instrument, Limited."
  },
  {
    "ch": 4,
    "clipId": "calc_07",
    "front": "Tác động của OMO, Vay NHTM và Rút tiền mặt lên Cơ sở tiền tệ MB?",
    "back": "• OMO mua chứng khoán: R tăng, MB tăng (+). OMO bán: R giảm, MB giảm (−).\n• NHTW cho NHTM vay: MB tăng; NHTM trả nợ: MB giảm (tỷ lệ 1:1).\n• Công chúng rút tiền mặt: C tăng đúng bằng R giảm ➔ MB KHÔNG ĐỔI!"
  },
  {
    "ch": 4,
    "clipId": "calc_09",
    "front": "Công thức số nhân giản đơn, m1 và m2 cùng các yếu tố quyết định?",
    "back": "• Giản đơn (R = RR, chuyển khoản 100%): m = 1 / rr; D = (1 / rr) × R.\n• m1 = (1 + c) / (rr + e + c); M1 = m1 × MB.\n• m2 = (1 + c + t + f) / (rr + e + c); M2 = m2 × MB.\n• c, t do hành vi công chúng; e do quản trị NHTM; rr do NHTW quy định."
  },
  {
    "ch": 4,
    "clipId": "ch4_05",
    "front": "So sánh 3 lý thuyết cầu tiền của Fisher, Keynes và Milton Friedman?",
    "back": "• Fisher: Md×V = P×Y, V hằng số, lãi suất không ảnh hưởng cầu tiền.\n• Keynes (Ưa thích thanh khoản): 3 động cơ (giao dịch, dự phòng, đầu cơ); cầu tiền nghịch biến lãi suất; V thay đổi.\n• Friedman: hàm của thu nhập thường xuyên Yp và lợi tức trái phiếu, cổ phiếu, hàng hóa so với tiền; lãi suất ít ảnh hưởng."
  },
  {
    "ch": 4,
    "clipId": "ch4_07",
    "front": "3 công cụ, 3 mục tiêu và 2 loại Chính sách tiền tệ?",
    "back": "• 3 công cụ: Hoạt động thị trường mở (OMO), Cho vay (chiết khấu) NHTM, Dự trữ bắt buộc (rr).\n• 3 mục tiêu: Ổn định tiền tệ, Tăng trưởng kinh tế, Công ăn việc làm cao.\n• Mở rộng (tăng cung tiền, chống suy thoái) vs Thắt chặt (giảm cung tiền, chống lạm phát)."
  },
  {
    "ch": 4,
    "clipId": "ch4_08",
    "front": "Các kênh truyền dẫn Chính sách tiền tệ trong Chương 4?",
    "back": "• Kênh lãi suất: CSTT mở rộng ➔ lãi suất thực giảm ➔ I, C tăng ➔ tổng sản lượng tăng.\n• Kênh Tobin's q & giá cổ phiếu (của cải): giá cổ phiếu tăng ➔ tiêu dùng & đầu tư tăng.\n• Kênh tín dụng NH: tiền gửi/dòng tiền tăng ➔ thông tin bất cân xứng giảm ➔ cho vay tăng."
  },
  {
    "ch": 5,
    "clipId": "ch5_00",
    "front": "3 làn sóng công nghệ và 6 ứng dụng chính của AI trong Fintech?",
    "back": "• 3 làn sóng: (1) Thanh toán điện tử (Internet & Smartphone) · (2) Chuỗi khối (blockchain) & tiền điện tử · (3) Trí tuệ nhân tạo.\n• 6 ứng dụng AI: Chấm điểm tín dụng, Phát hiện gian lận, Robo-advisors, eKYC, Tự động hóa quy trình, Phân tích dữ liệu & cá nhân hóa."
  },
  {
    "ch": 5,
    "clipId": "ch5_01",
    "front": "Kể tên 6 mô hình kinh doanh sáng tạo của Fintech?",
    "back": "1. Cho vay ngang hàng (P2P Lending — Khoản 3 Điều 3 NĐ 94/2025/NĐ-CP)\n2. Tài chính cá nhân (AI, Big Data, Robo-advisor)\n3. Thanh toán (MoMo, ZaloPay, VNPay, thanh toán không tiếp xúc)\n4. Đầu tư (huy động vốn cộng đồng Crowdfunding)\n5. Bảo hiểm số (Insurtech)\n6. Công nghệ tuân thủ (Regtech — KYC, AML, báo cáo)."
  },
  {
    "ch": 5,
    "clipId": "ch5_03",
    "front": "5 thành phần hệ sinh thái Fintech (Lee & Shin, 2018) và 5 rủi ro Fintech?",
    "back": "• 5 thành phần: Startup Fintech (trung tâm), Tổ chức tài chính truyền thống, Nhà phát triển công nghệ, Cơ quan quản lý nhà nước, Khách hàng (nguồn doanh thu chủ yếu).\n• 5 rủi ro: An ninh mạng, Gian lận và lừa đảo, Ổn định hệ thống tài chính, Quyền riêng tư & bảo vệ dữ liệu, Cạnh tranh không lành mạnh."
  },
  {
    "ch": 6,
    "clipId": "ch6_00",
    "front": "Kể tên 7V của Big Data và phân biệt 3 loại cấu trúc dữ liệu?",
    "back": "• 7V: Volume, Variety, Velocity, Veracity (làm sạch & thiên lệch mẫu), Value, Variability, Visualization.\n• Có cấu trúc: bảng hàng-cột cố định (SQL, Excel, CRM/ERP).\n• Không cấu trúc: văn bản, email, ảnh, video, dữ liệu cảm biến.\n• Bán cấu trúc: có thẻ và siêu dữ liệu linh hoạt (XML, JSON, HTML)."
  },
  {
    "ch": 6,
    "clipId": "ch6_02",
    "front": "Định nghĩa Machine Learning (Mitchell, 1997) và 7 ứng dụng AI/ML trong TCNH?",
    "back": "• ML: nhánh con của AI giúp máy học từ dữ liệu và cải thiện hiệu suất không cần lập trình rõ từng nhiệm vụ.\n• 7 ứng dụng: Phát hiện gian lận, Chấm điểm KH, Giám sát tuân thủ AML, Phân khúc KH, Giao dịch thuật toán, Quản lý rủi ro (tín dụng/thị trường/thanh khoản), Cá nhân hóa & Chatbots."
  },
  {
    "ch": 6,
    "clipId": "ch6_03",
    "front": "6 đặc điểm chính của Blockchain (Yaga et al., 2019) và các ứng dụng TCNH?",
    "back": "• 6 đặc điểm: Phi tập trung, Bất biến, Bảo mật (hàm băm hash), Công khai & riêng tư, Minh bạch, Hiệu quả.\n• Ứng dụng: Thanh toán quốc tế (Ripple), P2P lending, Quản lý danh tính & KYC, Smart contracts, Token hóa tài sản, Báo cáo & kiểm toán, Chuỗi cung ứng tài chính."
  },
  {
    "ch": 6,
    "clipId": "ch6_04",
    "front": "5 đặc điểm của API và 4 ứng dụng chính của API trong TCNH?",
    "back": "• 5 đặc điểm: Ẩn danh (cần hợp đồng), Mở rộng (Scalability), Tương tác (Interoperability), Nhất quán (Consistency), Trừu tượng (Abstraction).\n• 4 ứng dụng: Ngân hàng mở (Open Banking), Tích hợp dịch vụ tài chính, Xác thực không chia sẻ mật khẩu, Phân tích và dự đoán tài chính."
  }
];
