/* ============================================================================
 * TRUNG TÂM HỌC CÔNG THỨC & LUYỆN TÍNH TOÁN — TIỀN TỆ, NGÂN HÀNG & FINTECH
 * - 18 Công thức đầy đủ Chương 1 → Chương 4 (ký hiệu, bẫy thi, ví dụ mẫu, đổi số vô hạn)
 * - 36 Câu trắc nghiệm CHỈ TÍNH TOÁN (2 câu/công thức: chuẩn + bẫy thi, gắn đúng clipId)
 * - 18 Câu thử thách nhận diện nhanh công thức từ đề bài
 * ============================================================================ */

(function () {
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function r2(x) { return Math.round(x * 100) / 100; }

  window.TTNH_CALC_FORMULAS = [
    // ================= CHƯƠNG 1 =================
    {
      id: "c_networth",
      chapter: 1,
      clipId: "ch1_00",
      hot: true,
      title: "1. Giá trị Tài sản thuần (Của cải — Net Worth)",
      formula: "Tài sản thuần = Tổng Tài sản − Tổng Nợ phải trả",
      vars: [
        { sym: "Tổng Tài sản", desc: "Nhà đất + Xe + Tiền mặt + Tiền gửi + Cổ phiếu/Trái phiếu..." },
        { sym: "Nợ phải trả", desc: "Vay ngân hàng, dư nợ thẻ tín dụng, vay mua nhà/xe..." }
      ],
      trap: "Bẫy hay gặp: Đề cho cả tiền gửi lẫn nhà/xe và khoản vay ngân hàng — KHÔNG chỉ lấy mỗi tiền gửi, và TUYỆT ĐỐI KHÔNG quên trừ nợ!",
      unit: "tỷ đồng",
      workedExample: {
        prompt: "Anh An có căn nhà 3 tỷ, xe 500 triệu, tiền gửi ngân hàng 200 triệu và đang vay ngân hàng 1 tỷ đồng. Tính Tài sản thuần của anh An.",
        steps: [
          "Đổi cùng đơn vị tỷ đồng: 500 triệu = 0,5 tỷ; 200 triệu = 0,2 tỷ.",
          "Tổng Tài sản = 3 + 0,5 + 0,2 = 3,7 tỷ đồng.",
          "Tài sản thuần = 3,7 − 1 = 2,7 tỷ đồng."
        ],
        result: "2,7 tỷ đồng"
      },
      generate() {
        const nha = pick([2.2, 2.8, 3.0, 3.5, 4.2, 5.0]);
        const xe = pick([0.4, 0.5, 0.6, 0.8]);
        const tien = pick([0.2, 0.3, 0.5, 0.7]);
        const cp = pick([0, 0.3, 0.5]);
        const no = pick([0.8, 1.0, 1.2, 1.5, 1.8]);
        const tong = r2(nha + xe + tien + cp);
        const ans = r2(tong - no);
        const cpText = cp > 0 ? `, cổ phiếu ${cp} tỷ` : "";
        return {
          prompt: `Một hộ gia đình sở hữu nhà ${nha} tỷ, xe ô tô ${xe} tỷ, tiền gửi ngân hàng ${tien} tỷ${cpText} và đang nợ ngân hàng ${no} tỷ đồng. Hãy tính Giá trị Tài sản thuần (tỷ đồng).`,
          answer: ans,
          tolerance: 0.02,
          calcLine: `${nha} + ${xe} + ${tien}${cp > 0 ? " + " + cp : ""} − ${no} = ${ans}`,
          steps: [
            `Bước 1: Tổng Tài sản = ${nha} + ${xe} + ${tien}${cp > 0 ? " + " + cp : ""} = ${tong} tỷ đồng.`,
            `Bước 2: Tài sản thuần = Tổng Tài sản − Nợ phải trả = ${tong} − ${no} = ${ans} tỷ đồng.`
          ]
        };
      }
    },
    {
      id: "c_barter_pairs",
      chapter: 1,
      clipId: "ch1_01",
      hot: true,
      title: "2. Số cặp tỷ giá trao đổi (Nền kinh tế hàng đổi hàng)",
      formula: "Số cặp giá = N × (N − 1) / 2",
      vars: [
        { sym: "N", desc: "Tổng số loại hàng hóa khác nhau trong nền kinh tế" },
        { sym: "Có tiền tệ", desc: "Chỉ cần niêm yết đúng N mức giá (giảm cực mạnh chi phí giao dịch)" }
      ],
      trap: "Đọc kỹ câu hỏi hỏi 'số cặp giá khi KHÔNG có tiền' (= N(N−1)/2) hay 'tiết kiệm được bao nhiêu mức giá khi CÓ tiền' (= N(N−1)/2 − N)!",
      unit: "cặp giá",
      workedExample: {
        prompt: "Nền kinh tế có 100 hàng hóa và chưa có tiền tệ. Cần niêm yết bao nhiêu cặp tỷ giá trao đổi?",
        steps: [
          "Áp dụng công thức tổ hợp: N × (N − 1) / 2.",
          "Thay N = 100: 100 × 99 / 2 = 4.950 cặp giá.",
          "(Nếu có tiền tệ làm đơn vị đo lường giá trị, chỉ cần đúng 100 mức giá!)"
        ],
        result: "4.950 cặp giá"
      },
      generate() {
        const n = pick([10, 20, 40, 50, 80, 100, 200, 500, 1000]);
        const ans = (n * (n - 1)) / 2;
        return {
          prompt: `Một nền kinh tế hàng đổi hàng (chưa có tiền tệ) có đúng ${n} loại hàng hóa. Hỏi cần niêm yết bao nhiêu cặp tỷ giá trao đổi giữa các hàng hóa?`,
          answer: ans,
          tolerance: 0.5,
          calcLine: `${n} × (${n} − 1) ÷ 2 = ${ans}`,
          steps: [
            `Thay N = ${n} vào công thức N × (N − 1) / 2.`,
            `Kết quả = ${n} × ${n - 1} / 2 = ${ans.toLocaleString("vi-VN")} cặp giá.`
          ]
        };
      }
    },
    {
      id: "c_money_supply",
      chapter: 1,
      clipId: "ch1_06",
      hot: true,
      title: "3. Các khối Cung tiền M0 (MB), M1 và M2",
      formula: "M0 (MB) = C + R   |   M1 = C + D   |   M2 = M1 + T + MMF",
      vars: [
        { sym: "C", desc: "Tiền mặt lưu hành ngoài hệ thống ngân hàng" },
        { sym: "R", desc: "Dự trữ của NHTM (tiền mặt tại quỹ + tiền gửi tại NHTW)" },
        { sym: "D", desc: "Tiền gửi thanh toán không kỳ hạn (tiền gửi có thể viết séc)" },
        { sym: "T, MMF", desc: "Tiền gửi tiết kiệm/có kỳ hạn nhỏ lẻ (T) & Quỹ thị trường tiền tệ (MMF)" }
      ],
      trap: "Quy tắc vàng dịch chuyển: Chuyển tiền TRONG cùng một khối M ➔ tổng khối đó KHÔNG ĐỔI (VD: rút ATM ➔ C↑, D↓ ➔ M1 không đổi; chuyển từ TK thanh toán sang tiết kiệm ➔ M1 giảm, M2 không đổi!).",
      unit: "tỷ đồng",
      workedExample: {
        prompt: "Cho tiền mặt lưu hành C = 300 tỷ, tiền gửi thanh toán D = 700 tỷ, tiền gửi tiết kiệm có kỳ hạn T = 1.200 tỷ, quỹ thị trường tiền tệ MMF = 150 tỷ. Tính M1 và M2.",
        steps: [
          "M1 = C + D = 300 + 700 = 1.000 tỷ đồng.",
          "M2 = M1 + T + MMF = 1.000 + 1.200 + 150 = 2.350 tỷ đồng."
        ],
        result: "M1 = 1.000 tỷ; M2 = 2.350 tỷ"
      },
      generate() {
        const C = pick([200, 300, 450, 500, 600]);
        const D = pick([600, 800, 950, 1100, 1400]);
        const T = pick([1000, 1200, 1500, 1800, 2200]);
        const MMF = pick([100, 150, 200, 300]);
        const R = pick([150, 200, 250]);
        const askM2 = Math.random() > 0.45;
        const M1 = C + D;
        const M2 = M1 + T + MMF;
        if (askM2) {
          return {
            prompt: `Cho số liệu nền kinh tế (tỷ đồng): Tiền mặt ngoài NH C = ${C}, Dự trữ hệ thống R = ${R}, Tiền gửi thanh toán D = ${D}, Tiền gửi tiết kiệm có kỳ hạn T = ${T}, Quỹ thị trường tiền tệ MMF = ${MMF}. Hãy tính khối cung tiền M2 (tỷ đồng).`,
            answer: M2,
            tolerance: 0.5,
            calcLine: `M1 = ${C} + ${D} = ${M1}  ➔  M2 = ${M1} + ${T} + ${MMF} = ${M2}`,
            steps: [
              `Lưu ý bẫy: Dự trữ R = ${R} nằm trong MB (M0), KHÔNG cộng vào M1 hay M2!`,
              `Bước 1: M1 = C + D = ${C} + ${D} = ${M1} tỷ đồng.`,
              `Bước 2: M2 = M1 + T + MMF = ${M1} + ${T} + ${MMF} = ${M2} tỷ đồng.`
            ]
          };
        }
        return {
          prompt: `Cho số liệu (tỷ đồng): Tiền mặt lưu hành C = ${C}, Dự trữ tại NHTW R = ${R}, Tiền gửi thanh toán D = ${D}, Tiền gửi tiết kiệm T = ${T}. Hãy tính khối cung tiền M1 (tỷ đồng).`,
          answer: M1,
          tolerance: 0.5,
          calcLine: `M1 = C + D = ${C} + ${D} = ${M1}`,
          steps: [
            `M1 chỉ gồm những tài sản thanh khoản cao nhất: Tiền mặt lưu hành C và Tiền gửi thanh toán D (không gồm R và T).`,
            `M1 = ${C} + ${D} = ${M1} tỷ đồng.`
          ]
        };
      }
    },

    // ================= CHƯƠNG 2 =================
    {
      id: "c_tbill_hold",
      chapter: 2,
      clipId: "ch2_02",
      hot: true,
      title: "4. Lãi suất Tín phiếu Kho bạc (Nắm giữ đến đáo hạn)",
      formula: "i = [(F − P) / P] × (360 / n)   [hoặc 365 / n theo lợi suất đầu tư]",
      vars: [
        { sym: "F", desc: "Mệnh giá Tín phiếu Kho bạc (số tiền nhận lúc đáo hạn)" },
        { sym: "P", desc: "Giá mua chiết khấu ban đầu (luôn nhỏ hơn F)" },
        { sym: "n", desc: "Kỳ hạn của Tín phiếu tính theo ngày (28, 91, 182 ngày...)" }
      ],
      trap: "Đọc kỹ đề bài yêu cầu cơ sở 360 ngày hay 365 ngày! Và chú ý mẫu số là GIÁ MUA P (lợi suất đầu tư), còn nếu đề hỏi riêng 'tỷ suất chiết khấu ngân hàng' thì chia cho F.",
      unit: "%/năm",
      workedExample: {
        prompt: "TPKB mệnh giá F = 10.000$, kỳ hạn 91 ngày, giá mua P = 9.935$. Tính lợi suất hàng năm theo cơ sở 360 ngày và 365 ngày.",
        steps: [
          "Chênh lệch lời: F − P = 10.000 − 9.935 = 65$.",
          "Cơ sở 360 ngày: i = (65 / 9.935) × (360 / 91) × 100 = 2,59%/năm.",
          "Cơ sở 365 ngày: Y = (65 / 9.935) × (365 / 91) × 100 = 2,62%/năm."
        ],
        result: "2,59% (360 ngày) / 2,62% (365 ngày)"
      },
      generate() {
        const F = pick([1000, 5000, 10000]);
        const disc = pick([3, 4, 5, 6, 8, 10, 12]) * (F / 1000);
        const P = F - disc;
        const n = pick([28, 60, 90, 91, 180, 182]);
        const base = pick([360, 365]);
        const ans = r2(((F - P) / P) * (base / n) * 100);
        return {
          prompt: `Một Tín phiếu Kho bạc mệnh giá F = ${F.toLocaleString("vi-VN")}$, kỳ hạn n = ${n} ngày, được mua với giá chiết khấu P = ${P.toLocaleString("vi-VN")}$ và nắm giữ đến đáo hạn. Tính lợi suất hàng năm theo quy ước ${base} ngày/năm (%, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.03,
          calcLine: `(${F} − ${P}) ÷ ${P} × (${base} ÷ ${n}) × 100 = ${ans}%`,
          steps: [
            `Tiền lời khi đáo hạn: F − P = ${F} − ${P} = ${disc}$.`,
            `Lợi suất năm: (${disc} / ${P}) × (${base} / ${n}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },
    {
      id: "c_tbill_sell",
      chapter: 2,
      clipId: "ch2_02",
      hot: true,
      title: "5. Lợi suất TPKB bán trước đáo hạn (Thị trường thứ cấp)",
      formula: "Y = [(SP − PP) / PP] × (365 / n thực nắm)",
      vars: [
        { sym: "PP", desc: "Giá mua vào ban đầu (Purchase Price)" },
        { sym: "SP", desc: "Giá bán lại trên thị trường thứ cấp (Selling Price)" },
        { sym: "n thực nắm", desc: "Số ngày THỰC TẾ bạn cầm tờ tín phiếu (từ lúc mua đến lúc bán)" }
      ],
      trap: "SIÊU BẪY ĐỀ THI: Đề cố tình cho thêm Mệnh giá F và Kỳ hạn gốc (VD: 182 ngày) để đánh lừa! Phải bỏ qua F và kỳ hạn gốc — CHỈ DÙNG SP và số ngày thực nắm n!",
      unit: "%/năm",
      workedExample: {
        prompt: "Mua TPKB kỳ hạn gốc 182 ngày (mệnh giá 10.000$) với giá PP = 9.850$. Sau đúng 60 ngày, bán lại trên thị trường thứ cấp với giá SP = 9.920$. Tính lợi suất năm Y (365 ngày).",
        steps: [
          "Bỏ qua mệnh giá 10.000$ và kỳ hạn gốc 182 ngày (bẫy đề!).",
          "Tiền lời thực tế = SP − PP = 9.920 − 9.850 = 70$.",
          "Y = (70 / 9.850) × (365 / 60) × 100 = 4,32%/năm."
        ],
        result: "4,32%/năm"
      },
      generate() {
        const origTerm = pick([91, 182]);
        const PP = pick([9820, 9850, 9880, 9900, 9920]);
        const gain = pick([35, 45, 55, 65, 75, 85]);
        const SP = PP + gain;
        const hold = pick([30, 45, 60, 75]);
        const ans = r2(((SP - PP) / PP) * (365 / hold) * 100);
        return {
          prompt: `Nhà đầu tư mua TPKB kỳ hạn gốc ${origTerm} ngày (mệnh giá 10.000$) với giá PP = ${PP.toLocaleString("vi-VN")}$. Sau đúng ${hold} ngày, nhà đầu tư bán lại trên thị trường thứ cấp với giá SP = ${SP.toLocaleString("vi-VN")}$. Tính lợi suất đầu tư hàng năm Y theo cơ sở 365 ngày (%, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.03,
          calcLine: `(${SP} − ${PP}) ÷ ${PP} × (365 ÷ ${hold}) × 100 = ${ans}%`,
          steps: [
            `⚠ Gạt bỏ bẫy mệnh giá 10.000$ và kỳ hạn gốc ${origTerm} ngày!`,
            `Tiền lời thực = SP − PP = ${SP} − ${PP} = ${gain}$.`,
            `Y = (${gain} / ${PP}) × (365 / ${hold}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },
    {
      id: "c_repo",
      chapter: 2,
      clipId: "ch2_03",
      hot: true,
      title: "6. Lợi suất Hợp đồng Mua lại (Repo)",
      formula: "i_Repo = [(P_bán lại − P_mua) / P_mua] × (360 / n)",
      vars: [
        { sym: "P_mua", desc: "Số tiền bên mua chứng khoán (bên cho vay) bỏ ra lúc đầu" },
        { sym: "P_bán lại", desc: "Giá cam kết bán lại sau n ngày" },
        { sym: "n", desc: "Số ngày kỳ hạn của hợp đồng Repo (thường rất ngắn: qua đêm đến 30 ngày)" }
      ],
      trap: "Nhớ lý thuyết đi kèm: Repo là vay ngắn hạn có thế chấp chứng khoán và KHÔNG có thị trường thứ cấp! Dùng cơ sở 360 ngày.",
      unit: "%/năm",
      workedExample: {
        prompt: "Nhà đầu tư mua chứng khoán theo hợp đồng Repo giá 998.000$ và cam kết bán lại sau 15 ngày với giá 1.000.000$. Tính lợi suất Repo hàng năm (360 ngày).",
        steps: [
          "Tiền lời Repo = 1.000.000 − 998.000 = 2.000$.",
          "i_Repo = (2.000 / 998.000) × (360 / 15) × 100 = 4,81%/năm."
        ],
        result: "4,81%/năm"
      },
      generate() {
        const sell = 1000000;
        const diff = pick([1200, 1500, 2000, 2500, 3000, 4000]);
        const buy = sell - diff;
        const n = pick([7, 10, 14, 15, 20, 30]);
        const ans = r2(((sell - buy) / buy) * (360 / n) * 100);
        return {
          prompt: `Một hợp đồng Repo có giá mua ban đầu ${buy.toLocaleString("vi-VN")}$ và cam kết bán lại sau ${n} ngày với giá ${sell.toLocaleString("vi-VN")}$. Tính lợi suất Repo hàng năm theo cơ sở 360 ngày (%, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.03,
          calcLine: `(${sell} − ${buy}) ÷ ${buy} × (360 ÷ ${n}) × 100 = ${ans}%`,
          steps: [
            `Tiền lời Repo = ${sell.toLocaleString("vi-VN")} − ${buy.toLocaleString("vi-VN")} = ${diff.toLocaleString("vi-VN")}$.`,
            `i_Repo = (${diff} / ${buy}) × (360 / ${n}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },
    {
      id: "c_cp",
      chapter: 2,
      clipId: "ch2_03",
      hot: false,
      title: "7. Lợi suất Thương phiếu (Commercial Paper)",
      formula: "i_CP = [(F − P) / P] × (360 / n)   (kỳ hạn ≤ 270 ngày)",
      vars: [
        { sym: "F", desc: "Mệnh giá thương phiếu doanh nghiệp lớn phát hành" },
        { sym: "P", desc: "Giá bán chiết khấu ban đầu" },
        { sym: "n", desc: "Số ngày kỳ hạn (luôn ≤ 270 ngày để miễn đăng ký SEC)" }
      ],
      trap: "Thương phiếu KHÔNG có tài sản bảo đảm nên rủi ro cao hơn TPKB ➔ lợi suất thường cao hơn TPKB cùng kỳ hạn!",
      unit: "%/năm",
      workedExample: {
        prompt: "Thương phiếu mệnh giá F = 1.000.000$, giá bán chiết khấu P = 990.000$, kỳ hạn 60 ngày. Tính lợi suất năm (360 ngày).",
        steps: [
          "Tiền chiết khấu = 1.000.000 − 990.000 = 10.000$.",
          "i_CP = (10.000 / 990.000) × (360 / 60) × 100 = 6,06%/năm."
        ],
        result: "6,06%/năm"
      },
      generate() {
        const F = 1000000;
        const disc = pick([5000, 8000, 10000, 12000, 15000, 20000]);
        const P = F - disc;
        const n = pick([30, 45, 60, 90, 120, 180]);
        const ans = r2(((F - P) / P) * (360 / n) * 100);
        return {
          prompt: `Một tập đoàn uy tín phát hành Thương phiếu mệnh giá F = 1.000.000$, kỳ hạn ${n} ngày, bán chiết khấu với giá P = ${P.toLocaleString("vi-VN")}$. Tính lợi suất hàng năm của thương phiếu theo cơ sở 360 ngày (%, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.03,
          calcLine: `(${F} − ${P}) ÷ ${P} × (360 ÷ ${n}) × 100 = ${ans}%`,
          steps: [
            `Chênh lệch = ${F.toLocaleString("vi-VN")} − ${P.toLocaleString("vi-VN")} = ${disc.toLocaleString("vi-VN")}$.`,
            `i_CP = (${disc} / ${P}) × (360 / ${n}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },
    {
      id: "c_cd_yield",
      chapter: 2,
      clipId: "ch2_03",
      hot: false,
      title: "8. Lợi tức & Tỷ suất sinh lời Chứng chỉ Tiền gửi (CCTG / CD)",
      formula: "Tổng lợi tức = Tiền lãi nhận được + (Giá bán − Giá mua)",
      vars: [
        { sym: "Tiền lãi", desc: "Lãi suất danh nghĩa CCTG × Mệnh giá × (n / 365)" },
        { sym: "Giá bán − Giá mua", desc: "Chênh lệch giá trên thị trường thứ cấp (CCTG là công cụ VÔ DANH dễ chuyển nhượng)" }
      ],
      trap: "Khác với TPKB bán chiết khấu (không trả lãi định kỳ), CCTG có trả lãi danh nghĩa CỘNG thêm phần chênh lệch giá khi bán lại!",
      unit: "triệu đồng",
      workedExample: {
        prompt: "Bạn mua 1 Chứng chỉ tiền gửi giá 100 triệu đồng, trong thời gian nắm giữ nhận được 4,5 triệu tiền lãi, sau đó bán lại trên thị trường thứ cấp với giá 102 triệu đồng. Tính tổng lợi tức thu được.",
        steps: [
          "Chênh lệch giá mua bán = 102 − 100 = +2 triệu đồng.",
          "Tổng lợi tức = Tiền lãi (4,5) + Chênh lệch giá (2) = 6,5 triệu đồng."
        ],
        result: "6,5 triệu đồng"
      },
      generate() {
        const buy = pick([100, 200, 500]);
        const interest = pick([3.5, 4.5, 6.0, 8.5, 12.0]);
        const delta = pick([-1.5, 1.5, 2.0, 3.0, 4.5]);
        const sell = r2(buy + delta);
        const ans = r2(interest + (sell - buy));
        return {
          prompt: `Nhà đầu tư mua Chứng chỉ tiền gửi (CCTG) với giá ${buy} triệu đồng. Trong kỳ nắm giữ nhận được ${interest} triệu đồng tiền lãi, sau đó chuyển nhượng lại với giá ${sell} triệu đồng. Tính Tổng lợi tức nhà đầu tư thu được (triệu đồng).`,
          answer: ans,
          tolerance: 0.02,
          calcLine: `${interest} + (${sell} − ${buy}) = ${ans}`,
          steps: [
            `Chênh lệch giá bán − mua = ${sell} − ${buy} = ${delta >= 0 ? "+" : ""}${delta} triệu đồng.`,
            `Tổng lợi tức = Tiền lãi (${interest}) + Chênh lệch giá (${delta}) = ${ans} triệu đồng.`
          ]
        };
      }
    },
    {
      id: "c_bond_1y",
      chapter: 2,
      clipId: "ch2_05",
      hot: true,
      title: "9. Định giá Trái phiếu còn 1 năm đáo hạn (Giá ⇅ Lợi suất)",
      formula: "P = (F + C) / (1 + r)   với   C = F × lãi suất coupon",
      vars: [
        { sym: "F", desc: "Mệnh giá trái phiếu (nhận lại đủ khi đáo hạn)" },
        { sym: "C", desc: "Tiền lãi coupon cố định hàng năm (bị KHÓA CỨNG)" },
        { sym: "r", desc: "Lãi suất yêu cầu của thị trường hiện tại (dạng thập phân, VD: 12% = 0,12)" }
      ],
      trap: "Kiểm tra nhanh kết quả sau khi bấm máy: Nếu r > coupon ➔ P CHẮC CHẮN < F (bán chiết khấu). Nếu r < coupon ➔ P CHẮC CHẮN > F (bán phụ trội)!",
      unit: "triệu đồng",
      workedExample: {
        prompt: "Trái phiếu mệnh giá 100 triệu, coupon 8%/năm, còn 1 năm đáo hạn. Tính giá hợp lý nếu lãi suất thị trường tăng lên 12%/năm.",
        steps: [
          "Dòng tiền nhận sau 1 năm = 100 gốc + 8 lãi = 108 triệu.",
          "P = 108 / (1 + 0,12) = 108 / 1,12 = 96,43 triệu đồng.",
          "Kiểm chứng ngược: Lời = 108 − 96,43 = 11,57tr; Lợi suất = 11,57 / 96,43 = ĐÚNG 12%!"
        ],
        result: "96,43 triệu đồng"
      },
      generate() {
        const F = 100;
        const cRate = pick([6, 7, 8, 9, 10]);
        let rMkt = pick([4, 5, 6, 10, 11, 12, 14, 15]);
        if (rMkt === cRate) rMkt = cRate + 3;
        const cf = F + cRate;
        const ans = r2(cf / (1 + rMkt / 100));
        return {
          prompt: `Bạn đang giữ trái phiếu mệnh giá 100 triệu đồng, lãi suất coupon cố định ${cRate}%/năm, còn đúng 1 năm nữa đáo hạn. Hiện tại lãi suất thị trường là ${rMkt}%/năm. Hãy tính giá hợp lý của tờ trái phiếu (triệu đồng, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.06,
          calcLine: `(100 + ${cRate}) ÷ (1 + ${(rMkt / 100).toFixed(2)}) = ${ans}`,
          steps: [
            `Tổng tiền chắc chắn thu sau 1 năm = F + C = 100 + ${cRate} = ${cf} triệu đồng.`,
            `Chiết khấu theo lãi suất thị trường r = ${rMkt}%: P = ${cf} / ${(1 + rMkt / 100).toFixed(2)} = ${ans} triệu đồng.`,
            `Kiểm chứng quy luật: r (${rMkt}%) ${rMkt > cRate ? ">" : "<"} coupon (${cRate}%) ➔ Giá TP ${rMkt > cRate ? "GIẢM dưới 100tr" : "TĂNG vượt 100tr"}!`
          ]
        };
      }
    },
    {
      id: "c_bond_multi",
      chapter: 2,
      clipId: "ch2_04",
      hot: true,
      title: "10. Định giá Trái phiếu nhiều năm (2–3 năm đáo hạn)",
      formula: "P = C/(1+r)¹ + C/(1+r)² + ... + (C + F)/(1+r)ⁿ",
      vars: [
        { sym: "C", desc: "Tiền lãi coupon nhận đều cuối mỗi năm (= F × c%)" },
        { sym: "F", desc: "Mệnh giá nhận lại ở năm đáo hạn thứ n" },
        { sym: "r", desc: "Lợi suất đáo hạn / lãi suất chiết khấu thị trường" }
      ],
      trap: "Năm cuối cùng (năm thứ n) nhận CẢ LÃI COUPON LẪN TIỀN GỐC (C + F) — lỗi phổ biến nhất là quên cộng tiền lãi C ở năm cuối!",
      unit: "triệu đồng",
      workedExample: {
        prompt: "Trái phiếu mệnh giá 100 triệu, coupon 10%/năm (C = 10tr), còn đúng 2 năm đáo hạn. Lãi suất thị trường r = 8%/năm. Tính giá trái phiếu.",
        steps: [
          "Năm 1 nhận: 10 / 1,08 = 9,26 triệu.",
          "Năm 2 nhận (lãi + gốc = 110tr): 110 / (1,08)² = 110 / 1,1664 = 94,31 triệu.",
          "Tổng giá P = 9,26 + 94,31 = 103,57 triệu đồng."
        ],
        result: "103,57 triệu đồng"
      },
      generate() {
        const F = 100;
        const c = pick([6, 8, 9, 10]);
        let r = pick([5, 6, 8, 10, 12]);
        if (r === c) r = c + 2;
        const rd = r / 100;
        const pv1 = c / (1 + rd);
        const pv2 = (c + F) / Math.pow(1 + rd, 2);
        const ans = r2(pv1 + pv2);
        return {
          prompt: `Một trái phiếu mệnh giá 100 triệu đồng, trả lãi coupon hàng năm ${c}%/năm, còn đúng 2 năm nữa đáo hạn. Biết lãi suất thị trường hiện là ${r}%/năm. Tính giá hiện tại của trái phiếu (triệu đồng, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.08,
          calcLine: `${c} ÷ ${(1 + rd).toFixed(2)} + ${c + F} ÷ ${(1 + rd).toFixed(2)}² = ${ans}`,
          steps: [
            `Tiền lãi coupon mỗi năm: C = 100 × ${c}% = ${c} triệu.`,
            `Hiện giá dòng tiền năm 1 = ${c} / ${(1 + rd).toFixed(2)} = ${r2(pv1)} triệu.`,
            `Hiện giá dòng tiền năm 2 (gồm lãi + gốc = ${c + F}tr) = ${c + F} / (${(1 + rd).toFixed(2)})² = ${r2(pv2)} triệu.`,
            `Giá trái phiếu P = ${r2(pv1)} + ${r2(pv2)} = ${ans} triệu đồng.`
          ]
        };
      }
    },
    {
      id: "c_bond_ret",
      chapter: 2,
      clipId: "ch2_05",
      hot: true,
      title: "11. Tỷ suất sinh lời nắm giữ Trái phiếu 1 năm (RET)",
      formula: "RET = [C + (P₁ − P₀)] / P₀ = Lợi suất hiện hành + Lãi/lỗ vốn",
      vars: [
        { sym: "C", desc: "Tiền lãi coupon nhận được trong 1 năm nắm giữ" },
        { sym: "P₀", desc: "Giá mua trái phiếu lúc đầu năm" },
        { sym: "P₁", desc: "Giá bán trái phiếu sau 1 năm" }
      ],
      trap: "SIÊU KINH ĐIỂN: Mua trái phiếu lãi coupon 10% nhưng nếu lãi suất thị trường tăng khiến giá bán P₁ sụt mạnh, tỷ suất sinh lời RET hoàn toàn có thể BỊ ÂM (lỗ)!",
      unit: "%",
      workedExample: {
        prompt: "Mua trái phiếu mệnh giá 1.000$, coupon 10% (C = 100$) với giá P₀ = 1.000$. Sau 1 năm nhận lãi rồi bán lại với giá P₁ = 920$. Tính tỷ suất sinh lời RET (%).",
        steps: [
          "Lỗ vốn = P₁ − P₀ = 920 − 1.000 = −80$.",
          "Tổng thu nhập ròng = 100 + (−80) = +20$.",
          "RET = (20 / 1.000) × 100 = 2%."
        ],
        result: "2%"
      },
      generate() {
        const P0 = pick([950, 1000, 1050]);
        const C = pick([60, 80, 90, 100]);
        const delta = pick([-140, -90, -50, 40, 80, 120]);
        const P1 = P0 + delta;
        const ans = r2(((C + (P1 - P0)) / P0) * 100);
        return {
          prompt: `Bạn mua một trái phiếu với giá P₀ = ${P0}$ và nhận tiền lãi coupon C = ${C}$ trong năm. Cuối năm, bạn bán lại trái phiếu với giá P₁ = ${P1}$. Hãy tính Tỷ suất sinh lời thực tế RET (%, có thể âm nếu lỗ, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.05,
          calcLine: `[${C} + (${P1} − ${P0})] ÷ ${P0} × 100 = ${ans}%`,
          steps: [
            `Chênh lệch giá (lãi/lỗ vốn) = P₁ − P₀ = ${P1} − ${P0} = ${delta >= 0 ? "+" : ""}${delta}$.`,
            `Tổng tiền lời/lỗ = C + (P₁ − P₀) = ${C} + (${delta}) = ${C + delta}$.`,
            `RET = (${C + delta} / ${P0}) × 100 = ${ans}%.`
          ]
        };
      }
    },
    {
      id: "c_fx_convert",
      chapter: 2,
      clipId: "ch2_09",
      hot: false,
      title: "12. Quy đổi Tỷ giá Ngoại hối & Ảnh hưởng Xuất Nhập Khẩu",
      formula: "Doanh thu (VND) = Số ngoại tệ × Tỷ giá  |  Chênh lệch = Ngoại tệ × (e₁ − e₀)",
      vars: [
        { sym: "e₀, e₁", desc: "Tỷ giá USD/VND ban đầu và lúc thanh toán" },
        { sym: "Quy tắc nhớ", desc: "USD tăng (VND giảm giá) ➔ Nhà XUẤT KHẨU lời thêm VND, nhà NHẬP KHẨU tốn thêm VND!" }
      ],
      trap: "Chú ý đơn vị đề cho là triệu đồng hay tỷ đồng, và phân biệt người Xuất khẩu (nhận USD bán lấy VND) với người Nhập khẩu (bỏ VND mua USD trả đối tác)!",
      unit: "triệu đồng",
      workedExample: {
        prompt: "Công ty xuất khẩu thu về 100.000 USD. Nếu tỷ giá USD/VND tăng từ 24.500 lên 25.200 đồng/USD, doanh thu quy đổi ra VND tăng thêm bao nhiêu triệu đồng?",
        steps: [
          "Mỗi USD tăng thêm: 25.200 − 24.500 = 700 đồng.",
          "Tổng doanh thu tăng thêm = 100.000 × 700 = 70.000.000 đồng = 70 triệu đồng."
        ],
        result: "70 triệu đồng"
      },
      generate() {
        const usd = pick([50000, 100000, 200000, 250000]);
        const e0 = pick([24000, 24500, 25000]);
        const step = pick([400, 500, 600, 800, 1000]);
        const e1 = e0 + step;
        const ans = r2((usd * step) / 1e6);
        return {
          prompt: `Một doanh nghiệp xuất khẩu Việt Nam chuẩn bị nhận khoản thanh toán ${usd.toLocaleString("vi-VN")} USD. Nếu tỷ giá USD/VND tăng từ ${e0.toLocaleString("vi-VN")} lên ${e1.toLocaleString("vi-VN")} đồng/USD, doanh thu quy đổi sang VND của doanh nghiệp sẽ TĂNG THÊM bao nhiêu triệu đồng?`,
          answer: ans,
          tolerance: 0.1,
          calcLine: `${usd} × (${e1} − ${e0}) ÷ 1.000.000 = ${ans} triệu`,
          steps: [
            `Mức tăng tỷ giá mỗi USD = ${e1.toLocaleString("vi-VN")} − ${e0.toLocaleString("vi-VN")} = ${step.toLocaleString("vi-VN")} đồng.`,
            `Doanh thu VND tăng thêm = ${usd.toLocaleString("vi-VN")} × ${step} = ${(usd * step).toLocaleString("vi-VN")} đồng = ${ans} triệu đồng.`
          ]
        };
      }
    },

    // ================= CHƯƠNG 3 =================
    {
      id: "c_discount_bill",
      chapter: 3,
      clipId: "ch3_08",
      hot: true,
      title: "13. Nghiệp vụ Chiết khấu Hối phiếu / Thương phiếu tại NHTM",
      formula: "Lãi chiết khấu L = F × d × (n / 365)   ➔   Tiền thực nhận = F − L − Phí",
      vars: [
        { sym: "F", desc: "Mệnh giá (số tiền ghi trên hối phiếu/giấy tờ có giá)" },
        { sym: "d", desc: "Lãi suất chiết khấu của ngân hàng (%/năm)" },
        { sym: "n", desc: "Số ngày còn lại từ ngày chiết khấu đến ngày đáo hạn" }
      ],
      trap: "Đọc kỹ đề hỏi 'Số tiền lãi chiết khấu ngân hàng thu' (L) hay 'Số tiền doanh nghiệp THỰC NHẬN' (F − L − Phí) và kiểm tra quy ước 360 hay 365 ngày!",
      unit: "triệu đồng",
      workedExample: {
        prompt: "Doanh nghiệp mang hối phiếu mệnh giá 500 triệu, còn 60 ngày nữa đáo hạn đến NHTM xin chiết khấu với lãi suất 9%/năm (cơ sở 360 ngày), phí dịch vụ 1 triệu. Tính số tiền doanh nghiệp thực nhận.",
        steps: [
          "Lãi chiết khấu L = 500 × 9% × (60 / 360) = 7,5 triệu đồng.",
          "Số tiền thực nhận = 500 − 7,5 − 1 = 491,5 triệu đồng."
        ],
        result: "491,5 triệu đồng"
      },
      generate() {
        const F = pick([200, 400, 500, 600, 800, 1000]);
        const d = pick([6, 8, 9, 10, 12]);
        const n = pick([30, 45, 60, 90, 120]);
        const fee = pick([0, 1, 2]);
        const L = r2(F * (d / 100) * (n / 360));
        const ans = r2(F - L - fee);
        return {
          prompt: `Doanh nghiệp mang một thương phiếu mệnh giá ${F} triệu đồng, còn đúng ${n} ngày nữa đáo hạn đến Ngân hàng Thương mại chiết khấu với lãi suất ${d}%/năm (cơ sở 360 ngày)${fee > 0 ? ` và phí dịch vụ ${fee} triệu đồng` : ", không thu phí"}. Tính số tiền doanh nghiệp THỰC NHẬN (triệu đồng, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.05,
          calcLine: `${F} − [${F} × ${d}% × (${n} ÷ 360)]${fee > 0 ? " − " + fee : ""} = ${ans}`,
          steps: [
            `Tiền lãi chiết khấu ngân hàng khấu trừ ngay: L = ${F} × ${d}% × (${n}/360) = ${L} triệu đồng.`,
            `Số tiền doanh nghiệp thực nhận = ${F} − ${L}${fee > 0 ? " − " + fee : ""} = ${ans} triệu đồng.`
          ]
        };
      }
    },
    {
      id: "c_nim_spread",
      chapter: 3,
      clipId: "ch3_00",
      hot: false,
      title: "14. Thu nhập Lãi thuần (NII) & Tỷ lệ NIM của NHTM",
      formula: "NII = Thu nhập lãi − Chi phí lãi   |   NIM = (NII / Tổng Tài sản sinh lời) × 100%",
      vars: [
        { sym: "Thu nhập lãi", desc: "Tiền lãi thu từ cho vay và đầu tư trái phiếu/chứng khoán" },
        { sym: "Chi phí lãi", desc: "Tiền lãi phải trả cho tiền gửi huy động và phát hành giấy tờ có giá" },
        { sym: "Tài sản sinh lời", desc: "Tổng dư nợ cho vay + chứng khoán đầu tư sinh lời của ngân hàng" }
      ],
      trap: "Nguồn lợi nhuận cốt lõi truyền thống của NHTM đến từ chênh lệch lãi suất (NII). Nhớ nhân 100 để ra đơn vị %!",
      unit: "%",
      workedExample: {
        prompt: "Một NHTM có Thu nhập lãi 18.000 tỷ, Chi phí lãi 11.000 tỷ và Tổng tài sản sinh lời bình quân 200.000 tỷ. Tính tỷ lệ NIM (%).",
        steps: [
          "Thu nhập lãi thuần NII = 18.000 − 11.000 = 7.000 tỷ đồng.",
          "NIM = (7.000 / 200.000) × 100 = 3,5%."
        ],
        result: "3,5%"
      },
      generate() {
        const assets = pick([100000, 150000, 200000, 250000, 400000]);
        const nii = pick([3000, 4500, 6000, 7500, 9000, 12000]);
        const cost = pick([8000, 10000, 12000, 15000]);
        const inc = cost + nii;
        const ans = r2((nii / assets) * 100);
        return {
          prompt: `Một Ngân hàng Thương mại trong năm có tổng Thu nhập lãi đạt ${inc.toLocaleString("vi-VN")} tỷ đồng, Chi phí trả lãi là ${cost.toLocaleString("vi-VN")} tỷ đồng và Tổng tài sản sinh lời bình quân là ${assets.toLocaleString("vi-VN")} tỷ đồng. Tính tỷ lệ thu nhập lãi cận biên NIM (%, làm tròn 2 chữ số).`,
          answer: ans,
          tolerance: 0.03,
          calcLine: `(${inc} − ${cost}) ÷ ${assets} × 100 = ${ans}%`,
          steps: [
            `Thu nhập lãi thuần NII = ${inc.toLocaleString("vi-VN")} − ${cost.toLocaleString("vi-VN")} = ${nii.toLocaleString("vi-VN")} tỷ đồng.`,
            `NIM = (${nii} / ${assets}) × 100 = ${ans}%.`
          ]
        };
      }
    },

    // ================= CHƯƠNG 4 =================
    {
      id: "c_single_vs_system",
      chapter: 4,
      clipId: "ch4_04",
      hot: true,
      title: "15. Tạo tiền: 1 Ngân hàng đơn lẻ vs Hệ thống Giản đơn",
      formula: "1 NH đơn lẻ cho vay tối đa = (1 − rr) × ΔD₀   |   Cả hệ thống: ΔD = (1 / rr) × ΔR",
      vars: [
        { sym: "rr", desc: "Tỷ lệ dự trữ bắt buộc do NHTW quy định (dạng thập phân, VD: 10% = 0,1)" },
        { sym: "ΔR", desc: "Dự trữ tăng thêm ban đầu của hệ thống ngân hàng" }
      ],
      trap: "CỰC HAY BỊ BẪY: Đọc xem đề hỏi 'MỘT ngân hàng đơn lẻ có thể cho vay thêm tối đa bao nhiêu' [= (1 − rr) × Tiền gửi] hay 'TOÀN HỆ THỐNG tạo thêm tối đa bao nhiêu tiền gửi' [= (1 / rr) × ΔR]!",
      unit: "tỷ đồng",
      workedExample: {
        prompt: "Biết rr = 20%, c = 0, e = 0. Khi hệ thống nhận thêm dự trữ ΔR = 100 tỷ đồng: (a) 1 NH đơn lẻ nhận 100 tỷ tiền gửi chỉ cho vay thêm tối đa bao nhiêu? (b) Toàn hệ thống tạo thêm tối đa bao nhiêu tiền gửi?",
        steps: [
          "(a) 1 NH đơn lẻ: giữ lại 20% bắt buộc (= 20 tỷ) ➔ chỉ cho vay tối đa (1 − 0,2) × 100 = 80 tỷ.",
          "(b) Toàn hệ thống giản đơn: ΔD = (1 / 0,2) × 100 = 5 × 100 = 500 tỷ đồng."
        ],
        result: "1 NH: 80 tỷ | Cả hệ thống: 500 tỷ"
      },
      generate() {
        const rrPct = pick([5, 10, 12.5, 20, 25]);
        const dR = pick([40, 50, 80, 100, 150, 200, 250]);
        const askSingle = Math.random() < 0.4;
        if (askSingle) {
          const ans = r2((1 - rrPct / 100) * dR);
          return {
            prompt: `⚠ CHÚ Ý ĐỌC KỸ: Tỷ lệ dự trữ bắt buộc rr = ${rrPct}%. Khi MỘT NGÂN HÀNG THƯƠNG MẠI ĐƠN LẺ nhận thêm ${dR} tỷ đồng tiền gửi mới (và không giữ dự trữ dư thừa), bản thân RIÊNG NGÂN HÀNG ĐÓ có thể cho vay thêm tối đa bao nhiêu tỷ đồng?`,
            answer: ans,
            tolerance: 0.1,
            calcLine: `(1 − ${rrPct / 100}) × ${dR} = ${ans}`,
            steps: [
              `⚠ Đây là câu hỏi về 1 NGÂN HÀNG ĐƠN LẺ (không dùng số nhân 1/rr của cả hệ thống)!`,
              `Ngân hàng phải trích dự trữ bắt buộc = ${rrPct}% × ${dR} = ${r2((rrPct / 100) * dR)} tỷ.`,
              `Số tiền tối đa được cho vay thêm = ${dR} − ${r2((rrPct / 100) * dR)} = ${ans} tỷ đồng.`
            ]
          };
        }
        const mult = r2(100 / rrPct);
        const ans = r2(mult * dR);
        return {
          prompt: `Trong mô hình tạo tiền giản đơn (c = 0, e = 0) với tỷ lệ dự trữ bắt buộc rr = ${rrPct}%. Nếu NHTW bơm thêm ΔR = ${dR} tỷ đồng dự trữ vào hệ thống, TOÀN HỆ THỐNG ngân hàng tạo thêm tối đa bao nhiêu tỷ đồng tiền gửi (ΔD)?`,
          answer: ans,
          tolerance: 0.1,
          calcLine: `(1 ÷ ${rrPct / 100}) × ${dR} = ${mult} × ${dR} = ${ans}`,
          steps: [
            `Số nhân tiền gửi giản đơn = 1 / rr = 1 / ${rrPct / 100} = ${mult}.`,
            `Tổng tiền gửi tạo thêm toàn hệ thống ΔD = ${mult} × ${dR} = ${ans} tỷ đồng.`
          ]
        };
      }
    },
    {
      id: "c_mb_omo",
      chapter: 4,
      clipId: "ch4_02",
      hot: true,
      title: "16. Biến động Tiền cơ sở MB (OMO · Chiết khấu · Rút tiền mặt)",
      formula: "MB = C + R   ➔   ΔMB = Δ(Mua ròng OMO) + Δ(Vay chiết khấu)",
      vars: [
        { sym: "Mua OMO (+)", desc: "NHTW mua trái phiếu ➔ bơm tiền ➔ R tăng (+), MB tăng đúng 1:1" },
        { sym: "Bán OMO (−)", desc: "NHTW bán trái phiếu ➔ hút tiền ➔ R giảm (−), MB giảm đúng 1:1" },
        { sym: "Dân rút tiền mặt", desc: "C tăng đúng bằng R giảm ➔ ΔMB = 0 (KHÔNG ĐỔI!)" }
      ],
      trap: "Bẫy thi huyền thoại: Đề cho đồng thời NHTW mua OMO, NHTM trả nợ chiết khấu VÀ dân rút tiền mặt ra khỏi ngân hàng — nhớ rằng DÂN RÚT TIỀN MẶT làm ΔMB = 0!",
      unit: "tỷ đồng",
      workedExample: {
        prompt: "Trong tháng, NHTW mua 500 tỷ trái phiếu trên OMO, các NHTM trả lại 200 tỷ tiền vay chiết khấu cho NHTW, đồng thời công chúng rút 150 tỷ tiền mặt từ ATM. Tiền cơ sở MB thay đổi ròng bao nhiêu tỷ đồng?",
        steps: [
          "NHTW mua OMO 500 tỷ ➔ MB tăng +500 tỷ.",
          "NHTM trả nợ chiết khấu 200 tỷ ➔ MB giảm −200 tỷ.",
          "Công chúng rút 150 tỷ tiền mặt ➔ C (+150), R (−150) ➔ ΔMB = 0!",
          "Tổng thay đổi ròng ΔMB = +500 − 200 + 0 = +300 tỷ đồng."
        ],
        result: "+300 tỷ đồng"
      },
      generate() {
        const omo = pick([300, 400, 500, 600, 800]);
        const repay = pick([100, 150, 200, 250]);
        const atm = pick([80, 120, 150, 200]);
        const ans = omo - repay;
        return {
          prompt: `Trong kỳ, NHTW MUA ${omo} tỷ đồng trái phiếu trên thị trường mở (OMO), các NHTM TRẢ NỢ ${repay} tỷ đồng khoản vay chiết khấu cho NHTW, đồng thời công chúng RÚT ${atm} tỷ đồng tiền mặt từ các tài khoản ngân hàng. Hỏi Tiền cơ sở (MB) thay đổi ròng bao nhiêu tỷ đồng?`,
          answer: ans,
          tolerance: 0.5,
          calcLine: `+${omo} − ${repay} + 0 = ${ans}`,
          steps: [
            `Mua trái phiếu trên OMO: ΔMB = +${omo} tỷ.`,
            `NHTM trả nợ vay chiết khấu cho NHTW: ΔMB = −${repay} tỷ.`,
            `⚠ BẪY: Công chúng rút ${atm} tỷ tiền mặt làm C (+${atm}) và R (−${atm}) triệt tiêu nhau ➔ ΔMB = 0!`,
            `Kết quả: ΔMB ròng = ${omo} − ${repay} = +${ans} tỷ đồng.`
          ]
        };
      }
    },
    {
      id: "c_m1_real",
      chapter: 4,
      clipId: "ch4_04",
      hot: true,
      title: "17. Số nhân tiền thực tế m1 & Cung tiền M1 (và m2)",
      formula: "m1 = (1 + c) / (rr + e + c)   |   m2 = (1 + c + t + f) / (rr + e + c)   |   ΔM1 = m1 × ΔMB",
      vars: [
        { sym: "rr", desc: "Tỷ lệ dự trữ bắt buộc (DUY NHẤT biến do NHTW ấn định)" },
        { sym: "e", desc: "Tỷ lệ dự trữ dư thừa (do NHTM quyết định)" },
        { sym: "c", desc: "Tỷ lệ tiền mặt / tiền gửi thanh toán (do công chúng quyết định)" },
        { sym: "t, f", desc: "Tỷ lệ tiền gửi có kỳ hạn (t) và quỹ thị trường tiền tệ (f) so với D" }
      ],
      trap: "Mẹo kiểm tra chiều biến động: Hễ rr, e HOẶC c TĂNG ➔ số nhân m1 ĐỀU GIẢM! Và luôn đổi % sang số thập phân (VD: rr = 10% → 0,1) trước khi bấm máy!",
      unit: "lần / tỷ đồng",
      workedExample: {
        prompt: "Cho rr = 10%, e = 0%, c = 0,4 và tiền cơ sở MB tăng thêm ΔMB = 100 tỷ qua OMO. Tính số nhân m1 và mức tăng cung tiền ΔM1.",
        steps: [
          "m1 = (1 + 0,4) / (0,1 + 0 + 0,4) = 1,4 / 0,5 = 2,8.",
          "ΔM1 = m1 × ΔMB = 2,8 × 100 = 280 tỷ đồng."
        ],
        result: "m1 = 2,8 | ΔM1 = 280 tỷ đồng"
      },
      generate() {
        const rr = pick([0.05, 0.1, 0.15, 0.2]);
        const e = pick([0, 0.05, 0.1]);
        const c = pick([0.2, 0.3, 0.4, 0.5]);
        const m1 = r2((1 + c) / (rr + e + c));
        const askM2 = Math.random() < 0.35;
        if (askM2) {
          const t = pick([0.5, 0.8, 1.0, 1.2]);
          const f = pick([0.1, 0.2, 0.3]);
          const m2 = r2((1 + c + t + f) / (rr + e + c));
          return {
            prompt: `Cho rr = ${Math.round(rr * 100)}%, e = ${Math.round(e * 100)}%, c = ${c}, tỷ lệ tiền gửi tiết kiệm t = ${t} và quỹ thị trường tiền tệ f = ${f}. Hãy tính số nhân tiền mở rộng m2 (làm tròn 2 chữ số).`,
            answer: m2,
            tolerance: 0.03,
            calcLine: `(1 + ${c} + ${t} + ${f}) ÷ (${rr} + ${e} + ${c}) = ${m2}`,
            steps: [
              `Áp dụng: m2 = (1 + c + t + f) / (rr + e + c).`,
              `Tử số = 1 + ${c} + ${t} + ${f} = ${r2(1 + c + t + f)}.`,
              `Mẫu số = ${rr} + ${e} + ${c} = ${r2(rr + e + c)}.`,
              `Kết quả: m2 = ${r2(1 + c + t + f)} / ${r2(rr + e + c)} = ${m2}.`
            ]
          };
        }
        const askDeltaM = Math.random() < 0.5;
        if (askDeltaM) {
          const dMB = pick([50, 100, 200]);
          const exactM1 = (1 + c) / (rr + e + c);
          const ans = r2(exactM1 * dMB);
          return {
            prompt: `Cho rr = ${Math.round(rr * 100)}%, e = ${Math.round(e * 100)}%, c = ${c}. Nếu NHTW mua ${dMB} tỷ đồng trái phiếu trên OMO (ΔMB = ${dMB} tỷ), cung tiền M1 sẽ tăng thêm bao nhiêu tỷ đồng (làm tròn 2 chữ số)?`,
            answer: ans,
            tolerance: 0.5,
            calcLine: `m1 = (1 + ${c}) ÷ (${rr} + ${e} + ${c}) = ${m1}  ➔  ΔM1 = ${m1} × ${dMB} = ${ans}`,
            steps: [
              `Bước 1: m1 = (1 + ${c}) / (${rr} + ${e} + ${c}) = ${r2(1 + c)} / ${r2(rr + e + c)} ≈ ${m1}.`,
              `Bước 2: ΔM1 = m1 × ΔMB = ${r2(exactM1 * dMB)} tỷ đồng.`
            ]
          };
        }
        return {
          prompt: `Cho tỷ lệ dự trữ bắt buộc rr = ${Math.round(rr * 100)}%, tỷ lệ dự trữ dư thừa e = ${Math.round(e * 100)}% và tỷ lệ tiền mặt c = ${c}. Hãy tính số nhân tiền thực tế m1 (làm tròn 2 chữ số).`,
          answer: m1,
          tolerance: 0.03,
          calcLine: `(1 + ${c}) ÷ (${rr} + ${e} + ${c}) = ${m1}`,
          steps: [
            `Áp dụng công thức: m1 = (1 + c) / (rr + e + c).`,
            `Thay số: m1 = (1 + ${c}) / (${rr} + ${e} + ${c}) = ${r2(1 + c)} / ${r2(rr + e + c)} = ${m1}.`
          ]
        };
      }
    },
    {
      id: "c_fisher",
      chapter: 4,
      clipId: "ch4_05",
      hot: true,
      title: "18. Phương trình Trao đổi Fisher (M × V = P × Y)",
      formula: "M × V = P × Y   ➔   V = (P × Y) / M   |   %ΔP ≈ %ΔM + %ΔV − %ΔY",
      vars: [
        { sym: "M", desc: "Lượng cung tiền trong nền kinh tế" },
        { sym: "V", desc: "Tốc độ lưu thông tiền tệ (số vòng/năm — Fisher giả định ổn định ngắn hạn)" },
        { sym: "P × Y", desc: "Tổng thu nhập / GDP danh nghĩa (Mức giá P × Sản lượng thực Y)" }
      ],
      trap: "Theo Fisher cổ điển, V cố định và Y ở mức toàn dụng trong ngắn hạn ➔ Nếu cung tiền M tăng 10% thì mức giá P (lạm phát) cũng tăng ĐÚNG 10%!",
      unit: "vòng/năm hoặc %",
      workedExample: {
        prompt: "GDP danh nghĩa P × Y = 4.000 tỷ đồng và cung tiền M = 1.000 tỷ đồng. Tính tốc độ lưu thông tiền tệ V.",
        steps: [
          "Từ M × V = P × Y ➔ V = (P × Y) / M.",
          "V = 4.000 / 1.000 = 4 vòng/năm."
        ],
        result: "4 vòng/năm"
      },
      generate() {
        const askInfl = Math.random() < 0.45;
        if (askInfl) {
          const dM = pick([6, 8, 10, 12, 15]);
          const dY = pick([2, 3, 4, 5, 6]);
          const ans = dM - dY;
          return {
            prompt: `Theo phương trình trao đổi Fisher (giả định tốc độ lưu thông V không đổi: %ΔV = 0%), nếu cung tiền M tăng ${dM}%/năm và sản lượng thực Y tăng ${dY}%/năm thì tỷ lệ lạm phát (%ΔP) ước tính là bao nhiêu %?`,
            answer: ans,
            tolerance: 0.05,
            calcLine: `%ΔP = %ΔM + %ΔV − %ΔY = ${dM} + 0 − ${dY} = ${ans}%`,
            steps: [
              `Từ M × V = P × Y lấy dạng tốc độ tăng: %ΔM + %ΔV ≈ %ΔP + %ΔY.`,
              `Suy ra: %ΔP = %ΔM + %ΔV − %ΔY = ${dM}% + 0% − ${dY}% = ${ans}%.`
            ]
          };
        }
        const M = pick([400, 500, 800, 1000, 1200, 2000]);
        const V = pick([2.5, 3, 4, 5, 6]);
        const PY = M * V;
        return {
          prompt: `Theo phương trình trao đổi Fisher (M × V = P × Y), biết tổng GDP danh nghĩa P × Y = ${PY.toLocaleString("vi-VN")} tỷ đồng và lượng cung tiền M = ${M.toLocaleString("vi-VN")} tỷ đồng. Tính tốc độ lưu thông tiền tệ V (vòng/năm).`,
          answer: V,
          tolerance: 0.02,
          calcLine: `V = ${PY} ÷ ${M} = ${V}`,
          steps: [
            `Rút V từ phương trình M × V = P × Y ➔ V = (P × Y) / M.`,
            `V = ${PY.toLocaleString("vi-VN")} / ${M.toLocaleString("vi-VN")} = ${V} vòng/năm.`
          ]
        };
      }
    }
  
    ,
    // ================= BỔ SUNG CHƯƠNG 3, 5 & 6 =================
    {
      id: "c_car_basel",
      chapter: 3,
      clipId: "ch3_08",
      hot: true,
      title: "19. Tỷ lệ An toàn Vốn tối thiểu (CAR — Basel II / TT41)",
      formula: "CAR = (Vốn cấp 1 + Vốn cấp 2) / Tổng Tài sản Có rủi ro (RWA) × 100%",
      vars: [
        { sym: "Vốn cấp 1 + Cấp 2", desc: "Tổng Vốn tự có của NHTM (vốn điều lệ, quỹ dự trữ, trái phiếu thứ cấp đủ chuẩn...)" },
        { sym: "RWA", desc: "Tổng Tài sản Có đã quy đổi theo trọng số rủi ro (Risk-Weighted Assets)" }
      ],
      trap: "Mức tối thiểu chuẩn Basel II & Thông tư 41/NHNN là CAR ≥ 8%! Đừng chia cho Tổng Tài sản thô chưa quy đổi rủi ro!",
      unit: "%",
      workedExample: {
        prompt: "NHTM có Vốn cấp 1 = 16.000 tỷ, Vốn cấp 2 = 4.000 tỷ, RWA = 200.000 tỷ. Tính CAR (%).",
        steps: ["Vốn tự có = 16.000 + 4.000 = 20.000 tỷ.", "CAR = (20.000 / 200.000) × 100% = 10,0% (≥ 8%, đạt chuẩn)."],
        result: "10,0%"
      },
      generate() {
        const c1 = pick([12000, 15000, 18000, 20000, 24000]);
        const c2 = pick([3000, 4000, 5000, 6000]);
        const rwa = pick([160000, 200000, 250000, 300000]);
        const ans = r2(((c1 + c2) / rwa) * 100);
        return {
          prompt: `Một NHTM có Vốn cấp 1 = ${c1.toLocaleString("vi-VN")} tỷ, Vốn cấp 2 = ${c2.toLocaleString("vi-VN")} tỷ và Tổng Tài sản Có quy đổi rủi ro (RWA) = ${rwa.toLocaleString("vi-VN")} tỷ đồng. Tính tỷ lệ an toàn vốn CAR (%).`,
          answer: ans, tolerance: 0.05,
          calcLine: `(${c1} + ${c2}) ÷ ${rwa} × 100 = ${ans}%`,
          steps: [`Vốn tự có = ${c1} + ${c2} = ${c1 + c2} tỷ.`, `CAR = (${c1 + c2} / ${rwa}) × 100% = ${ans}%.`]
        };
      }
    },
    {
      id: "c_fintech_budget",
      chapter: 5,
      clipId: "ch5_02",
      hot: false,
      title: "20. Phân bổ Ngân sách & Tỷ trọng trên Ứng dụng Tài chính (Ch.5)",
      formula: "Số tiền mục = Thu nhập × Tỷ trọng  |  Còn lại = Thu nhập − Tổng đã phân bổ",
      vars: [
        { sym: "Thu nhập", desc: "Tổng thu nhập ròng hàng tháng trên ứng dụng quản lý tài chính cá nhân" },
        { sym: "Tỷ trọng", desc: "Tỷ lệ % phân bổ cho từng nhóm chi tiêu / tiết kiệm (VD: 50/30/20)" }
      ],
      trap: "Đọc kỹ đề hỏi 'Số tiền một mục' hay 'Số tiền CÒN LẠI sau khi trừ các khoản đã phân bổ'!",
      unit: "triệu đồng",
      workedExample: {
        prompt: "Thu nhập 25 triệu/tháng; chi thiết yếu 52%, mong muốn 28%. Tính số tiền còn lại để tiết kiệm/đầu tư.",
        steps: ["Tỷ trọng còn lại = 100% − (52% + 28%) = 20%.", "Số tiền còn lại = 25 × 20% = 5,0 triệu đồng."],
        result: "5,0 triệu đồng"
      },
      generate() {
        const inc = pick([15, 20, 25, 30, 40]);
        const p1 = pick([45, 50, 55]);
        const p2 = pick([20, 25, 30]);
        const remP = 100 - p1 - p2;
        const ans = r2(inc * remP / 100);
        return {
          prompt: `Trên ứng dụng tài chính cá nhân, bạn có thu nhập ${inc} triệu đồng/tháng, phân bổ ${p1}% cho nhu cầu thiết yếu và ${p2}% cho chi tiêu linh hoạt. Hỏi số tiền còn lại cho tiết kiệm & đầu tư là bao nhiêu (triệu đồng)?`,
          answer: ans, tolerance: 0.05,
          calcLine: `${inc} × (100% − ${p1}% − ${p2}%) = ${ans}`,
          steps: [`Tỷ trọng còn lại = 100% − ${p1}% − ${p2}% = ${remP}%.`, `Số tiền còn lại = ${inc} × ${remP}% = ${ans} triệu đồng.`]
        };
      }
    },
    {
      id: "c_bigdata_vol",
      chapter: 6,
      clipId: "ch6_01",
      hot: true,
      title: "21. Tốc độ (Velocity) & Khối lượng Dữ liệu (Volume — Ch.6 Big Data)",
      formula: "Tốc độ = Số bản ghi / Thời gian  |  Khối lượng (MB) = (Số bản ghi × kB/bản ghi) / 1.000",
      vars: [
        { sym: "Số bản ghi", desc: "Tổng số giao dịch / bản ghi dữ liệu được hệ thống ngân hàng xử lý" },
        { sym: "1 MB = 1.000 kB", desc: "Quy ước hệ thập phân tiêu chuẩn dùng trong bài tập Big Data" }
      ],
      trap: "Luôn đổi đúng đơn vị giây/phút và dùng quy ước thập phân 1 MB = 1.000 kB (không quên chia 1.000 khi đổi từ kB sang MB)!",
      unit: "MB",
      workedExample: {
        prompt: "Hệ thống thanh toán xử lý 1.500 bản ghi/giây trong 200 giây, mỗi bản ghi 2 kB. Tính tổng dung lượng dữ liệu (MB).",
        steps: ["Tổng bản ghi = 1.500 × 200 = 300.000 bản ghi.", "Dung lượng = 300.000 × 2 kB = 600.000 kB = 600 MB."],
        result: "600 MB"
      },
      generate() {
        const rate = pick([800, 1000, 1200, 1500, 2000, 2500]);
        const sec = pick([60, 100, 120, 200, 300]);
        const kb = pick([2, 4, 5, 8]);
        const ans = r2((rate * sec * kb) / 1000);
        return {
          prompt: `Một cổng thanh toán ngân hàng xử lý trung bình ${rate.toLocaleString("vi-VN")} bản ghi/giây liên tục trong ${sec} giây, mỗi bản ghi có kích thước ${kb} kB. Tính tổng khối lượng dữ liệu phát sinh theo quy ước thập phân 1 MB = 1.000 kB (đơn vị: MB).`,
          answer: ans, tolerance: 0.5,
          calcLine: `(${rate} × ${sec} × ${kb}) ÷ 1.000 = ${ans} MB`,
          steps: [`Tổng bản ghi = ${rate} × ${sec} = ${(rate * sec).toLocaleString("vi-VN")}.`, `Khối lượng = ${(rate * sec * kb).toLocaleString("vi-VN")} kB = ${ans} MB.`]
        };
      }
    }

  ];

  // ============================================================================
  // 36 CÂU TRẮC NGHIỆM CHỈ TÍNH TOÁN (2 CÂU / CÔNG THỨC — TỪ CƠ BẢN ĐẾN BẪY THI)
  // ============================================================================
  window.TTNH_CALC_MCQS = [
    // Formula 1: Net Worth
    {
      id: "calc_q01", chapter: 1, clipId: "ch1_00", formulaId: "c_networth",
      formulaHint: "Tài sản thuần = Tổng Tài sản − Tổng Nợ phải trả",
      section: "Công thức 1 · Tài sản thuần (Net Worth)", difficulty: "Cơ bản",
      question: "Chị Lan sở hữu căn hộ trị giá 2,6 tỷ đồng, tiền gửi ngân hàng 400 triệu đồng, cổ phiếu 300 triệu đồng và đang vay mua nhà 1,1 tỷ đồng. Giá trị Tài sản thuần của chị Lan là bao nhiêu?",
      options: ["0,4 tỷ đồng", "2,2 tỷ đồng", "3,3 tỷ đồng", "4,4 tỷ đồng"],
      answer: 1,
      explanation: "Đổi về tỷ đồng: Tổng Tài sản = 2,6 + 0,4 + 0,3 = 3,3 tỷ đồng. Trừ khoản nợ vay 1,1 tỷ ➔ Tài sản thuần = 3,3 − 1,1 = 2,2 tỷ đồng."
    },
    {
      id: "calc_q02", chapter: 1, clipId: "ch1_00", formulaId: "c_networth",
      formulaHint: "Của cải = Tài sản thuần = Tổng Tài sản − Nợ; Tiền chỉ gồm tài sản thanh toán ngay!",
      section: "Công thức 1 · Phân biệt Tiền vs Của cải", difficulty: "Vận dụng / Bẫy thi",
      question: "Anh Minh có 50 triệu tiền mặt, 150 triệu trong tài khoản thanh toán, 1 chiếc xe 600 triệu, 1 mảnh đất 2 tỷ và khoản nợ vay 800 triệu. Lượng 'Tiền' và lượng 'Của cải' (Tài sản thuần) của anh Minh lần lượt là:",
      options: ["200 triệu và 2,0 tỷ đồng", "50 triệu và 2,8 tỷ đồng", "200 triệu và 2,8 tỷ đồng", "800 triệu và 2,0 tỷ đồng"],
      answer: 0,
      explanation: "Tiền (dùng ngay để thanh toán) = 50tr tiền mặt + 150tr tài khoản thanh toán = 200 triệu (0,2 tỷ). Tổng Tài sản = 0,2 + 0,6 + 2,0 = 2,8 tỷ ➔ Của cải (Tài sản thuần) = 2,8 − 0,8 = 2,0 tỷ đồng."
    },
    // Formula 2: Barter pairs
    {
      id: "calc_q03", chapter: 1, clipId: "ch1_01", formulaId: "c_barter_pairs",
      formulaHint: "Số cặp giá khi không có tiền = N × (N − 1) / 2",
      section: "Công thức 2 · Số cặp tỷ giá trao đổi", difficulty: "Cơ bản",
      question: "Một thị trấn nhỏ chỉ sản xuất 50 loại hàng hóa khác nhau và trao đổi trực tiếp hàng đổi hàng (chưa có tiền tệ). Cần bao nhiêu cặp tỷ giá trao đổi để định giá mọi hàng hóa?",
      options: ["50 cặp giá", "1.225 cặp giá", "2.450 cặp giá", "2.500 cặp giá"],
      answer: 1,
      explanation: "Áp dụng N(N − 1)/2 = 50 × 49 / 2 = 1.225 cặp giá."
    },
    {
      id: "calc_q04", chapter: 1, clipId: "ch1_01", formulaId: "c_barter_pairs",
      formulaHint: "Không có tiền: N(N−1)/2; Có tiền: N ➔ Tiết kiệm = N(N−1)/2 − N",
      section: "Công thức 2 · Tiết kiệm mức giá nhờ tiền tệ", difficulty: "Trung bình",
      question: "Một nền kinh tế có 200 loại hàng hóa. Khi đưa tiền tệ vào làm đơn vị đo lường giá trị, nền kinh tế GIẢM BỚT được bao nhiêu mức giá phải niêm yết so với nền kinh tế hàng đổi hàng?",
      options: ["19.900 mức giá", "19.700 mức giá", "39.800 mức giá", "200 mức giá"],
      answer: 1,
      explanation: "Không có tiền cần: 200 × 199 / 2 = 19.900 cặp giá. Có tiền chỉ cần 200 mức giá ➔ Số mức giá giảm bớt được = 19.900 − 200 = 19.700 mức giá!"
    },
    // Formula 3: Money Supply
    {
      id: "calc_q05", chapter: 1, clipId: "ch1_06", formulaId: "c_money_supply",
      formulaHint: "M1 = C + D   |   M2 = M1 + T + MMF   (Chú ý: KHÔNG cộng R vào M1/M2!)",
      section: "Công thức 3 · Tính khối cung tiền M1, M2", difficulty: "Trung bình",
      question: "Cho số liệu (tỷ đồng): Tiền mặt ngoài NH C = 400; Dự trữ ngân hàng R = 250; Tiền gửi không kỳ hạn D = 900; Tiền gửi tiết kiệm có kỳ hạn T = 1.500; Quỹ thị trường tiền tệ MMF = 200. Khối cung tiền M1 và M2 lần lượt là:",
      options: ["1.300 tỷ và 3.000 tỷ", "1.550 tỷ và 3.250 tỷ", "1.300 tỷ và 2.800 tỷ", "650 tỷ và 3.000 tỷ"],
      answer: 0,
      explanation: "R = 250 thuộc MB, không tính vào M1/M2. Do đó: M1 = C + D = 400 + 900 = 1.300 tỷ; M2 = M1 + T + MMF = 1.300 + 1.500 + 200 = 3.000 tỷ đồng."
    },
    {
      id: "calc_q06", chapter: 1, clipId: "ch1_06", formulaId: "c_money_supply",
      formulaHint: "Rút ATM: C↑, D↓ (M1 không đổi) | Gửi tiết kiệm từ TK thanh toán: D↓, T↑ (M1↓, M2 không đổi)",
      section: "Công thức 3 · Bẫy dịch chuyển M1, M2", difficulty: "Vận dụng / Bẫy thi",
      question: "Ban đầu M1 = 1.000 tỷ và M2 = 2.500 tỷ. Người dân thực hiện 2 giao dịch: rút 20 tỷ tiền mặt từ ATM và chuyển 50 tỷ từ tài khoản thanh toán sang sổ tiết kiệm kỳ hạn 6 tháng. Giá trị mới của M1 và M2 lần lượt là:",
      options: ["930 tỷ và 2.500 tỷ", "950 tỷ và 2.500 tỷ", "950 tỷ và 2.550 tỷ", "1.000 tỷ và 2.500 tỷ"],
      answer: 1,
      explanation: "Rút 20 tỷ ATM: C (+20), D (−20) ➔ M1 không đổi. Chuyển 50 tỷ sang tiết kiệm: D (−50) làm M1 giảm còn 1.000 − 50 = 950 tỷ; đồng thời T (+50) bù vào nên M2 giữ nguyên 2.500 tỷ!"
    },
    // Formula 4: T-Bill Hold
    {
      id: "calc_q07", chapter: 2, clipId: "ch2_02", formulaId: "c_tbill_hold",
      formulaHint: "i = [(F − P) / P] × (360 / n)",
      section: "Công thức 4 · Tín phiếu Kho bạc đáo hạn (360 ngày)", difficulty: "Cơ bản",
      question: "Một Tín phiếu Kho bạc mệnh giá F = 10.000$, kỳ hạn 90 ngày, bán chiết khấu với giá P = 9.850$. Nếu nắm giữ đến đáo hạn, lãi suất hàng năm theo cơ sở 360 ngày là bao nhiêu?",
      options: ["6,00%/năm", "6,09%/năm", "1,52%/năm", "6,18%/năm"],
      answer: 1,
      explanation: "i = [(10.000 − 9.850) / 9.850] × (360 / 90) × 100 = (150 / 9.850) × 4 × 100 = 6,09%/năm."
    },
    {
      id: "calc_q08", chapter: 2, clipId: "ch2_02", formulaId: "c_tbill_hold",
      formulaHint: "Y = [(F − P) / P] × (365 / n)",
      section: "Công thức 4 · TPKB cơ sở 365 ngày", difficulty: "Trung bình",
      question: "TPKB kỳ hạn 182 ngày có mệnh giá F = 10.000$ và được nhà đầu tư mua với giá P = 9.750$ rồi giữ đến ngày đáo hạn. Lợi suất đầu tư hàng năm theo cơ sở 365 ngày xấp xỉ:",
      options: ["5,01%/năm", "5,14%/năm", "2,56%/năm", "4,95%/năm"],
      answer: 1,
      explanation: "Y = [(10.000 − 9.750) / 9.750] × (365 / 182) × 100 = (250 / 9.750) × 2,0055 × 100 ≈ 5,14%/năm."
    },
    // Formula 5: T-Bill Secondary Sale
    {
      id: "calc_q09", chapter: 2, clipId: "ch2_02", formulaId: "c_tbill_sell",
      formulaHint: "Y = [(SP − PP) / PP] × (365 / n thực nắm) — KHÔNG dùng F và kỳ hạn gốc!",
      section: "Công thức 5 · TPKB bán trước đáo hạn", difficulty: "Vận dụng / Bẫy thi",
      question: "Nhà đầu tư mua TPKB kỳ hạn gốc 182 ngày (mệnh giá 10.000$) với giá PP = 9.800$, sau đúng 45 ngày bán lại trên thị trường thứ cấp với giá SP = 9.860$. Lợi suất đầu tư hàng năm Y (cơ sở 365 ngày) là:",
      options: ["4,97%/năm", "4,09%/năm", "16,55%/năm", "1,23%/năm"],
      answer: 0,
      explanation: "Dùng SP = 9.860 và n thực nắm = 45 ngày: Y = [(9.860 − 9.800) / 9.800] × (365 / 45) × 100 = (60 / 9.800) × 8,111 × 100 ≈ 4,97%/năm."
    },
    {
      id: "calc_q10", chapter: 2, clipId: "ch2_02", formulaId: "c_tbill_sell",
      formulaHint: "Y = [(SP − PP) / PP] × (365 / n thực nắm)",
      section: "Công thức 5 · TPKB bán thứ cấp (bẫy 91 ngày)", difficulty: "Vận dụng / Bẫy thi",
      question: "Mua TPKB kỳ hạn gốc 91 ngày (mệnh giá 10.000$) với giá PP = 9.900$. Sau 30 ngày nắm giữ, bán lại với giá SP = 9.940$. Lợi suất hàng năm Y theo cơ sở 365 ngày bằng:",
      options: ["4,92%/năm", "4,05%/năm", "1,62%/năm", "12,29%/năm"],
      answer: 0,
      explanation: "Bỏ qua mệnh giá 10.000$ và kỳ hạn 91 ngày. Y = (9.940 − 9.900) / 9.900 × (365 / 30) × 100 = (40 / 9.900) × 12,1667 × 100 ≈ 4,92%/năm."
    },
    // Formula 6: Repo
    {
      id: "calc_q11", chapter: 2, clipId: "ch2_03", formulaId: "c_repo",
      formulaHint: "i_Repo = [(P_bán lại − P_mua) / P_mua] × (360 / n)",
      section: "Công thức 6 · Lợi suất Hợp đồng Repo", difficulty: "Cơ bản",
      question: "Trong hợp đồng Repo 15 ngày, nhà đầu tư mua chứng khoán với giá 998.000$ và cam kết bán lại với giá 1.000.000$. Lợi suất Repo hàng năm theo cơ sở 360 ngày là:",
      options: ["4,80%/năm", "4,81%/năm", "2,40%/năm", "0,20%/năm"],
      answer: 1,
      explanation: "i_Repo = [(1.000.000 − 998.000) / 998.000] × (360 / 15) × 100 = (2.000 / 998.000) × 24 × 100 = 4,81%/năm."
    },
    {
      id: "calc_q12", chapter: 2, clipId: "ch2_03", formulaId: "c_repo",
      formulaHint: "i_Repo = [(P_bán lại − P_mua) / P_mua] × (360 / n)",
      section: "Công thức 6 · Lợi suất Repo 30 ngày", difficulty: "Trung bình",
      question: "Một ngân hàng mua trái phiếu theo hợp đồng Repo kỳ hạn 30 ngày với giá 996.000$ và thỏa thuận bán lại với giá 1.000.000$. Lợi suất Repo (cơ sở 360 ngày) đạt:",
      options: ["4,82%/năm", "4,80%/năm", "0,40%/năm", "6,02%/năm"],
      answer: 0,
      explanation: "i_Repo = (4.000 / 996.000) × (360 / 30) × 100 = (4.000 / 996.000) × 12 × 100 ≈ 4,82%/năm."
    },
    // Formula 7: Commercial Paper
    {
      id: "calc_q13", chapter: 2, clipId: "ch2_03", formulaId: "c_cp",
      formulaHint: "i_CP = [(F − P) / P] × (360 / n)",
      section: "Công thức 7 · Lợi suất Thương phiếu", difficulty: "Cơ bản",
      question: "Một thương phiếu mệnh giá 1.000.000$, kỳ hạn 60 ngày được bán chiết khấu ở mức giá 990.000$. Lợi suất hàng năm của thương phiếu (cơ sở 360 ngày) là:",
      options: ["6,00%/năm", "6,06%/năm", "1,01%/năm", "5,94%/năm"],
      answer: 1,
      explanation: "i_CP = [(1.000.000 − 990.000) / 990.000] × (360 / 60) × 100 = (10.000 / 990.000) × 6 × 100 ≈ 6,06%/năm."
    },
    {
      id: "calc_q14", chapter: 2, clipId: "ch2_03", formulaId: "c_cp",
      formulaHint: "i_CP = [(F − P) / P] × (360 / n)",
      section: "Công thức 7 · Thương phiếu 90 ngày", difficulty: "Trung bình",
      question: "Doanh nghiệp phát hành thương phiếu mệnh giá 500.000$, kỳ hạn 90 ngày với giá bán 492.000$. Lợi suất năm theo quy ước 360 ngày là:",
      options: ["6,40%/năm", "6,50%/năm", "1,63%/năm", "7,20%/năm"],
      answer: 1,
      explanation: "Chênh lệch = 500.000 − 492.000 = 8.000$. i_CP = (8.000 / 492.000) × (360 / 90) × 100 = (8.000 / 492.000) × 4 × 100 ≈ 6,50%/năm."
    },
    // Formula 8: CD Yield
    {
      id: "calc_q15", chapter: 2, clipId: "ch2_03", formulaId: "c_cd_yield",
      formulaHint: "Tổng lợi tức = Tiền lãi nhận được + (Giá bán − Giá mua)",
      section: "Công thức 8 · Tổng lợi tức Chứng chỉ Tiền gửi", difficulty: "Cơ bản",
      question: "Bạn mua 1 Chứng chỉ tiền gửi (CCTG) giá 200 triệu đồng. Sau khi nhận 7 triệu tiền lãi, bạn chuyển nhượng lại CCTG này trên thị trường thứ cấp với giá 203 triệu đồng. Tổng lợi tức của bạn là:",
      options: ["7 triệu đồng", "3 triệu đồng", "10 triệu đồng", "4 triệu đồng"],
      answer: 2,
      explanation: "Tổng lợi tức CCTG = Tiền lãi (7tr) + Chênh lệch giá bán − mua (203 − 200 = +3tr) = 10 triệu đồng."
    },
    {
      id: "calc_q16", chapter: 2, clipId: "ch2_03", formulaId: "c_cd_yield",
      formulaHint: "Tổng lợi tức = Tiền lãi + (Giá bán − Giá mua) — chú ý nếu giá bán < giá mua thì bị lỗ giá!",
      section: "Công thức 8 · CCTG khi bán giảm giá", difficulty: "Trung bình",
      question: "Nhà đầu tư mua CCTG giá 100 triệu đồng, nhận được 6 triệu đồng tiền lãi. Do cần tiền gấp khi lãi suất thị trường tăng, người này bán lại CCTG với giá 98 triệu đồng. Tổng lợi tức ròng thu được là:",
      options: ["8 triệu đồng", "6 triệu đồng", "4 triệu đồng", "−2 triệu đồng"],
      answer: 2,
      explanation: "Chênh lệch giá = 98 − 100 = −2 triệu đồng. Tổng lợi tức = 6 + (−2) = 4 triệu đồng."
    },
    // Formula 9: 1-Year Bond Price
    {
      id: "calc_q17", chapter: 2, clipId: "ch2_05", formulaId: "c_bond_1y",
      formulaHint: "P = (F + C) / (1 + r)",
      section: "Công thức 9 · Định giá Trái phiếu (Lãi suất tăng)", difficulty: "Cơ bản",
      question: "Một tờ trái phiếu mệnh giá 100 triệu, lãi suất coupon khóa cứng 8%/năm, còn đúng 1 năm đáo hạn. Khi lãi suất thị trường tăng vọt lên 12%/năm, giá hợp lý của tờ trái phiếu là:",
      options: ["108,00 triệu đồng", "100,00 triệu đồng", "96,43 triệu đồng", "92,00 triệu đồng"],
      answer: 2,
      explanation: "Sau 1 năm nhận chắc chắn 100 + 8 = 108 triệu. Chiết khấu theo lãi suất mới 12%: P = 108 / 1,12 = 96,43 triệu đồng (lãi suất tăng ➔ giá giảm!)."
    },
    {
      id: "calc_q18", chapter: 2, clipId: "ch2_05", formulaId: "c_bond_1y",
      formulaHint: "P = (F + C) / (1 + r)",
      section: "Công thức 9 · Định giá Trái phiếu (Lãi suất giảm)", difficulty: "Trung bình",
      question: "Vẫn tờ trái phiếu mệnh giá 100 triệu, coupon 8%/năm, còn 1 năm đáo hạn. Nếu lãi suất thị trường giảm xuống chỉ còn 5%/năm thì giá thị trường hợp lý của tờ trái phiếu tăng lên bao nhiêu?",
      options: ["102,86 triệu đồng", "103,00 triệu đồng", "95,24 triệu đồng", "108,00 triệu đồng"],
      answer: 0,
      explanation: "P = (100 + 8) / (1 + 0,05) = 108 / 1,05 = 102,86 triệu đồng (lãi suất giảm ➔ giá trái phiếu cũ tăng vượt mệnh giá!)."
    },
    // Formula 10: Multi-year Bond Price
    {
      id: "calc_q19", chapter: 2, clipId: "ch2_04", formulaId: "c_bond_multi",
      formulaHint: "P = C/(1+r) + (C + F)/(1+r)²",
      section: "Công thức 10 · Định giá Trái phiếu 2 năm", difficulty: "Trung bình",
      question: "Trái phiếu mệnh giá 100 triệu, trả lãi coupon 10%/năm (C = 10tr), còn 2 năm nữa đáo hạn. Với lãi suất chiết khấu thị trường r = 10%/năm, giá trái phiếu bằng bao nhiêu?",
      options: ["90,91 triệu đồng", "100,00 triệu đồng", "110,00 triệu đồng", "120,00 triệu đồng"],
      answer: 1,
      explanation: "Quy tắc vàng: Hễ lãi suất thị trường r BẰNG ĐÚNG lãi suất coupon (10% = 10%) thì giá trái phiếu luôn bằng đúng mệnh giá = 100 triệu! Kiểm chứng: 10/1,1 + 110/1,21 = 9,09 + 90,91 = 100,00 triệu."
    },
    {
      id: "calc_q20", chapter: 2, clipId: "ch2_04", formulaId: "c_bond_multi",
      formulaHint: "P = C/(1+r) + (C + F)/(1+r)² — nhớ năm 2 cộng cả lãi C lẫn gốc F!",
      section: "Công thức 10 · Định giá Trái phiếu 2 năm (r > c)", difficulty: "Vận dụng / Bẫy thi",
      question: "Trái phiếu mệnh giá 100 triệu, coupon 6%/năm, còn đúng 2 năm đáo hạn. Nếu lãi suất thị trường là 10%/năm thì giá hiện tại của trái phiếu xấp xỉ:",
      options: ["93,06 triệu đồng", "88,10 triệu đồng", "100,00 triệu đồng", "106,00 triệu đồng"],
      answer: 0,
      explanation: "P = 6 / 1,1 + 106 / (1,1)² = 5,4545 + 87,6033 = 93,06 triệu đồng."
    },
    // Formula 11: Bond RET
    {
      id: "calc_q21", chapter: 2, clipId: "ch2_05", formulaId: "c_bond_ret",
      formulaHint: "RET = [C + (P₁ − P₀)] / P₀",
      section: "Công thức 11 · Tỷ suất sinh lời Trái phiếu 1 năm", difficulty: "Trung bình",
      question: "Bạn mua 1 trái phiếu mệnh giá 1.000$ (coupon 8% = 80$) với giá P₀ = 1.000$. Sau 1 năm nhận lãi xong, bạn bán lại trái phiếu với giá P₁ = 1.060$. Tỷ suất sinh lời RET bạn đạt được là:",
      options: ["8%", "6%", "14%", "2%"],
      answer: 2,
      explanation: "RET = [80 + (1.060 − 1.000)] / 1.000 = (80 + 60) / 1.000 = 14% (gồm 8% lợi suất hiện hành + 6% lãi vốn)."
    },
    {
      id: "calc_q22", chapter: 2, clipId: "ch2_05", formulaId: "c_bond_ret",
      formulaHint: "RET = [C + (P₁ − P₀)] / P₀ (cẩn thận dấu âm khi giá giảm mạnh!)",
      section: "Công thức 11 · Bẫy RET bị âm khi lãi suất tăng", difficulty: "Vận dụng / Bẫy thi",
      question: "Nhà đầu tư mua trái phiếu giá P₀ = 1.000$, nhận coupon C = 70$/năm. Cuối năm lãi suất thị trường tăng mạnh khiến giá bán trái phiếu rớt xuống P₁ = 880$. Tỷ suất sinh lời RET của nhà đầu tư là:",
      options: ["+7%", "−5%", "−12%", "+19%"],
      answer: 1,
      explanation: "Lỗ vốn = 880 − 1.000 = −120$. Tổng thu nhập ròng = 70 − 120 = −50$. RET = −50 / 1.000 = −5% (thua lỗ dù nhận đủ lãi coupon 7%!)."
    },
    // Formula 12: FX Conversion
    {
      id: "calc_q23", chapter: 2, clipId: "ch2_09", formulaId: "c_fx_convert",
      formulaHint: "Chênh lệch VND = Số USD × (Tỷ giá mới − Tỷ giá cũ)",
      section: "Công thức 12 · Biến động Tỷ giá & Xuất khẩu", difficulty: "Cơ bản",
      question: "Công ty xuất khẩu thu về 200.000 USD. Nếu tỷ giá USD/VND tăng từ 24.500 lên 25.000 đồng/USD, doanh thu bằng VND của công ty thay đổi ra sao?",
      options: ["Tăng thêm 100 triệu đồng", "Giảm đi 100 triệu đồng", "Tăng thêm 500 triệu đồng", "Không thay đổi"],
      answer: 0,
      explanation: "Mỗi USD đổi thêm được 500 đồng ➔ Doanh thu tăng thêm = 200.000 × 500 = 100.000.000 đồng = 100 triệu đồng."
    },
    {
      id: "calc_q24", chapter: 2, clipId: "ch2_09", formulaId: "c_fx_convert",
      formulaHint: "Quyền chọn mua Call Option: chỉ thực hiện khi giá thị trường > giá thực hiện; nhớ tính cả phí quyền chọn!",
      section: "Công thức 12 · Lãi/Lỗ Quyền chọn Ngoại hối", difficulty: "Vận dụng / Bẫy thi",
      question: "Doanh nghiệp nhập khẩu mua Quyền chọn mua (Call Option) 100.000 USD với tỷ giá thực hiện 25.000 đ/USD, phí quyền chọn 200 đ/USD. Đến hạn, tỷ giá thị trường tăng vọt lên 25.600 đ/USD. So với không mua quyền chọn, doanh nghiệp tiết kiệm ròng được bao nhiêu triệu đồng?",
      options: ["60 triệu đồng", "40 triệu đồng", "20 triệu đồng", "80 triệu đồng"],
      answer: 1,
      explanation: "Vì thị trường (25.600) > giá thực hiện (25.000), DN thực hiện quyền mua rẻ hơn 600 đ/USD (= 60 triệu), sau khi trừ phí quyền chọn 200 × 100.000 = 20 triệu ➔ tiết kiệm ròng = 60 − 20 = 40 triệu đồng."
    },
    // Formula 13: Bank Bill Discounting
    {
      id: "calc_q25", chapter: 3, clipId: "ch3_08", formulaId: "c_discount_bill",
      formulaHint: "L = F × d × (n / 360)   ➔   Thực nhận = F − L − Phí",
      section: "Công thức 13 · Chiết khấu Thương phiếu tại NHTM", difficulty: "Cơ bản",
      question: "Doanh nghiệp mang hối phiếu mệnh giá 600 triệu đồng, còn 60 ngày nữa đáo hạn đi chiết khấu tại NHTM với lãi suất 10%/năm (cơ sở 360 ngày), không thu phí. Số tiền doanh nghiệp thực nhận là:",
      options: ["590 triệu đồng", "540 triệu đồng", "610 triệu đồng", "595 triệu đồng"],
      answer: 0,
      explanation: "Tiền lãi chiết khấu L = 600 × 10% × (60 / 360) = 10 triệu đồng. Số tiền thực nhận = 600 − 10 = 590 triệu đồng."
    },
    {
      id: "calc_q26", chapter: 3, clipId: "ch3_08", formulaId: "c_discount_bill",
      formulaHint: "L = F × d × (n / 360)   ➔   Thực nhận = F − L − Phí",
      section: "Công thức 13 · Chiết khấu Hối phiếu có thu phí", difficulty: "Trung bình",
      question: "Hối phiếu mệnh giá 1.000 triệu đồng còn 90 ngày đáo hạn được chiết khấu tại ngân hàng với lãi suất 8%/năm (360 ngày) và phí dịch vụ 2 triệu đồng. Số tiền doanh nghiệp thực nhận bằng:",
      options: ["980 triệu đồng", "978 triệu đồng", "920 triệu đồng", "918 triệu đồng"],
      answer: 1,
      explanation: "L = 1.000 × 8% × (90 / 360) = 20 triệu đồng. Trừ thêm 2 triệu phí ➔ Doanh nghiệp thực nhận = 1.000 − 20 − 2 = 978 triệu đồng."
    },
    // Formula 14: Bank NIM
    {
      id: "calc_q27", chapter: 3, clipId: "ch3_00", formulaId: "c_nim_spread",
      formulaHint: "NIM = [(Thu nhập lãi − Chi phí lãi) / Tổng Tài sản sinh lời] × 100%",
      section: "Công thức 14 · Tỷ lệ Thu nhập lãi cận biên (NIM)", difficulty: "Cơ bản",
      question: "Một NHTM có Thu nhập lãi 22.000 tỷ, Chi phí lãi 14.000 tỷ và Tổng tài sản sinh lời bình quân 200.000 tỷ đồng. Tỷ lệ NIM của ngân hàng là:",
      options: ["4,0%", "11,0%", "7,0%", "3,5%"],
      answer: 0,
      explanation: "Thu nhập lãi thuần NII = 22.000 − 14.000 = 8.000 tỷ. NIM = (8.000 / 200.000) × 100 = 4,0%."
    },
    {
      id: "calc_q28", chapter: 3, clipId: "ch3_00", formulaId: "c_nim_spread",
      formulaHint: "Thu nhập lãi thuần = (Tổng TS sinh lời × NIM)",
      section: "Công thức 14 · Tính ngược NII từ NIM", difficulty: "Trung bình",
      question: "Một ngân hàng có Tổng tài sản sinh lời 300.000 tỷ đồng và đạt tỷ lệ NIM = 3,2%. Thu nhập lãi thuần (NII) trong năm của ngân hàng đạt bao nhiêu tỷ đồng?",
      options: ["9.600 tỷ đồng", "960 tỷ đồng", "93.750 tỷ đồng", "6.400 tỷ đồng"],
      answer: 0,
      explanation: "NII = Tổng tài sản sinh lời × NIM = 300.000 × 3,2% = 9.600 tỷ đồng."
    },
    // Formula 15: Single Bank vs System
    {
      id: "calc_q29", chapter: 4, clipId: "ch4_04", formulaId: "c_single_vs_system",
      formulaHint: "1 NH ĐƠN LẺ chỉ cho vay tối đa = (1 − rr) × Tiền gửi mới!",
      section: "Công thức 15 · Bẫy 1 Ngân hàng đơn lẻ", difficulty: "Vận dụng / Bẫy thi",
      question: "Tỷ lệ dự trữ bắt buộc rr = 20%, dự trữ dư thừa e = 0%. Khi MỘT ngân hàng thương mại đơn lẻ nhận thêm 100 tỷ đồng tiền gửi thanh toán mới, riêng ngân hàng đó có thể cho vay thêm tối đa bao nhiêu?",
      options: ["500 tỷ đồng", "400 tỷ đồng", "80 tỷ đồng", "20 tỷ đồng"],
      answer: 2,
      explanation: "BẪY THI KINH ĐIỂN: 1 ngân hàng đơn lẻ KHÔNG tự nhân tiền lên 5 lần được! Phải trích 20% bắt buộc (= 20 tỷ) nên chỉ cho vay thêm tối đa 100 − 20 = 80 tỷ đồng."
    },
    {
      id: "calc_q30", chapter: 4, clipId: "ch4_04", formulaId: "c_single_vs_system",
      formulaHint: "Toàn hệ thống giản đơn: ΔD = (1 / rr) × ΔR",
      section: "Công thức 15 · Hệ thống tạo tiền giản đơn", difficulty: "Cơ bản",
      question: "Trong mô hình tạo tiền giản đơn (c = 0, e = 0) với rr = 25%. Khi NHTW bơm thêm 250 tỷ đồng dự trữ vào hệ thống ngân hàng, tổng lượng tiền gửi tạo thêm tối đa của toàn hệ thống là:",
      options: ["187,5 tỷ đồng", "625 tỷ đồng", "1.000 tỷ đồng", "1.250 tỷ đồng"],
      answer: 2,
      explanation: "Số nhân giản đơn = 1 / 0,25 = 4. Tổng tiền gửi tạo thêm toàn hệ thống ΔD = 4 × 250 = 1.000 tỷ đồng."
    },
    // Formula 16: MB & OMO
    {
      id: "calc_q31", chapter: 4, clipId: "ch4_02", formulaId: "c_mb_omo",
      formulaHint: "MB = C + R; Rút tiền mặt ➔ C↑ bằng R↓ ➔ ΔMB = 0!",
      section: "Công thức 16 · Biến động Tiền cơ sở MB", difficulty: "Vận dụng / Bẫy thi",
      question: "NHTW mua 600 tỷ trái phiếu trên OMO, đồng thời các NHTM trả nợ 150 tỷ khoản vay chiết khấu cho NHTW và người dân rút 200 tỷ tiền mặt từ ATM. Tiền cơ sở MB thay đổi ròng bao nhiêu?",
      options: ["Tăng 450 tỷ đồng", "Tăng 250 tỷ đồng", "Tăng 650 tỷ đồng", "Tăng 600 tỷ đồng"],
      answer: 0,
      explanation: "Mua OMO (+600) − Trả nợ chiết khấu (150) + Rút tiền mặt ATM (0, vì C tăng 200 và R giảm 200 triệt tiêu nhau) = +450 tỷ đồng!"
    },
    {
      id: "calc_q32", chapter: 4, clipId: "ch4_02", formulaId: "c_mb_omo",
      formulaHint: "Bán OMO ➔ hút tiền về (ΔMB âm); Cho vay chiết khấu ➔ bơm tiền (ΔMB dương)",
      section: "Công thức 16 · OMO bán & Vay chiết khấu", difficulty: "Trung bình",
      question: "NHTW bán 400 tỷ tín phiếu trên thị trường mở (OMO) để hút tiền về, đồng thời cho các NHTM vay tái chiết khấu thêm 100 tỷ đồng. Tiền cơ sở MB sẽ:",
      options: ["Giảm 300 tỷ đồng", "Giảm 500 tỷ đồng", "Tăng 300 tỷ đồng", "Không đổi"],
      answer: 0,
      explanation: "Bán OMO làm MB giảm −400 tỷ; cho vay chiết khấu làm MB tăng +100 tỷ ➔ ΔMB = −400 + 100 = −300 tỷ (giảm 300 tỷ đồng)."
    },
    // Formula 17: Real Multiplier m1 & m2
    {
      id: "calc_q33", chapter: 4, clipId: "ch4_04", formulaId: "c_m1_real",
      formulaHint: "m1 = (1 + c) / (rr + e + c)",
      section: "Công thức 17 · Số nhân tiền thực tế m1", difficulty: "Cơ bản",
      question: "Biết tỷ lệ dự trữ bắt buộc rr = 10%, tỷ lệ dự trữ dư thừa e = 5% và tỷ lệ tiền mặt c = 0,35. Số nhân tiền thực tế m1 bằng bao nhiêu?",
      options: ["2,70", "10,00", "2,00", "3,38"],
      answer: 0,
      explanation: "m1 = (1 + 0,35) / (0,10 + 0,05 + 0,35) = 1,35 / 0,50 = 2,70."
    },
    {
      id: "calc_q34", chapter: 4, clipId: "ch4_04", formulaId: "c_m1_real",
      formulaHint: "m1 = (1 + c) / (rr + e + c)  ➔  ΔMB cần bơm = ΔM1 / m1",
      section: "Công thức 17 · Tính ngược quy mô OMO cần bơm", difficulty: "Vận dụng / Bẫy thi",
      question: "Cho rr = 10%, e = 0%, c = 0,4 (số nhân m1 = 2,8). Nếu NHTW muốn tăng cung tiền M1 thêm đúng 560 tỷ đồng bằng nghiệp vụ OMO, NHTW cần MUA bao nhiêu tỷ đồng chứng khoán?",
      options: ["200 tỷ đồng", "56 tỷ đồng", "1.568 tỷ đồng", "280 tỷ đồng"],
      answer: 0,
      explanation: "Ta có ΔM1 = m1 × ΔMB ➔ ΔMB = ΔM1 / m1 = 560 / 2,8 = 200 tỷ đồng. Vậy NHTW cần mua 200 tỷ đồng chứng khoán trên OMO."
    },
    // Formula 18: Fisher Equation
    {
      id: "calc_q35", chapter: 4, clipId: "ch4_05", formulaId: "c_fisher",
      formulaHint: "M × V = P × Y  ➔  V = (P × Y) / M",
      section: "Công thức 18 · Phương trình Trao đổi Fisher", difficulty: "Cơ bản",
      question: "Biết tổng GDP danh nghĩa P × Y = 6.000 tỷ đồng và cung tiền M = 1.500 tỷ đồng. Theo phương trình Fisher, tốc độ lưu thông tiền tệ V là:",
      options: ["4 vòng/năm", "0,25 vòng/năm", "4,5 vòng/năm", "9 vòng/năm"],
      answer: 0,
      explanation: "V = (P × Y) / M = 6.000 / 1.500 = 4 vòng/năm."
    },
    {
      id: "calc_q36", chapter: 4, clipId: "ch4_05", formulaId: "c_fisher",
      formulaHint: "%ΔP ≈ %ΔM + %ΔV − %ΔY",
      section: "Công thức 18 · Ước tính lạm phát theo Fisher", difficulty: "Trung bình",
      question: "Theo thuyết số lượng tiền tệ (V không đổi), nếu Ngân hàng Trung ương cho cung tiền tăng 11%/năm trong khi sản lượng thực tế của nền kinh tế chỉ tăng 4%/năm thì tỷ lệ lạm phát xấp xỉ:",
      options: ["15%", "7%", "2,75%", "4%"],
      answer: 1,
      explanation: "%ΔP ≈ %ΔM + %ΔV − %ΔY = 11% + 0% − 4% = 7%/năm."
    }
  ];

  // ============================================================================
  // 18 CÂU THỬ THÁCH NHẬN DIỆN NHANH CÔNG THỨC (ĐỌC ĐỀ ➔ CHỌN ĐÚNG CÔNG THỨC!)
  // ============================================================================
  window.TTNH_FORMULA_QUIZ = [
    {
      id: "fq01", chapter: 1, clipId: "ch1_00",
      scenario: "Đề cho giá trị nhà, xe, tiền gửi ngân hàng và khoản nợ vay thế chấp, yêu cầu tính Của cải (Tài sản thuần).",
      options: [
        "Tổng Tài sản − Tổng Nợ phải trả",
        "Tiền mặt + Tiền gửi thanh toán",
        "Tổng Tài sản + Tổng Nợ phải trả",
        "Thu nhập hàng tháng × 12"
      ],
      answer: 0,
      why: "Của cải (Tài sản thuần / Net Worth) luôn bằng Tổng mọi Tài sản trừ đi Tổng Nợ phải trả."
    },
    {
      id: "fq02", chapter: 1, clipId: "ch1_01",
      scenario: "Nền kinh tế hàng đổi hàng (chưa có tiền tệ) có N loại hàng hóa. Tính số cặp tỷ giá trao đổi cần niêm yết.",
      options: [
        "N × (N − 1)",
        "N × (N − 1) / 2",
        "N² / 2",
        "N + 1"
      ],
      answer: 1,
      why: "Mỗi cặp gồm 2 hàng hóa khác nhau không phân biệt thứ tự là tổ hợp C(N, 2) = N(N − 1)/2."
    },
    {
      id: "fq03", chapter: 1, clipId: "ch1_06",
      scenario: "Đề cho C (tiền mặt), R (dự trữ), D (tiền gửi thanh toán), T (tiết kiệm), MMF. Cần tính khối cung tiền M1.",
      options: [
        "M1 = C + R",
        "M1 = C + D",
        "M1 = C + D + T",
        "M1 = C + R + D"
      ],
      answer: 1,
      why: "M1 = C + D (tiền mặt lưu hành + tiền gửi thanh toán). Dự trữ R nằm trong MB = C + R, còn T nằm trong M2!"
    },
    {
      id: "fq04", chapter: 1, clipId: "ch1_06",
      scenario: "Tính khối cung tiền rộng M2 khi đã biết M1, tiền gửi tiết kiệm có kỳ hạn (T) và quỹ thị trường tiền tệ (MMF).",
      options: [
        "M2 = M1 + R",
        "M2 = M1 + T + MMF",
        "M2 = C + R + T",
        "M2 = M1 − T + MMF"
      ],
      answer: 1,
      why: "M2 mở rộng từ M1 bằng cách cộng thêm tiền gửi tiết kiệm/có kỳ hạn nhỏ lẻ (T) và quỹ thị trường tiền tệ (MMF)."
    },
    {
      id: "fq05", chapter: 2, clipId: "ch2_02",
      scenario: "Mua Tín phiếu Kho bạc kỳ hạn 182 ngày (mệnh giá F) với giá PP, nhưng bán lại sớm sau 45 ngày với giá SP. Tính lợi suất năm Y.",
      options: [
        "Y = [(F − PP) / PP] × (365 / 182)",
        "Y = [(SP − PP) / PP] × (365 / 45)",
        "Y = [(F − SP) / F] × (360 / 45)",
        "Y = [(SP − PP) / F] × (365 / 182)"
      ],
      answer: 1,
      why: "Bán trước đáo hạn trên thị trường thứ cấp PHẢI dùng giá bán SP (bỏ F) và số ngày thực nắm 45 ngày (bỏ kỳ hạn gốc 182 ngày)!"
    },
    {
      id: "fq06", chapter: 2, clipId: "ch2_02",
      scenario: "Mua Tín phiếu Kho bạc mệnh giá F, giá chiết khấu P, kỳ hạn n ngày và NẮM GIỮ ĐẾN ĐÁO HẠN (cơ sở 360 ngày).",
      options: [
        "i = [(F − P) / P] × (360 / n)",
        "i = [(P − F) / F] × (n / 360)",
        "i = (F / P) × (360 / n)",
        "i = (F − P) × (n / 360)"
      ],
      answer: 0,
      why: "Chênh lệch lời khi đáo hạn là (F − P), chia cho vốn bỏ ra P rồi quy năm bằng (360 / n)."
    },
    {
      id: "fq07", chapter: 2, clipId: "ch2_03",
      scenario: "Mua chứng khoán theo Hợp đồng Mua lại (Repo) giá P_mua và cam kết bán lại sau n ngày giá P_bán lại.",
      options: [
        "i_Repo = [(P_bán lại − P_mua) / P_mua] × (360 / n)",
        "i_Repo = [(P_bán lại − P_mua) / P_bán lại] × (n / 360)",
        "i_Repo = (P_bán lại + P_mua) / (2 × n)",
        "i_Repo = (P_mua / P_bán lại) × (365 / n)"
      ],
      answer: 0,
      why: "Lợi suất Repo tính tỷ suất sinh lời trên số vốn bỏ ra P_mua quy năm theo cơ sở 360 ngày."
    },
    {
      id: "fq08", chapter: 2, clipId: "ch2_03",
      scenario: "Tính Tổng lợi tức của nhà đầu tư khi mua Chứng chỉ tiền gửi (CCTG), nhận lãi rồi bán lại trên thị trường thứ cấp.",
      options: [
        "Chỉ bằng Tiền lãi danh nghĩa",
        "Tiền lãi nhận được + (Giá bán − Giá mua)",
        "Giá bán − Giá mua (không có tiền lãi)",
        "Mệnh giá × (360 / n)"
      ],
      answer: 1,
      why: "CCTG vừa trả lãi vừa là công cụ vô danh có thể chuyển nhượng nên Tổng lợi tức = Tiền lãi + Chênh lệch giá mua bán."
    },
    {
      id: "fq09", chapter: 2, clipId: "ch2_05",
      scenario: "Trái phiếu mệnh giá F, coupon C, còn đúng 1 năm đáo hạn. Khi lãi suất thị trường thay đổi thành r, tính Giá trái phiếu P.",
      options: [
        "P = (F + C) × (1 + r)",
        "P = (F + C) / (1 + r)",
        "P = F / (1 + r) − C",
        "P = C / r"
      ],
      answer: 1,
      why: "Chiết khấu tổng dòng tiền chắc chắn nhận sau 1 năm (F + C) về hiện tại bằng cách chia cho (1 + r) — r tăng làm mẫu tăng nên P giảm!"
    },
    {
      id: "fq10", chapter: 2, clipId: "ch2_04",
      scenario: "Định giá trái phiếu còn đúng 2 năm đáo hạn, nhận lãi coupon C mỗi năm và nhận gốc F lúc đáo hạn (lãi suất thị trường r).",
      options: [
        "P = C/(1+r) + F/(1+r)²",
        "P = C/(1+r) + (C + F)/(1+r)²",
        "P = (2C + F) / (1 + r)²",
        "P = C + F / (1 + 2r)"
      ],
      answer: 1,
      why: "Đừng bao giờ quên tiền lãi C ở năm thứ 2! Năm 1 nhận C, năm 2 nhận cả lãi lẫn gốc (C + F)."
    },
    {
      id: "fq11", chapter: 2, clipId: "ch2_05",
      scenario: "Mua trái phiếu giá P₀, nhận tiền lãi coupon C trong năm rồi bán lại cuối năm với giá P₁. Tính tỷ suất sinh lời RET.",
      options: [
        "RET = C / P₀",
        "RET = [C + (P₁ − P₀)] / P₀",
        "RET = (P₁ − P₀) / P₁",
        "RET = (C + P₁) / F"
      ],
      answer: 1,
      why: "RET bao gồm cả Lợi suất hiện hành (C / P₀) CỘNG với Tỷ suất lãi/lỗ vốn [(P₁ − P₀) / P₀]."
    },
    {
      id: "fq12", chapter: 3, clipId: "ch3_08",
      scenario: "Doanh nghiệp mang hối phiếu mệnh giá F còn n ngày đáo hạn đi chiết khấu tại NHTM (lãi suất d/năm, cơ sở 360 ngày). Tính tiền DN thực nhận.",
      options: [
        "F − [F × d × (n / 360)] − Phí",
        "F + [F × d × (n / 360)]",
        "F / (1 + d)",
        "F × d × (360 / n)"
      ],
      answer: 0,
      why: "Ngân hàng khấu trừ ngay tiền lãi chiết khấu L = F × d × (n/360) và phí (nếu có) ra khỏi mệnh giá F."
    },
    {
      id: "fq13", chapter: 3, clipId: "ch3_00",
      scenario: "Tính Tỷ lệ Thu nhập lãi cận biên (NIM) đo hiệu quả sinh lời cốt lõi của một Ngân hàng Thương mại.",
      options: [
        "NIM = [(Thu nhập lãi − Chi phí lãi) / Tổng Tài sản sinh lời] × 100%",
        "NIM = (Tổng Cho vay / Tổng Tiền gửi) × 100%",
        "NIM = (Thu nhập lãi / Chi phí lãi) × 100%",
        "NIM = (Vốn chủ sở hữu / Tổng Tài sản) × 100%"
      ],
      answer: 0,
      why: "NIM = Thu nhập lãi thuần (NII = Thu nhập lãi − Chi phí lãi) chia cho Tổng Tài sản sinh lời bình quân."
    },
    {
      id: "fq14", chapter: 4, clipId: "ch4_04",
      scenario: "MỘT ngân hàng thương mại đơn lẻ nhận thêm ΔD₀ tiền gửi mới (rr là tỷ lệ dự trữ bắt buộc). Số tiền tối đa RIÊNG ngân hàng đó cho vay thêm là:",
      options: [
        "(1 / rr) × ΔD₀",
        "(1 − rr) × ΔD₀",
        "rr × ΔD₀",
        "[(1 + c) / (rr + c)] × ΔD₀"
      ],
      answer: 1,
      why: "Bẫy kinh điển! Một NH đơn lẻ phải giữ lại rr × ΔD₀, chỉ được cho vay tối đa phần còn lại (1 − rr) × ΔD₀. Chỉ CẢ HỆ THỐNG mới nhân (1 / rr)!"
    },
    {
      id: "fq15", chapter: 4, clipId: "ch4_04",
      scenario: "Toàn hệ thống ngân hàng tạo tiền trong mô hình GIẢN ĐƠN (c = 0, e = 0) khi dự trữ tăng thêm ΔR.",
      options: [
        "ΔD = (1 − rr) × ΔR",
        "ΔD = (1 / rr) × ΔR",
        "ΔD = rr × ΔR",
        "ΔD = (1 + rr) × ΔR"
      ],
      answer: 1,
      why: "Khi không rò rỉ tiền mặt (c = 0) và không dự trữ dư thừa (e = 0), số nhân tiền gửi giản đơn bằng đúng 1 / rr."
    },
    {
      id: "fq16", chapter: 4, clipId: "ch4_04",
      scenario: "Tính Số nhân tiền thực tế m1 khi công chúng giữ tiền mặt (c > 0) và ngân hàng giữ dự trữ dư thừa (e > 0).",
      options: [
        "m1 = 1 / (rr + e + c)",
        "m1 = (1 + c) / (rr + e + c)",
        "m1 = (1 + rr) / (c + e)",
        "m1 = (rr + e + c) / (1 + c)"
      ],
      answer: 1,
      why: "Trong m1 = (1 + c) / (rr + e + c), nhớ cộng thêm c ở CẢ TỬ SỐ (vì C nằm trong M1) lẫn mẫu số (vì C nằm trong MB)!"
    },
    {
      id: "fq17", chapter: 4, clipId: "ch4_04",
      scenario: "Tính Số nhân tiền mở rộng m2 khi có thêm tỷ lệ tiền gửi tiết kiệm (t) và quỹ thị trường tiền tệ (f).",
      options: [
        "m2 = (1 + c + t + f) / (rr + e + c)",
        "m2 = (1 + c) / (rr + e + c + t + f)",
        "m2 = (1 + t + f) / (rr + e)",
        "m2 = m1 × (t + f)"
      ],
      answer: 0,
      why: "Tử số mở rộng thêm (t + f) vì tiền gửi tiết kiệm và MMF thuộc M2, còn mẫu số (rr + e + c) giữ nguyên (với quy ước đơn giản không trích rr cho T)."
    },
    {
      id: "fq18", chapter: 4, clipId: "ch4_05",
      scenario: "Tính Tốc độ lưu thông tiền tệ V theo Phương trình trao đổi Fisher khi biết cung tiền M và GDP danh nghĩa (P × Y).",
      options: [
        "V = (M × P) / Y",
        "V = (P × Y) / M",
        "V = M / (P × Y)",
        "V = M × P × Y"
      ],
      answer: 1,
      why: "Từ phương trình kinh điển M × V = P × Y ➔ chia hai vế cho M sẽ được V = (P × Y) / M."
    }
  ];
})();
