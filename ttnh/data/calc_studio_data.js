/* ============================================================================
 * TRUNG TÂM HỌC CÔNG THỨC & LUYỆN TÍNH TOÁN — TIỀN TỆ, NGÂN HÀNG & FINTECH
 * - 11 Công thức chuẩn 100% theo 6 chương giáo trình TTNH của 6 file PDF bài giảng TTNH
 * - 66 Câu trắc nghiệm tính toán (6 câu / công thức) đã kiểm chứng toán học
 * - 11 Câu thử thách nhận diện nhanh công thức (1 câu / công thức)
 * ============================================================================ */

(function () {
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function r2(x) { return Math.round(x * 100) / 100; }

  window.TTNH_CALC_FORMULAS = [
    // ================= CHƯƠNG 1 =================
    {
      id:"c_networth",
      chapter: 1,
      clipId:"calc_01",
      hot: true,
      title:"1. Giá trị Tài sản thuần (Net Worth)",
      formula:"Giá trị Tài sản thuần = Tổng Tài sản − Nợ phải trả",
      vars: [
        { sym:"Tổng Tài sản", desc:"Nhà đất, ô tô, tiền mặt, tiền gửi ngân hàng, cổ phiếu/trái phiếu..."},
        { sym:"Nợ phải trả", desc:"Các khoản vay ngân hàng, dư nợ thẻ tín dụng..."}
      ],
      trap:"giáo trình Chương 1: Tiền là tài sản dùng ngay để thanh toán; lương hàng tháng là thu nhập định kỳ, KHÔNG cộng vào Tổng Tài sản, và tuyệt đối không quên trừ Nợ phải trả!",
      unit:"tỷ đồng",
      workedExample: {
        prompt:"Anh An có căn nhà 3 tỷ, xe 500 triệu, tiền gửi ngân hàng 200 triệu và đang vay ngân hàng 1 tỷ đồng. Tính Giá trị Tài sản thuần của anh An.",
        steps: [
"Đổi cùng đơn vị tỷ đồng: 500 triệu = 0,5 tỷ; 200 triệu = 0,2 tỷ.",
"Tổng Tài sản = 3 + 0,5 + 0,2 = 3,7 tỷ đồng.",
"Giá trị Tài sản thuần = 3,7 − 1 = 2,7 tỷ đồng."
        ],
        result:"2,7 tỷ đồng"
      },
      generate() {
        const nha = pick([2.2, 2.8, 3.0, 3.5, 4.2, 5.0]);
        const xe = pick([0.4, 0.5, 0.6, 0.8]);
        const tien = pick([0.2, 0.3, 0.5, 0.7]);
        const cp = pick([0, 0.3, 0.5]);
        const no = pick([0.8, 1.0, 1.2, 1.5, 1.8]);
        const tong = r2(nha + xe + tien + cp);
        const ans = r2(tong - no);
        const cpText = cp > 0 ? `, cổ phiếu ${cp} tỷ` :"";
        return {
          prompt: `Một hộ gia đình sở hữu nhà ${nha} tỷ, xe ô tô ${xe} tỷ, tiền gửi ngân hàng ${tien} tỷ${cpText} và đang nợ ngân hàng ${no} tỷ đồng. Hãy tính Giá trị Tài sản thuần (tỷ đồng).`,
          answer: ans,
          tolerance: 0.02,
          unit:"tỷ đồng",
          calcLine: `${nha} + ${xe} + ${tien}${cp > 0 ?"+"+ cp :""} − ${no} = ${ans}`,
          steps: [
            `Bước 1: Tổng Tài sản = ${nha} + ${xe} + ${tien}${cp > 0 ?"+"+ cp :""} = ${tong} tỷ đồng.`,
            `Bước 2: Tài sản thuần = Tổng Tài sản − Nợ phải trả = ${tong} − ${no} = ${ans} tỷ đồng.`
          ]
        };
      }
    },
    {
      id:"c_money_supply",
      chapter: 1,
      clipId:"calc_02",
      hot: true,
      title:"2. 5 Khối cung tiền (M0/MB, M1, M2, M3, M4)",
      formula:"M0 (MB) = C + R  |  M1 = C + D  |  M2 = M1 + T + MMF  |  M3 = M2 + K  |  M4 = M3 + S",
      vars: [
        { sym:"C, R", desc:"Tiền mặt đang lưu thông (C) và Dự trữ của các NHTM tại NHTW (R)"},
        { sym:"D", desc:"Tiền gửi thanh toán hay tiền gửi không kỳ hạn"},
        { sym:"T, MMF", desc:"Tiền gửi tiết kiệm/có kỳ hạn (T) và Cổ phiếu quỹ thị trường tiền tệ bán lẻ (MMF)"},
        { sym:"K, S", desc:"Tiền gửi ở các tổ chức phi ngân hàng (K) và Các loại giấy tờ có giá được chấp nhận thanh toán (S)"}
      ],
      trap:"Chương 1: Dự trữ R nằm trong M0 (MB), KHÔNG cộng vào M1/M2/M3/M4! Rút tiền mặt từ tài khoản thanh toán giữ nguyên M1; chuyển tiền từ D sang T làm M1 giảm nhưng M2 không đổi.",
      unit:"tỷ đồng",
      workedExample: {
        prompt:"Cho C = 300 tỷ, R = 150 tỷ, D = 700 tỷ, T = 1.200 tỷ, MMF = 150 tỷ, K = 400 tỷ, S = 250 tỷ. Tính MB, M1, M2, M3 và M4.",
        steps: [
"MB (M0) = C + R = 300 + 150 = 450 tỷ đồng.",
"M1 = C + D = 300 + 700 = 1.000 tỷ đồng.",
"M2 = M1 + T + MMF = 1.000 + 1.200 + 150 = 2.350 tỷ đồng.",
"M3 = M2 + K = 2.350 + 400 = 2.750 tỷ; M4 = M3 + S = 2.750 + 250 = 3.000 tỷ đồng."
        ],
        result:"MB=450; M1=1.000; M2=2.350; M3=2.750; M4=3.000 tỷ"
      },
      generate() {
        const C = pick([200, 300, 450, 500, 600]);
        const R = pick([150, 200, 250, 300]);
        const D = pick([600, 800, 950, 1100, 1400]);
        const T = pick([1000, 1200, 1500, 1800]);
        const MMF = pick([100, 150, 200, 300]);
        const K = pick([300, 400, 500, 650]);
        const S = pick([150, 250, 350]);
        const M1 = C + D;
        const M2 = M1 + T + MMF;
        const M3 = M2 + K;
        const M4 = M3 + S;
        const target = pick(["M1","M2","M3","M4"]);
        if (target ==="M1") {
          return {
            prompt: `Cho số liệu (tỷ đồng): Tiền mặt lưu thông C = ${C}, Dự trữ R = ${R}, Tiền gửi thanh toán D = ${D}, Tiền gửi có kỳ hạn T = ${T}. Hãy tính khối cung tiền M1 (tỷ đồng).`,
            answer: M1, tolerance: 0.5, unit:"tỷ đồng",
            calcLine: `M1 = ${C} + ${D} = ${M1}`,
            steps: [`Dự trữ R thuộc MB, không tính vào M1.`, `M1 = C + D = ${C} + ${D} = ${M1} tỷ đồng.`]
          };
        }
        if (target ==="M2") {
          return {
            prompt: `Cho số liệu (tỷ đồng): C = ${C}, R = ${R}, D = ${D}, T = ${T}, Quỹ thị trường tiền tệ MMF = ${MMF}, Tiền gửi tổ chức phi NH K = ${K}. Hãy tính khối cung tiền M2 (tỷ đồng).`,
            answer: M2, tolerance: 0.5, unit:"tỷ đồng",
            calcLine: `M2 = ${C} + ${D} + ${T} + ${MMF} = ${M2}`,
            steps: [`Không cộng R và K vào M2.`, `M2 = C + D + T + MMF = ${C} + ${D} + ${T} + ${MMF} = ${M2} tỷ đồng.`]
          };
        }
        if (target ==="M3") {
          return {
            prompt: `Cho số liệu (tỷ đồng): C = ${C}, R = ${R}, D = ${D}, T = ${T}, MMF = ${MMF}, Tiền gửi tại tổ chức phi ngân hàng K = ${K}, Giấy tờ thanh toán S = ${S}. Hãy tính khối cung tiền M3 (tỷ đồng).`,
            answer: M3, tolerance: 0.5, unit:"tỷ đồng",
            calcLine: `M3 = ${C} + ${D} + ${T} + ${MMF} + ${K} = ${M3}`,
            steps: [`M2 = ${C} + ${D} + ${T} + ${MMF} = ${M2} tỷ.`, `M3 = M2 + K = ${M2} + ${K} = ${M3} tỷ đồng.`]
          };
        }
        return {
          prompt: `Cho số liệu (tỷ đồng): C = ${C}, R = ${R}, D = ${D}, T = ${T}, MMF = ${MMF}, K = ${K}, Giấy tờ có giá được chấp nhận thanh toán S = ${S}. Hãy tính khối cung tiền M4 (tỷ đồng).`,
          answer: M4, tolerance: 0.5, unit:"tỷ đồng",
          calcLine: `M4 = ${C} + ${D} + ${T} + ${MMF} + ${K} + ${S} = ${M4}`,
          steps: [`M3 = ${M2} + ${K} = ${M3} tỷ.`, `M4 = M3 + S = ${M3} + ${S} = ${M4} tỷ đồng.`]
        };
      }
    },

    // ================= CHƯƠNG 2 =================
    {
      id:"c_tbill_hold",
      chapter: 2,
      clipId:"calc_03",
      hot: true,
      title:"3. Lãi suất chiết khấu TPKB giữ đến đáo hạn",
      formula:"i_chiết khấu = [(F − P) / P] × (360 / n)   [hoặc 365 / n theo góc độ đầu tư]",
      vars: [
        { sym:"F", desc:"Mệnh giá của Tín phiếu Kho bạc (TPKB)"},
        { sym:"P", desc:"Giá mua TPKB ban đầu"},
        { sym:"n", desc:"Số ngày nắm giữ TPKB đến khi đáo hạn"}
      ],
      trap:"Chương 2: Mẫu số LUÔN là giá mua P (cả quy ước 360 ngày lẫn góc độ đầu tư 365 ngày) — KHÔNG chia cho mệnh giá F!",
      unit:"%/năm",
      workedExample: {
        prompt:"TPKB kỳ hạn 28 ngày có mệnh giá F = 1.000 USD được bán với giá P = 998 USD. Tính lãi suất chiết khấu theo 360 ngày/năm và góc độ đầu tư 365 ngày/năm.",
        steps: [
"Chênh lệch: F − P = 1.000 − 998 = 2 USD.",
"Quy ước 360 ngày: i = (2 / 998) × (360 / 28) × 100 = 2,58%/năm.",
"Góc độ đầu tư 365 ngày: i = (2 / 998) × (365 / 28) × 100 = 2,61%/năm."
        ],
        result:"2,58% (360 ngày) / 2,61% (365 ngày)"
      },
      generate() {
        const F = pick([1000, 5000, 10000]);
        const disc = pick([2, 3, 4, 5, 8, 10, 12]) * (F / 1000);
        const P = F - disc;
        const n = pick([28, 60, 90, 91, 180, 182]);
        const base = pick([360, 365]);
        const ans = r2(((F - P) / P) * (base / n) * 100);
        return {
          prompt: `Một Tín phiếu Kho bạc kỳ hạn n = ${n} ngày, mệnh giá F = ${F.toLocaleString("vi-VN")} USD, được mua với giá P = ${P.toLocaleString("vi-VN")} USD và giữ đến đáo hạn. Tính lãi suất năm theo quy ước ${base} ngày/năm (%, làm tròn 2 chữ số).`,
          answer: ans, tolerance: 0.03, unit:"%/năm",
          calcLine: `(${F} − ${P}) ÷ ${P} × (${base} ÷ ${n}) × 100 = ${ans}%`,
          steps: [
            `Chênh lệch F − P = ${F} − ${P} = ${disc} USD.`,
            `i = (${disc} / ${P}) × (${base} / ${n}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },
    {
      id:"c_tbill_sell",
      chapter: 2,
      clipId:"calc_04",
      hot: true,
      title:"4. Lợi suất kỳ vọng TPKB bán trước đáo hạn",
      formula:"Y_T = [(SP − PP) / PP] × (365 / n)",
      vars: [
        { sym:"SP", desc:"Giá bán TPKB trên thị trường thứ cấp (Selling Price)"},
        { sym:"PP", desc:"Giá mua TPKB ban đầu (Purchase Price)"},
        { sym:"n", desc:"Số ngày đầu tư vào TPKB (số ngày thực tế nắm giữ)"}
      ],
      trap:"Chương 2: Đề hay cho thừa Mệnh giá F và Kỳ hạn gốc (91/182 ngày) để đánh bẫy! PHẢI dùng SP (thay cho F), số ngày thực nắm n (thay cho kỳ hạn gốc) và cơ sở 365 ngày.",
      unit:"%/năm",
      workedExample: {
        prompt:"Mua TPKB kỳ hạn 3 tháng (91 ngày), mệnh giá 10.000 USD với giá PP = 9.900 USD. Dự kiến bán sau 60 ngày với giá SP = 9.970 USD. Tính lợi suất kỳ vọng Y_T.",
        steps: [
"Gạt bỏ bẫy mệnh giá 10.000 USD và kỳ hạn gốc 91 ngày.",
"Y_T = [(9.970 − 9.900) / 9.900] × (365 / 60) × 100 = (70 / 9.900) × (365 / 60) × 100 = 4,30%/năm."
        ],
        result:"4,30%/năm"
      },
      generate() {
        const origTerm = pick([91, 182]);
        const PP = pick([9820, 9850, 9880, 9900, 9920]);
        const gain = pick([35, 45, 55, 65, 70, 85]);
        const SP = PP + gain;
        const n = pick([30, 45, 60, 75]);
        const ans = r2(((SP - PP) / PP) * (365 / n) * 100);
        return {
          prompt: `Nhà đầu tư mua TPKB kỳ hạn gốc ${origTerm} ngày (mệnh giá 10.000 USD) với giá PP = ${PP.toLocaleString("vi-VN")} USD. Sau đúng ${n} ngày nắm giữ, bán lại trên thị trường thứ cấp với giá SP = ${SP.toLocaleString("vi-VN")} USD. Tính lợi suất kỳ vọng Y_T theo cơ sở 365 ngày (%, làm tròn 2 chữ số).`,
          answer: ans, tolerance: 0.03, unit:"%/năm",
          calcLine: `(${SP} − ${PP}) ÷ ${PP} × (365 ÷ ${n}) × 100 = ${ans}%`,
          steps: [
            `Bỏ qua mệnh giá 10.000 USD và kỳ hạn gốc ${origTerm} ngày.`,
            `Y_T = (${SP} − ${PP}) / ${PP} × (365 / ${n}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },
    {
      id:"c_repo",
      chapter: 2,
      clipId:"calc_05",
      hot: true,
      title:"5. Lợi suất Hợp đồng Mua lại (Repo)",
      formula:"i_repo = [(Giá mua lại − Giá bán ban đầu) / Giá bán ban đầu] × (360 / n)",
      vars: [
        { sym:"Giá bán ban đầu", desc:"Số tiền bên bán chứng khoán nhận ban đầu (bên mua chứng khoán bỏ ra)"},
        { sym:"Giá mua lại", desc:"Mức giá cam kết mua lại chứng khoán theo thỏa thuận"},
        { sym:"n", desc:"Kỳ hạn của hợp đồng mua lại (tính theo ngày)"}
      ],
      trap:"Chương 2: Repo thực chất là khoản vay ngắn hạn có thế chấp bằng chứng khoán, KHÔNG có thị trường thứ cấp và tính theo cơ sở 360 ngày!",
      unit:"%/năm",
      workedExample: {
        prompt:"Nhà đầu tư mua chứng khoán với giá 998.000 USD và thỏa thuận bán lại với kỳ hạn 15 ngày tại mức giá 1.000.000 USD. Tính lợi suất Repo.",
        steps: [
"Chênh lệch = 1.000.000 − 998.000 = 2.000 USD.",
"i_repo = (2.000 / 998.000) × (360 / 15) × 100 = 4,81%/năm."
        ],
        result:"4,81%/năm"
      },
      generate() {
        const buyBack = 1000000;
        const diff = pick([1200, 1500, 2000, 2500, 3000, 4000]);
        const initPrice = buyBack - diff;
        const n = pick([7, 10, 14, 15, 20, 30]);
        const ans = r2(((buyBack - initPrice) / initPrice) * (360 / n) * 100);
        return {
          prompt: `Trong hợp đồng Repo kỳ hạn ${n} ngày, chứng khoán được bán ban đầu ở giá ${initPrice.toLocaleString("vi-VN")} USD và cam kết mua lại ở giá ${buyBack.toLocaleString("vi-VN")} USD. Tính lợi suất Repo hàng năm theo cơ sở 360 ngày (%, làm tròn 2 chữ số).`,
          answer: ans, tolerance: 0.03, unit:"%/năm",
          calcLine: `(${buyBack} − ${initPrice}) ÷ ${initPrice} × (360 ÷ ${n}) × 100 = ${ans}%`,
          steps: [
            `Chênh lệch giá = ${buyBack.toLocaleString("vi-VN")} − ${initPrice.toLocaleString("vi-VN")} = ${diff.toLocaleString("vi-VN")} USD.`,
            `i_repo = (${diff} / ${initPrice}) × (360 / ${n}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },
    {
      id:"c_cp",
      chapter: 2,
      clipId:"calc_06",
      hot: false,
      title:"6. Lợi suất Thương phiếu & Chấp phiếu Ngân hàng",
      formula:"i_CP = [(F − P) / P] × (360 / n)",
      vars: [
        { sym:"F", desc:"Mệnh giá Thương phiếu hoặc Chấp phiếu Ngân hàng (CPNH)"},
        { sym:"P", desc:"Giá mua chiết khấu ban đầu"},
        { sym:"n", desc:"Số ngày kỳ hạn đến khi đáo hạn (Thương phiếu thường ≤ 270 ngày)"}
      ],
      trap:"Chương 2: Thương phiếu không được trả lãi trực tiếp (tính giống TPKB theo 360 ngày), và lợi tức Chấp phiếu Ngân hàng (CPNH) cũng tính tương tự như Thương phiếu!",
      unit:"%/năm",
      workedExample: {
        prompt:"Mua thương phiếu kỳ hạn 60 ngày mệnh giá 1.000.000 USD với giá 990.000 USD và giữ đến đáo hạn. Tính lợi suất hàng năm.",
        steps: [
"Chênh lệch = 1.000.000 − 990.000 = 10.000 USD.",
"i_CP = (10.000 / 990.000) × (360 / 60) × 100 = 6,06%/năm."
        ],
        result:"6,06%/năm"
      },
      generate() {
        const isBA = Math.random() < 0.35;
        const F = pick([500000, 1000000]);
        const disc = pick([5000, 8000, 10000, 12000, 15000]) * (F / 1000000);
        const P = F - disc;
        const n = pick([30, 45, 60, 90, 120, 180]);
        const ans = r2(((F - P) / P) * (360 / n) * 100);
        const label = isBA ?"Chấp phiếu Ngân hàng (CPNH)":"Thương phiếu";
        return {
          prompt: `Nhà đầu tư mua một ${label} kỳ hạn ${n} ngày có mệnh giá F = ${F.toLocaleString("vi-VN")} USD với giá P = ${P.toLocaleString("vi-VN")} USD và giữ đến đáo hạn. Tính lợi suất hàng năm theo quy ước 360 ngày (%, làm tròn 2 chữ số).`,
          answer: ans, tolerance: 0.03, unit:"%/năm",
          calcLine: `(${F} − ${P}) ÷ ${P} × (360 ÷ ${n}) × 100 = ${ans}%`,
          steps: [
            `Chênh lệch F − P = ${F.toLocaleString("vi-VN")} − ${P.toLocaleString("vi-VN")} = ${disc.toLocaleString("vi-VN")} USD.`,
            `Lợi suất = (${disc} / ${P}) × (360 / ${n}) × 100 = ${ans}%/năm.`
          ]
        };
      }
    },

    // ================= CHƯƠNG 4 =================
    {
      id:"c_mb_taccount",
      chapter: 4,
      clipId:"calc_07",
      hot: true,
      title:"7. Biến động Cơ sở Tiền tệ (MB = C + R) qua Tài khoản Chữ T",
      formula:"MB = C + R  ➔  ΔMB = Δ(Mua ròng OMO) + Δ(Vay/Trả NHTM)  [Rút tiền mặt: ΔMB = 0]",
      vars: [
        { sym:"OMO Mua / Bán", desc:"NHTW mua chứng khoán (+R, +MB); bán chứng khoán (−R, −MB) tỷ lệ 1:1"},
        { sym:"Vay / Trả NHTM", desc:"NHTW cho NHTM vay (+R, +MB); NHTM trả nợ (−R, −MB) tỷ lệ 1:1"},
        { sym:"Rút tiền mặt (Tết)", desc:"Công chúng rút tiền mặt ➔ C tăng đúng bằng R giảm ➔ MB KHÔNG ĐỔI!"}
      ],
      trap:"Chương 4: Bẫy kinh điển là khi công chúng rút tiền mặt (dịp Tết), C tăng và R giảm triệt tiêu nhau hoàn toàn nên ΔMB = 0!",
      unit:"tỷ đồng",
      workedExample: {
        prompt:"NHTW mua 100.000 USD trái phiếu trên OMO, cấp vay 200.000 USD cho NHTM, sau đó công chúng rút 100.000 USD tiền mặt dịp Tết. Tính ΔMB.",
        steps: [
"Mua trái phiếu OMO: ΔR = +100.000 ➔ ΔMB = +100.000 USD.",
"Cấp khoản vay NHTM: ΔR = +200.000 ➔ ΔMB = +200.000 USD.",
"Công chúng rút 100.000 USD tiền mặt: C (+100.000), R (−100.000) ➔ ΔMB = 0.",
"Tổng thay đổi ròng ΔMB = +300.000 USD."
        ],
        result:"+300.000 USD"
      },
      generate() {
        const omo = pick([300, 400, 500, 600, 800]);
        const repay = pick([100, 150, 200, 250]);
        const tetCash = pick([80, 100, 150, 200]);
        const ans = omo - repay;
        return {
          prompt: `Trong kỳ, NHTW MUA ${omo} tỷ đồng trái phiếu trên thị trường mở (OMO), các NHTM thanh toán trả nợ ${repay} tỷ đồng khoản vay cho NHTW, đồng thời dịp Tết công chúng rút ${tetCash} tỷ đồng tiền mặt. Hỏi Cơ sở tiền tệ MB thay đổi ròng bao nhiêu tỷ đồng?`,
          answer: ans, tolerance: 0.5, unit:"tỷ đồng",
          calcLine: `+${omo} − ${repay} + 0 = ${ans}`,
          steps: [
            `NHTW mua trái phiếu trên OMO: ΔMB = +${omo} tỷ.`,
            `NHTM trả nợ vay cho NHTW: ΔMB = −${repay} tỷ (tỷ lệ 1:1).`,
            `Công chúng rút ${tetCash} tỷ tiền mặt: C (+${tetCash}) bù R (−${tetCash}) ➔ ΔMB = 0.`,
            `Kết quả: ΔMB ròng = ${omo} − ${repay} = ${ans} tỷ đồng.`
          ]
        };
      }
    },
    {
      id:"c_simple_mult",
      chapter: 4,
      clipId:"calc_08",
      hot: true,
      title:"8. Số nhân Tiền gửi Giản đơn (m = 1 / rr)",
      formula:"m = 1 / rr   |   D = (1 / rr) × R   |   ΔD = (1 / rr) × ΔR",
      vars: [
        { sym:"rr", desc:"Tỷ lệ dự trữ bắt buộc do NHTW quy định (dạng thập phân, VD: 10% = 0,10)"},
        { sym:"R, ΔR", desc:"Lượng dự trữ (hoặc dự trữ tăng thêm) trong hệ thống ngân hàng"},
        { sym:"Giả định", desc:"NHTM không có dự trữ dư thừa (R = RR) và cho vay 100% bằng chuyển khoản"}
      ],
      trap:"Chương 4: Phân biệt 1 NHTM đơn lẻ (giữ rr×D₀, chỉ cho vay (1−rr)×D₀) với cả hệ thống quay vòng tạo tổng tiền gửi D = (1/rr)×R!",
      unit:"tỷ đồng",
      workedExample: {
        prompt:"Với tỷ lệ dự trữ bắt buộc rr = 10%, có $100.000 gửi vào Ngân hàng A (R = RR, cho vay chuyển khoản 100%). Tính tổng tiền gửi D tạo ra trong hệ thống.",
        steps: [
"Số nhân tiền gửi giản đơn = 1 / 10% = 10.",
"Tổng tiền gửi của hệ thống ΔD = (1 / 10%) × $100.000 = $1.000.000."
        ],
        result:"$1.000.000"
      },
      generate() {
        const rrPct = pick([5, 10, 12.5, 20, 25]);
        const dR = pick([40, 50, 80, 100, 150, 200]);
        const mult = r2(100 / rrPct);
        const ans = r2(mult * dR);
        return {
          prompt: `Trong mô hình tạo tiền giản đơn (NHTM không giữ dự trữ dư thừa R = RR và cho vay 100% chuyển khoản), tỷ lệ dự trữ bắt buộc rr = ${rrPct}%. Khi dự trữ hệ thống tăng thêm ΔR = ${dR} tỷ đồng, tổng tiền gửi mở rộng ΔD bằng bao nhiêu tỷ đồng?`,
          answer: ans, tolerance: 0.1, unit:"tỷ đồng",
          calcLine: `(1 ÷ ${rrPct / 100}) × ${dR} = ${mult} × ${dR} = ${ans}`,
          steps: [
            `Số nhân tiền gửi giản đơn = 1 / rr = 1 / ${rrPct / 100} = ${mult}.`,
            `ΔD = ${mult} × ${dR} = ${ans} tỷ đồng.`
          ]
        };
      }
    },
    {
      id:"c_m1_mult",
      chapter: 4,
      clipId:"calc_09",
      hot: true,
      title:"9. Số nhân Tiền Mở rộng M1 (m1)",
      formula:"m1 = (1 + c) / (rr + e + c)   |   M1 = m1 × MB",
      vars: [
        { sym:"c", desc:"Tỷ lệ tiền mặt so với tiền gửi thanh toán (c = C / D — hành vi công chúng)"},
        { sym:"e", desc:"Tỷ lệ dự trữ dư thừa (e = ER / D — quản trị ngân hàng)"},
        { sym:"rr", desc:"Tỷ lệ dự trữ bắt buộc (quy định của NHTW)"}
      ],
      trap:"Chương 4: Nhớ cộng c ở CẢ tử số lẫn mẫu số! Nếu đề cho C, D, ER bằng tiền thì phải chia c = C/D và e = ER/D trước.",
      unit:"lần",
      workedExample: {
        prompt:"Cho rr = 10%, C = $1.200.000, D = $1.600.000, ER = $2.500.000. Tính số nhân tiền m1.",
        steps: [
"c = 1.200.000 / 1.600.000 = 0,75; e = 2.500.000 / 1.600.000 = 1,5625.",
"m1 = (1 + 0,75) / (0,10 + 1,5625 + 0,75) = 1,75 / 2,4125 = 0,7254 (≈ 0,73)."
        ],
        result:"0,73 lần"
      },
      generate() {
        const rr = pick([0.05, 0.1, 0.15, 0.2]);
        const e = pick([0, 0.05, 0.1]);
        const c = pick([0.2, 0.3, 0.4, 0.5]);
        const ans = r2((1 + c) / (rr + e + c));
        return {
          prompt: `Cho tỷ lệ dự trữ bắt buộc rr = ${Math.round(rr * 100)}%, tỷ lệ dự trữ dư thừa e = ${Math.round(e * 100)}% và tỷ lệ tiền mặt c = ${c}. Hãy tính số nhân tiền mở rộng m1 (làm tròn 2 chữ số).`,
          answer: ans, tolerance: 0.03, unit:"lần",
          calcLine: `(1 + ${c}) ÷ (${rr} + ${e} + ${c}) = ${ans}`,
          steps: [
            `Áp dụng m1 = (1 + c) / (rr + e + c).`,
            `m1 = (1 + ${c}) / (${rr} + ${e} + ${c}) = ${r2(1 + c)} / ${r2(rr + e + c)} = ${ans}.`
          ]
        };
      }
    },
    {
      id:"c_m2_mult",
      chapter: 4,
      clipId:"calc_10",
      hot: true,
      title:"10. Số nhân Tiền Mở rộng M2 (m2)",
      formula:"m2 = (1 + c + t + f) / (rr + e + c)   |   M2 = m2 × MB",
      vars: [
        { sym:"t", desc:"Tỷ lệ tiền gửi tiết kiệm có kỳ hạn (t = T / D)"},
        { sym:"f", desc:"Tỷ lệ quỹ trên thị trường tiền tệ (f = MMF / D)"},
        { sym:"c, e, rr", desc:"Tỷ lệ tiền mặt (c = C/D), dự trữ dư thừa (e = ER/D), dự trữ bắt buộc (rr)"}
      ],
      trap:"Chương 4: Tử số cộng thêm (t + f), còn mẫu số vẫn giữ nguyên (rr + e + c)!",
      unit:"lần",
      workedExample: {
        prompt:"Cho rr = 10%, C = $1.200.000, D = $1.600.000, ER = $2.500.000, T = $4.000.000, MMF = $200.000. Tính m2.",
        steps: [
"c = 0,75; e = 1,5625; t = 4.000.000 / 1.600.000 = 2,50; f = 200.000 / 1.600.000 = 0,125.",
"m2 = (1 + 0,75 + 2,50 + 0,125) / (0,10 + 1,5625 + 0,75) = 4,375 / 2,4125 = 1,8135 (≈ 1,81)."
        ],
        result:"1,81 lần"
      },
      generate() {
        const rr = pick([0.05, 0.1, 0.15]);
        const e = pick([0.05, 0.1]);
        const c = pick([0.2, 0.3, 0.4]);
        const t = pick([0.8, 1.0, 1.2, 1.5]);
        const f = pick([0.1, 0.2, 0.3]);
        const ans = r2((1 + c + t + f) / (rr + e + c));
        return {
          prompt: `Cho rr = ${Math.round(rr * 100)}%, e = ${Math.round(e * 100)}%, c = ${c}, tỷ lệ tiền gửi tiết kiệm t = ${t} và tỷ lệ quỹ thị trường tiền tệ f = ${f}. Hãy tính số nhân tiền m2 (làm tròn 2 chữ số).`,
          answer: ans, tolerance: 0.03, unit:"lần",
          calcLine: `(1 + ${c} + ${t} + ${f}) ÷ (${rr} + ${e} + ${c}) = ${ans}`,
          steps: [
            `Tử số = 1 + ${c} + ${t} + ${f} = ${r2(1 + c + t + f)}.`,
            `Mẫu số = ${rr} + ${e} + ${c} = ${r2(rr + e + c)}.`,
            `m2 = ${r2(1 + c + t + f)} / ${r2(rr + e + c)} = ${ans}.`
          ]
        };
      }
    },
    {
      id:"c_fisher_mv",
      chapter: 4,
      clipId:"calc_11",
      hot: true,
      title:"11. Phương trình Trao đổi Irving Fisher (Md × V = P × Y)",
      formula:"Md × V = P × Y   |   V = (P × Y) / Md   |   Md = (1 / V) × P × Y",
      vars: [
        { sym:"Md", desc:"Số lượng tiền lưu thông trong nền kinh tế"},
        { sym:"V", desc:"Vòng quay của tiền (số lần 1 đơn vị tiền được chi tiêu trong năm)"},
        { sym:"P, Y", desc:"Giá cả trung bình (P) và Tổng sản lượng (Y); P × Y là tổng thu nhập danh nghĩa"}
      ],
      trap:"Chương 4: Luôn đồng nhất đơn vị giữa P × Y và Md trước khi chia! Fisher giả định V không đổi nên cầu tiền Md hoàn toàn là hàm của thu nhập và lãi suất không ảnh hưởng đến cầu tiền.",
      unit:"vòng/năm",
      workedExample: {
        prompt:"Nền kinh tế có Y = 5.000 sản lượng, giá cả trung bình P = 2.000 đồng, số lượng tiền lưu thông Md = 2 triệu đồng. Tính V.",
        steps: [
"Tổng thu nhập danh nghĩa P × Y = 2.000 × 5.000 = 10.000.000 đồng (10 triệu đồng).",
"V = (P × Y) / Md = 10.000.000 / 2.000.000 = 5 vòng/năm."
        ],
        result:"5 vòng/năm"
      },
      generate() {
        const Md = pick([400, 500, 800, 1000, 1200, 2000]);
        const V = pick([2.5, 3, 4, 5, 6]);
        const PY = Md * V;
        return {
          prompt: `Theo phương trình trao đổi Irving Fisher (Md × V = P × Y), biết tổng thu nhập danh nghĩa P × Y = ${PY.toLocaleString("vi-VN")} tỷ đồng và số lượng tiền trong lưu thông Md = ${Md.toLocaleString("vi-VN")} tỷ đồng. Tính vòng quay của tiền V (vòng/năm).`,
          answer: V, tolerance: 0.02, unit:"vòng/năm",
          calcLine: `V = ${PY} ÷ ${Md} = ${V}`,
          steps: [
            `Từ Md × V = P × Y ➔ V = (P × Y) / Md.`,
            `V = ${PY.toLocaleString("vi-VN")} / ${Md.toLocaleString("vi-VN")} = ${V} vòng/năm.`
          ]
        };
      }
    }
  ];

  // ============================================================================
  // 66 CÂU TRẮC NGHIỆM TÍNH TOÁN (6 CÂU / CÔNG THỨC × 11 CÔNG THỨC)
  // ============================================================================
  window.TTNH_CALC_MCQS = [
  {
"id":"calc_q01",
"chapter": 1,
"clipId":"calc_01",
"formulaId":"c_networth",
"formulaHint":"Tài sản thuần = Tổng Tài sản − Tổng Nợ phải trả",
"section":"CT 1 · Tài sản thuần (Net Worth)",
"difficulty":"Cơ bản",
"question":"Chị Lan sở hữu căn hộ trị giá 2,6 tỷ đồng, tiền gửi ngân hàng 400 triệu đồng, cổ phiếu 300 triệu đồng và đang vay mua nhà 1,1 tỷ đồng. Giá trị Tài sản thuần của chị Lan là:",
"options": [
"2,2 tỷ đồng",
"0,4 tỷ đồng",
"3,3 tỷ đồng",
"4,4 tỷ đồng"
    ],
"answer": 0,
"explanation":"Đổi về tỷ đồng: Tổng Tài sản = 2,6 + 0,4 + 0,3 = 3,3 tỷ. Trừ nợ vay 1,1 tỷ ➔ Tài sản thuần = 3,3 − 1,1 = 2,2 tỷ đồng."
  },
  {
"id":"calc_q02",
"chapter": 1,
"clipId":"calc_01",
"formulaId":"c_networth",
"formulaHint":"Tiền là tài sản thanh toán ngay; Tài sản thuần = Tổng Tài sản − Nợ phải trả",
"section":"CT 1 · Phân biệt Tiền vs Tài sản thuần",
"difficulty":"Vận dụng",
"question":"Anh Minh có 50 triệu tiền mặt, 150 triệu trong tài khoản thanh toán, 1 chiếc xe 600 triệu, 1 mảnh đất 2 tỷ và khoản nợ vay 800 triệu. Lượng 'Tiền' và 'Tài sản thuần' lần lượt là:",
"options": [
"50 triệu và 2,8 tỷ đồng",
"200 triệu và 2,0 tỷ đồng",
"200 triệu và 2,8 tỷ đồng",
"800 triệu và 2,0 tỷ đồng"
    ],
"answer": 1,
"explanation":"Tiền (dùng ngay để thanh toán) = 50tr + 150tr = 200 triệu (0,2 tỷ). Tổng Tài sản = 0,2 + 0,6 + 2,0 = 2,8 tỷ ➔ Tài sản thuần = 2,8 − 0,8 = 2,0 tỷ đồng."
  },
  {
"id":"calc_q37",
"chapter": 1,
"clipId":"calc_01",
"formulaId":"c_networth",
"formulaHint":"Tài sản thuần = Tổng Tài sản − Tổng Nợ phải trả",
"section":"CT 1 · Quy đổi đơn vị tỷ & triệu đồng",
"difficulty":"Cơ bản",
"question":"Anh Hùng có nhà 4,5 tỷ đồng, ô tô 800 triệu đồng, tiền gửi tiết kiệm 500 triệu đồng, nợ ngân hàng 1,6 tỷ đồng và dư nợ thẻ 200 triệu đồng. Giá trị Tài sản thuần là:",
"options": [
"5,8 tỷ đồng",
"4,2 tỷ đồng",
"4,0 tỷ đồng",
"3,8 tỷ đồng"
    ],
"answer": 2,
"explanation":"Tổng Tài sản = 4,5 + 0,8 + 0,5 = 5,8 tỷ. Tổng Nợ = 1,6 + 0,2 = 1,8 tỷ. Tài sản thuần = 5,8 − 1,8 = 4,0 tỷ đồng."
  },
  {
"id":"calc_q38",
"chapter": 1,
"clipId":"calc_01",
"formulaId":"c_networth",
"formulaHint":"Tổng Tài sản = Tài sản thuần + Nợ phải trả",
"section":"CT 1 · Bài toán ngược tìm Tổng Tài sản",
"difficulty":"Trung bình",
"question":"Một hộ gia đình có Giá trị Tài sản thuần là 6,5 tỷ đồng và đang nợ ngân hàng 2,3 tỷ đồng. Tổng Tài sản mà hộ gia đình này đang nắm giữ là:",
"options": [
"4,2 tỷ đồng",
"9,0 tỷ đồng",
"6,5 tỷ đồng",
"8,8 tỷ đồng"
    ],
"answer": 3,
"explanation":"Từ Tài sản thuần = Tổng Tài sản − Nợ ➔ Tổng Tài sản = 6,5 + 2,3 = 8,8 tỷ đồng."
  },
  {
"id":"calc_q39",
"chapter": 1,
"clipId":"calc_01",
"formulaId":"c_networth",
"formulaHint":"Lương hàng tháng là thu nhập định kỳ, KHÔNG cộng vào tài sản hiện có!",
"section":"CT 1 · Bẫy Thu nhập vs Tài sản thuần",
"difficulty":"Vận dụng",
"question":"Chị Mai có lương 40 triệu/tháng, đang sở hữu đất trị giá 2,4 tỷ, tiền mặt và tiền gửi 300 triệu, nợ vay ngân hàng 700 triệu. Giá trị Tài sản thuần của chị Mai là:",
"options": [
"2,00 tỷ đồng",
"2,70 tỷ đồng",
"2,48 tỷ đồng",
"3,40 tỷ đồng"
    ],
"answer": 0,
"explanation":"Bẫy thi: 40 triệu/tháng là dòng thu nhập, không cộng vào bảng tài sản tồn kho. Tài sản thuần = (2,4 + 0,3) − 0,7 = 2,00 tỷ đồng."
  },
  {
"id":"cq_01_6",
"chapter": 1,
"clipId":"calc_01",
"formulaId":"c_networth",
"formulaHint":"Nợ phải trả = Tổng Tài sản − Tài sản thuần",
"section":"CT 1 · Bài toán ngược tìm Nợ phải trả",
"difficulty":"Trung bình",
"question":"Một cá nhân sở hữu căn nhà 3,8 tỷ, cổ phiếu 700 triệu, tiền gửi 900 triệu và có Giá trị Tài sản thuần là 3,9 tỷ đồng. Tổng Nợ phải trả của người này là:",
"options": [
"2,4 tỷ đồng",
"1,5 tỷ đồng",
"1,8 tỷ đồng",
"9,3 tỷ đồng"
    ],
"answer": 1,
"explanation":"Tổng Tài sản = 3,8 + 0,7 + 0,9 = 5,4 tỷ đồng. Nợ phải trả = Tổng Tài sản − Tài sản thuần = 5,4 − 3,9 = 1,5 tỷ đồng."
  },
  {
"id":"calc_q05",
"chapter": 1,
"clipId":"calc_02",
"formulaId":"c_money_supply",
"formulaHint":"M1 = C + D ; M2 = M1 + T + MMF (KHÔNG cộng R vào M1/M2!)",
"section":"CT 2 · Tính khối cung tiền M1 và M2",
"difficulty":"Cơ bản",
"question":"Cho số liệu (tỷ đồng): C = 400; Dự trữ R = 250; Tiền gửi không kỳ hạn D = 900; Tiết kiệm có kỳ hạn T = 1.500; Quỹ MMF = 200. Giá trị M1 và M2 lần lượt là:",
"options": [
"1.300 tỷ và 2.800 tỷ",
"1.550 tỷ và 3.250 tỷ",
"1.300 tỷ và 3.000 tỷ",
"650 tỷ và 3.000 tỷ"
    ],
"answer": 2,
"explanation":"R = 250 thuộc MB (M0), không cộng vào M1 hay M2. M1 = 400 + 900 = 1.300 tỷ; M2 = 1.300 + 1.500 + 200 = 3.000 tỷ đồng."
  },
  {
"id":"calc_q43",
"chapter": 1,
"clipId":"calc_02",
"formulaId":"c_money_supply",
"formulaHint":"M0/MB = C + R ; M1 = C + D ; M2 = M1 + T + MMF",
"section":"CT 2 · Tính đủ 3 khối MB, M1, M2",
"difficulty":"Trung bình",
"question":"Cho (tỷ đồng): C = 500; Dự trữ tại NHTW (R) = 250; Tiền gửi thanh toán (D) = 1.500; Tiền gửi có kỳ hạn (T) = 2.800; Quỹ MMF = 200. Giá trị MB, M1 và M2 là:",
"options": [
"MB = 500; M1 = 2.000; M2 = 4.800",
"MB = 2.000; M1 = 2.250; M2 = 5.000",
"MB = 750; M1 = 2.250; M2 = 5.250",
"MB = 750; M1 = 2.000; M2 = 5.000"
    ],
"answer": 3,
"explanation":"MB = C + R = 500 + 250 = 750 tỷ; M1 = C + D = 500 + 1.500 = 2.000 tỷ; M2 = 2.000 + 2.800 + 200 = 5.000 tỷ đồng."
  },
  {
"id":"calc_q44",
"chapter": 1,
"clipId":"calc_02",
"formulaId":"c_money_supply",
"formulaHint":"Rút sổ tiết kiệm (T) về tiền mặt (C): C tăng, T giảm",
"section":"CT 2 · Bẫy dịch chuyển giữa T và C",
"difficulty":"Vận dụng",
"question":"Ông Nam rút 300 triệu đồng từ sổ tiết kiệm có kỳ hạn (đã đến hạn) về giữ tiền mặt trong tay. Khối tiền M1 và M2 thay đổi tức thời ra sao?",
"options": [
"M1 tăng 300 triệu; M2 không đổi",
"M1 không đổi; M2 giảm 300 triệu",
"Cả M1 và M2 cùng tăng 300 triệu",
"Cả M1 và M2 cùng giảm 300 triệu"
    ],
"answer": 0,
"explanation":"C tăng 300 triệu nên M1 = C + D tăng 300 triệu. Trong M2 = C + D + T + MMF thì C (+300tr) bù đúng T (−300tr) nên M2 không đổi."
  },
  {
"id":"cq_02_4",
"chapter": 1,
"clipId":"calc_02",
"formulaId":"c_money_supply",
"formulaHint":"M3 = M2 + K ; M4 = M3 + S",
"section":"CT 2 · Tính khối cung tiền mở rộng M3 và M4",
"difficulty":"Cơ bản",
"question":"Cho (tỷ đồng): C = 300; D = 700; T = 1.000; MMF = 200; Tiền gửi tại tổ chức phi ngân hàng K = 500; Giấy tờ có giá được chấp nhận thanh toán S = 400. Tính M3 và M4:",
"options": [
"M3 = 2.200 tỷ; M4 = 2.600 tỷ",
"M3 = 2.700 tỷ; M4 = 3.100 tỷ",
"M3 = 2.500 tỷ; M4 = 3.100 tỷ",
"M3 = 2.700 tỷ; M4 = 2.900 tỷ"
    ],
"answer": 1,
"explanation":"M1 = 300 + 700 = 1.000 tỷ; M2 = 1.000 + 1.000 + 200 = 2.200 tỷ; M3 = M2 + K = 2.200 + 500 = 2.700 tỷ; M4 = M3 + S = 2.700 + 400 = 3.100 tỷ đồng."
  },
  {
"id":"cq_02_5",
"chapter": 1,
"clipId":"calc_02",
"formulaId":"c_money_supply",
"formulaHint":"K = M3 − (C + D + T + MMF)",
"section":"CT 2 · Bài toán ngược tìm thành phần K trong M3",
"difficulty":"Trung bình",
"question":"Biết khối cung tiền M3 = 4.200 tỷ đồng, M1 = 1.600 tỷ đồng, tiền gửi tiết kiệm có kỳ hạn T = 1.800 tỷ đồng và quỹ thị trường tiền tệ MMF = 300 tỷ đồng. Khoản mục K bằng:",
"options": [
"800 tỷ đồng",
"600 tỷ đồng",
"500 tỷ đồng",
"400 tỷ đồng"
    ],
"answer": 2,
"explanation":"M2 = M1 + T + MMF = 1.600 + 1.800 + 300 = 3.700 tỷ đồng. Vì M3 = M2 + K nên K = 4.200 − 3.700 = 500 tỷ đồng."
  },
  {
"id":"cq_02_6",
"chapter": 1,
"clipId":"calc_02",
"formulaId":"c_money_supply",
"formulaHint":"Rút ATM: D giảm, C tăng bằng nhau ➔ M1 không đổi; Chuyển D sang T ➔ M1 giảm, M2 không đổi",
"section":"CT 2 · Bẫy dịch chuyển trong M1 và M2",
"difficulty":"Vận dụng",
"question":"Ban đầu M1 = 1.000 tỷ và M2 = 2.500 tỷ. Dân cư rút 20 tỷ tiền mặt từ tài khoản thanh toán và chuyển 50 tỷ từ tài khoản thanh toán sang sổ tiết kiệm. M1 và M2 mới là:",
"options": [
"930 tỷ và 2.500 tỷ",
"950 tỷ và 2.550 tỷ",
"980 tỷ và 2.450 tỷ",
"950 tỷ và 2.500 tỷ"
    ],
"answer": 3,
"explanation":"Rút 20 tỷ từ tài khoản thanh toán sang tiền mặt làm C (+20) bù D (−20) ➔ M1 không đổi. Chuyển 50 tỷ sang tiết kiệm làm M1 giảm còn 950 tỷ, còn M2 giữ nguyên 2.500 tỷ."
  },
  {
"id":"calc_q07",
"chapter": 2,
"clipId":"calc_03",
"formulaId":"c_tbill_hold",
"formulaHint":"i = [(F − P) / P] × (360 / n)",
"section":"CT 3 · Lãi suất chiết khấu TPKB (360 ngày)",
"difficulty":"Cơ bản",
"question":"Một Tín phiếu Kho bạc mệnh giá F = 10.000 USD, kỳ hạn 90 ngày, mua với giá P = 9.850 USD và giữ đến đáo hạn. Lãi suất hàng năm theo quy ước 360 ngày là:",
"options": [
"6,09%/năm",
"6,00%/năm",
"1,52%/năm",
"6,18%/năm"
    ],
"answer": 0,
"explanation":"i = [(10.000 − 9.850) / 9.850] × (360 / 90) × 100 = (150 / 9.850) × 4 × 100 = 6,09%/năm."
  },
  {
"id":"calc_q08",
"chapter": 2,
"clipId":"calc_03",
"formulaId":"c_tbill_hold",
"formulaHint":"i = [(F − P) / P] × (365 / n) dưới góc độ đầu tư",
"section":"CT 3 · TPKB giữ đến đáo hạn (365 ngày)",
"difficulty":"Trung bình",
"question":"TPKB kỳ hạn 182 ngày có mệnh giá F = 10.000 USD được nhà đầu tư mua với giá P = 9.750 USD rồi giữ đến ngày đáo hạn. Lợi suất năm theo góc độ đầu tư 365 ngày là:",
"options": [
"5,01%/năm",
"5,14%/năm",
"2,56%/năm",
"4,95%/năm"
    ],
"answer": 1,
"explanation":"i = [(10.000 − 9.750) / 9.750] × (365 / 182) × 100 = (250 / 9.750) × 2,0055 × 100 = 5,14%/năm."
  },
  {
"id":"calc_q47",
"chapter": 2,
"clipId":"calc_03",
"formulaId":"c_tbill_hold",
"formulaHint":"Mẫu số luôn là giá mua P (KHÔNG chia cho mệnh giá F!)",
"section":"CT 3 · Bẫy mẫu số P vs F (kỳ hạn 180 ngày)",
"difficulty":"Trung bình",
"question":"Nhà đầu tư mua TPKB mệnh giá 10.000 USD, kỳ hạn 180 ngày với giá P = 9.600 USD và nắm giữ đến đáo hạn. Lãi suất hàng năm theo quy ước 360 ngày là:",
"options": [
"8,00%/năm",
"4,17%/năm",
"8,33%/năm",
"7,69%/năm"
    ],
"answer": 2,
"explanation":"i = [(10.000 − 9.600) / 9.600] × (360 / 180) × 100 = (400 / 9.600) × 2 × 100 = 8,33%/năm (bẫy: chia cho P = 9.600, không chia cho 10.000)."
  },
  {
"id":"calc_q48",
"chapter": 2,
"clipId":"calc_03",
"formulaId":"c_tbill_hold",
"formulaHint":"Giải ngược từ i = [(F − P)/P] × (360/n) ➔ P = F / [1 + i × (n/360)]",
"section":"CT 3 · Bài toán ngược tìm giá mua P",
"difficulty":"Vận dụng",
"question":"Một TPKB mệnh giá F = 1.000 USD, kỳ hạn 360 ngày, có lãi suất chiết khấu theo công thức chuẩn là i = 20%/năm (cơ sở 360 ngày). Giá mua P của tín phiếu này là:",
"options": [
"800,00 USD",
"785,00 USD",
"850,00 USD",
"833,33 USD"
    ],
"answer": 3,
"explanation":"Từ 0,20 = (1.000 − P) / P ➔ 1,20 × P = 1.000 ➔ P = 1.000 / 1,20 = 833,33 USD (nếu lấy 1.000 × 0,8 = 800 USD là sai vì mẫu số là P!)."
  },
  {
"id":"cq_03_5",
"chapter": 2,
"clipId":"calc_03",
"formulaId":"c_tbill_hold",
"formulaHint":"So sánh quy ước 360 ngày và góc độ đầu tư 365 ngày với cùng mẫu số P",
"section":"CT 3 · Bài mẫu giáo trình (28 ngày: 360 vs 365)",
"difficulty":"Cơ bản",
"question":"TPKB kỳ hạn 28 ngày có mệnh giá 1.000 USD được bán với giá 998 USD và giữ đến đáo hạn. Lãi suất năm theo quy ước 360 ngày và góc độ đầu tư 365 ngày lần lượt là:",
"options": [
"2,58% và 2,61%",
"2,57% và 2,60%",
"2,61% và 2,58%",
"2,00% và 2,61%"
    ],
"answer": 0,
"explanation":"Theo 360 ngày: [(1.000 − 998)/998] × (360/28) = 2,58%. Theo 365 ngày: [(1.000 − 998)/998] × (365/28) = 2,61%."
  },
  {
"id":"cq_03_6",
"chapter": 2,
"clipId":"calc_03",
"formulaId":"c_tbill_hold",
"formulaHint":"F = P × [1 + i × (n / 360)]",
"section":"CT 3 · Bài toán ngược tìm mệnh giá F",
"difficulty":"Vận dụng",
"question":"Nhà đầu tư mua một TPKB kỳ hạn 90 ngày với giá P = 4.900 USD và giữ đến đáo hạn, đạt lãi suất năm 8,00%/năm (cơ sở 360 ngày). Mệnh giá F của TPKB này là:",
"options": [
"5.000 USD",
"4.998 USD",
"5.098 USD",
"4.980 USD"
    ],
"answer": 1,
"explanation":"F = P × [1 + i × (n/360)] = 4.900 × [1 + 0,08 × (90/360)] = 4.900 × 1,02 = 4.998 USD."
  },
  {
"id":"calc_q09",
"chapter": 2,
"clipId":"calc_04",
"formulaId":"c_tbill_sell",
"formulaHint":"Y_T = [(SP − PP) / PP] × (365 / n thực nắm) — KHÔNG dùng F và kỳ hạn gốc!",
"section":"CT 4 · Bán TPKB trước đáo hạn (thứ cấp)",
"difficulty":"Cơ bản",
"question":"Nhà đầu tư mua TPKB kỳ hạn gốc 182 ngày (mệnh giá 10.000 USD) với giá PP = 9.800 USD, sau đúng 45 ngày bán lại với giá SP = 9.860 USD. Lợi suất kỳ vọng năm (365 ngày) là:",
"options": [
"16,55%/năm",
"4,09%/năm",
"4,97%/năm",
"1,23%/năm"
    ],
"answer": 2,
"explanation":"Bỏ qua mệnh giá 10.000 và kỳ hạn gốc 182 ngày. Y_T = [(9.860 − 9.800) / 9.800] × (365 / 45) × 100 = 4,97%/năm."
  },
  {
"id":"calc_q10",
"chapter": 2,
"clipId":"calc_04",
"formulaId":"c_tbill_sell",
"formulaHint":"Y_T = [(SP − PP) / PP] × (365 / n thực nắm)",
"section":"CT 4 · Bẫy kỳ hạn gốc 91 ngày",
"difficulty":"Trung bình",
"question":"Mua TPKB kỳ hạn gốc 91 ngày (mệnh giá 10.000 USD) với giá PP = 9.900 USD. Sau 30 ngày nắm giữ, bán lại trên thị trường thứ cấp với giá SP = 9.940 USD. Lợi suất Y_T (365 ngày) là:",
"options": [
"4,05%/năm",
"12,29%/năm",
"1,62%/năm",
"4,92%/năm"
    ],
"answer": 3,
"explanation":"Dùng SP = 9.940 và n = 30 ngày: Y_T = [(9.940 − 9.900) / 9.900] × (365 / 30) × 100 = (40 / 9.900) × 12,1667 × 100 = 4,92%/năm."
  },
  {
"id":"calc_q50",
"chapter": 2,
"clipId":"calc_04",
"formulaId":"c_tbill_sell",
"formulaHint":"n là số ngày THỰC NẮM GIỮ (= kỳ hạn gốc − số ngày còn lại)",
"section":"CT 4 · Bẫy ngày thực nắm vs ngày còn lại",
"difficulty":"Vận dụng",
"question":"Mua TPKB kỳ hạn gốc 182 ngày với giá PP = 9.600 USD. Khi tín phiếu chỉ còn 62 ngày nữa đến hạn, nhà đầu tư bán lại với giá SP = 9.840 USD. Lợi suất năm Y_T (365 ngày) là:",
"options": [
"7,60%/năm",
"14,72%/năm",
"12,67%/năm",
"5,01%/năm"
    ],
"answer": 0,
"explanation":"Số ngày thực nắm giữ n = 182 − 62 = 120 ngày (không chia cho 62!). Y_T = [(9.840 − 9.600) / 9.600] × (365 / 120) × 100 = 7,60%/năm."
  },
  {
"id":"calc_q51",
"chapter": 2,
"clipId":"calc_04",
"formulaId":"c_tbill_sell",
"formulaHint":"Y_T có thể âm nếu bán lại ở giá SP < giá mua PP",
"section":"CT 4 · Bẫy bán lỗ TPKB trước hạn",
"difficulty":"Vận dụng",
"question":"Nhà đầu tư mua TPKB mệnh giá 10.000 USD với giá PP = 9.800 USD, sau 36,5 ngày cần tiền nên bán lại với giá SP = 9.751 USD. Lợi suất năm Y_T (365 ngày) là:",
"options": [
"+5,00%/năm",
"−5,00%/năm",
"−0,50%/năm",
"−2,50%/năm"
    ],
"answer": 1,
"explanation":"Y_T = [(9.751 − 9.800) / 9.800] × (365 / 36,5) × 100 = (−49 / 9.800) × 10 × 100 = −5,00%/năm."
  },
  {
"id":"cq_04_5",
"chapter": 2,
"clipId":"calc_04",
"formulaId":"c_tbill_sell",
"formulaHint":"Y_T = [(SP − PP) / PP] × (365 / n)",
"section":"CT 4 · Bài mẫu giáo trình (TPKB 91 ngày, bán sau 60 ngày)",
"difficulty":"Cơ bản",
"question":"Nhà đầu tư mua TPKB kỳ hạn 3 tháng (91 ngày), mệnh giá 10.000 USD với giá 9.900 USD, dự kiến bán sau 60 ngày với giá 9.970 USD. Lợi suất kỳ vọng Y_T là:",
"options": [
"2,84%/năm",
"4,24%/năm",
"4,30%/năm",
"6,13%/năm"
    ],
"answer": 2,
"explanation":"Y_T = [(9.970 − 9.900) / 9.900] × (365 / 60) × 100 = (70 / 9.900) × 6,0833 × 100 = 4,30%/năm."
  },
  {
"id":"cq_04_6",
"chapter": 2,
"clipId":"calc_04",
"formulaId":"c_tbill_sell",
"formulaHint":"SP = PP × [1 + Y_T × (n / 365)]",
"section":"CT 4 · Bài toán ngược tìm giá bán SP",
"difficulty":"Trung bình",
"question":"Nhà đầu tư mua TPKB kỳ hạn 182 ngày với giá PP = 9.600 USD và dự kiến bán lại sau đúng 73 ngày để đạt lợi suất kỳ vọng Y_T = 10,00%/năm (cơ sở 365 ngày). Giá bán SP cần đạt là:",
"options": [
"9.920 USD",
"9.840 USD",
"9.696 USD",
"9.792 USD"
    ],
"answer": 3,
"explanation":"SP = PP × [1 + Y_T × (n/365)] = 9.600 × [1 + 0,10 × (73/365)] = 9.600 × 1,02 = 9.792 USD."
  },
  {
"id":"calc_q11",
"chapter": 2,
"clipId":"calc_05",
"formulaId":"c_repo",
"formulaHint":"i_repo = [(Giá mua lại − Giá bán ban đầu) / Giá bán ban đầu] × (360 / n)",
"section":"CT 5 · Bài mẫu giáo trình (Repo 15 ngày)",
"difficulty":"Cơ bản",
"question":"Nhà đầu tư mua chứng khoán với giá 998.000 USD và thỏa thuận bán lại với kỳ hạn 15 ngày tại mức giá 1.000.000 USD. Lợi suất của thỏa thuận mua lại này (cơ sở 360 ngày) là:",
"options": [
"4,81%/năm",
"4,80%/năm",
"2,40%/năm",
"5,01%/năm"
    ],
"answer": 0,
"explanation":"i_repo = [(1.000.000 − 998.000) / 998.000] × (360 / 15) × 100 = (2.000 / 998.000) × 24 × 100 = 4,81%/năm."
  },
  {
"id":"calc_q12",
"chapter": 2,
"clipId":"calc_05",
"formulaId":"c_repo",
"formulaHint":"i_repo = [(Giá mua lại − Giá bán ban đầu) / Giá bán ban đầu] × (360 / n)",
"section":"CT 5 · Lợi suất Hợp đồng Repo 30 ngày",
"difficulty":"Cơ bản",
"question":"Một ngân hàng thực hiện hợp đồng Repo kỳ hạn 30 ngày với giá bán ban đầu 996.000 USD và giá mua lại 1.000.000 USD. Lợi suất Repo hàng năm (cơ sở 360 ngày) là:",
"options": [
"4,80%/năm",
"4,82%/năm",
"4,02%/năm",
"6,02%/năm"
    ],
"answer": 1,
"explanation":"i_repo = [(1.000.000 − 996.000) / 996.000] × (360 / 30) × 100 = (4.000 / 996.000) × 12 × 100 = 4,82%/năm."
  },
  {
"id":"calc_q52",
"chapter": 2,
"clipId":"calc_05",
"formulaId":"c_repo",
"formulaHint":"i_repo = [(Giá mua lại − Giá bán ban đầu) / Giá bán ban đầu] × (360 / n)",
"section":"CT 5 · Lợi suất Repo theo tỷ đồng",
"difficulty":"Trung bình",
"question":"Ngân hàng A ký hợp đồng Repo bán chứng khoán với giá 50 tỷ đồng và cam kết mua lại sau đúng 15 ngày với giá 50,125 tỷ đồng. Lợi suất Repo năm (cơ sở 360 ngày) là:",
"options": [
"7,50%/năm",
"5,00%/năm",
"6,00%/năm",
"3,00%/năm"
    ],
"answer": 2,
"explanation":"i_repo = [(50,125 − 50) / 50] × (360 / 15) × 100 = 0,0025 × 24 × 100 = 6,00%/năm."
  },
  {
"id":"calc_q53",
"chapter": 2,
"clipId":"calc_05",
"formulaId":"c_repo",
"formulaHint":"Giá mua lại = Giá bán ban đầu × [1 + i_repo × (n / 360)]",
"section":"CT 5 · Bài toán ngược tìm giá mua lại Repo",
"difficulty":"Trung bình",
"question":"Một hợp đồng Repo kỳ hạn 30 ngày có giá bán ban đầu 120 tỷ đồng với lãi suất thỏa thuận 4,8%/năm (cơ sở 360 ngày). Giá mua lại khi đáo hạn là:",
"options": [
"120,24 tỷ đồng",
"125,76 tỷ đồng",
"121,44 tỷ đồng",
"120,48 tỷ đồng"
    ],
"answer": 3,
"explanation":"Tiền chênh lệch = 120 × 4,8% × (30 / 360) = 0,48 tỷ. Giá mua lại = 120 + 0,48 = 120,48 tỷ đồng."
  },
  {
"id":"calc_q54",
"chapter": 2,
"clipId":"calc_05",
"formulaId":"c_repo",
"formulaHint":"Đổi 10 tỷ = 10.000 triệu đồng trước khi nhân lãi suất và (n/360)",
"section":"CT 5 · Chuyển đổi đơn vị tỷ sang triệu đồng",
"difficulty":"Vận dụng",
"question":"Một hợp đồng Repo kỳ hạn 7 ngày có giá bán ban đầu 10 tỷ đồng và lợi suất 5,4%/năm (360 ngày). Khoản chênh lệch tiền lãi phải trả sau 7 ngày là:",
"options": [
"10,50 triệu đồng",
"15,00 triệu đồng",
"54,00 triệu đồng",
"1,05 triệu đồng"
    ],
"answer": 0,
"explanation":"10 tỷ = 10.000 triệu đồng. Chênh lệch = 10.000 × 5,4% × (7 / 360) = 10,50 triệu đồng."
  },
  {
"id":"cq_05_6",
"chapter": 2,
"clipId":"calc_05",
"formulaId":"c_repo",
"formulaHint":"n = [(Giá mua lại − Giá bán ban đầu) / Giá bán ban đầu] × (360 / i_repo)",
"section":"CT 5 · Bài toán ngược tìm kỳ hạn n ngày",
"difficulty":"Vận dụng",
"question":"Hợp đồng Repo có giá bán ban đầu 200 tỷ đồng, giá mua lại 200,5 tỷ đồng và lợi suất thỏa thuận là 4,5%/năm (cơ sở 360 ngày). Kỳ hạn n của hợp đồng này là:",
"options": [
"15 ngày",
"20 ngày",
"25 ngày",
"30 ngày"
    ],
"answer": 1,
"explanation":"Tỷ suất kỳ = 0,5 / 200 = 0,0025. Từ 0,0025 × (360 / n) = 0,045 ➔ n = (0,0025 × 360) / 0,045 = 20 ngày."
  },
  {
"id":"calc_q13",
"chapter": 2,
"clipId":"calc_06",
"formulaId":"c_cp",
"formulaHint":"i_CP = [(F − P) / P] × (360 / n)",
"section":"CT 6 · Bài mẫu giáo trình (Thương phiếu 60 ngày)",
"difficulty":"Cơ bản",
"question":"Nhà đầu tư mua thương phiếu kỳ hạn 60 ngày có mệnh giá 1.000.000 USD với giá mua 990.000 USD và giữ đến đáo hạn. Lợi suất hàng năm (cơ sở 360 ngày) là:",
"options": [
"6,00%/năm",
"5,94%/năm",
"6,06%/năm",
"6,15%/năm"
    ],
"answer": 2,
"explanation":"i_CP = [(1.000.000 − 990.000) / 990.000] × (360 / 60) × 100 = (10.000 / 990.000) × 6 × 100 = 6,06%/năm."
  },
  {
"id":"calc_q14",
"chapter": 2,
"clipId":"calc_06",
"formulaId":"c_cp",
"formulaHint":"i_CP = [(F − P) / P] × (360 / n)",
"section":"CT 6 · Lợi suất Thương phiếu 90 ngày",
"difficulty":"Cơ bản",
"question":"Doanh nghiệp phát hành thương phiếu mệnh giá 500.000 USD, kỳ hạn 90 ngày với giá bán 492.000 USD. Lợi suất năm theo quy ước 360 ngày là:",
"options": [
"6,40%/năm",
"7,20%/năm",
"5,85%/năm",
"6,50%/năm"
    ],
"answer": 3,
"explanation":"i_CP = [(500.000 − 492.000) / 492.000] × (360 / 90) × 100 = (8.000 / 492.000) × 4 × 100 = 6,50%/năm."
  },
  {
"id":"calc_q55",
"chapter": 2,
"clipId":"calc_06",
"formulaId":"c_cp",
"formulaHint":"i_CP = [(F − P) / P] × (360 / n)",
"section":"CT 6 · Lợi suất Thương phiếu chiết khấu",
"difficulty":"Trung bình",
"question":"Một tập đoàn phát hành thương phiếu mệnh giá 500.000 USD, kỳ hạn 90 ngày, giá bán chiết khấu 490.000 USD. Lợi suất năm của thương phiếu (cơ sở 360 ngày) là:",
"options": [
"8,16%/năm",
"8,00%/năm",
"7,84%/năm",
"9,00%/năm"
    ],
"answer": 0,
"explanation":"i_CP = [(500.000 − 490.000) / 490.000] × (360 / 90) × 100 = (10.000 / 490.000) × 4 × 100 = 8,16%/năm."
  },
  {
"id":"calc_q56",
"chapter": 2,
"clipId":"calc_06",
"formulaId":"c_cp",
"formulaHint":"P = F / [1 + i_CP × (n / 360)]",
"section":"CT 6 · Bài toán ngược định giá mua Thương phiếu",
"difficulty":"Vận dụng",
"question":"Doanh nghiệp phát hành thương phiếu kỳ hạn 180 ngày, mệnh giá 1.000.000 USD. Để nhà đầu tư đạt lợi suất năm 8,00%/năm (cơ sở 360 ngày), giá bán P bằng:",
"options": [
"960.000 USD",
"961.538 USD",
"925.926 USD",
"980.392 USD"
    ],
"answer": 1,
"explanation":"P = F / [1 + 0,08 × (180 / 360)] = 1.000.000 / 1,04 = 961.538 USD (bẫy: không lấy 1.000.000 × 0,96 = 960.000 USD!)."
  },
  {
"id":"cq_06_5",
"chapter": 2,
"clipId":"calc_06",
"formulaId":"c_cp",
"formulaHint":"Theo giáo trình 20: Lợi tức Chấp phiếu Ngân hàng (CPNH) tính tương tự đầu tư Thương phiếu!",
"section":"CT 6 · Chấp phiếu Ngân hàng",
"difficulty":"Trung bình",
"question":"Một Chấp phiếu Ngân hàng (CPNH) mệnh giá 300.000 USD, kỳ hạn 90 ngày được nhà đầu tư mua lại với giá 295.500 USD và giữ đến đáo hạn. Lợi suất năm (360 ngày) là:",
"options": [
"6,00%/năm",
"6,18%/năm",
"6,09%/năm",
"5,91%/năm"
    ],
"answer": 2,
"explanation":"Lợi tức CPNH tính tương tự Thương phiếu: i = [(300.000 − 295.500) / 295.500] × (360 / 90) × 100 = (4.500 / 295.500) × 4 × 100 = 6,09%/năm."
  },
  {
"id":"cq_06_6",
"chapter": 2,
"clipId":"calc_06",
"formulaId":"c_cp",
"formulaHint":"Cẩn thận bẫy quy ước 360 ngày của Thương phiếu vs 365 ngày!",
"section":"CT 6 · Bẫy quy ước 360 ngày vs 365 ngày",
"difficulty":"Vận dụng",
"question":"Thương phiếu mệnh giá 200.000 USD, kỳ hạn 60 ngày, giá bán 197.600 USD. So với tính theo 365 ngày (7,39%), lợi suất tính đúng theo quy ước 360 ngày là:",
"options": [
"6,08%/năm",
"7,20%/năm",
"7,49%/năm",
"7,29%/năm"
    ],
"answer": 3,
"explanation":"i_CP (360 ngày) = [(200.000 − 197.600) / 197.600] × (360 / 60) × 100 = (2.400 / 197.600) × 6 × 100 = 7,29%/năm."
  },
  {
"id":"calc_q31",
"chapter": 4,
"clipId":"calc_07",
"formulaId":"c_mb_taccount",
"formulaHint":"MB = C + R ; Rút tiền mặt ➔ C tăng đúng bằng R giảm ➔ ΔMB = 0",
"section":"CT 7 · Tổ hợp OMO, Chiết khấu & Rút tiền mặt",
"difficulty":"Vận dụng",
"question":"NHTW mua 600 tỷ trái phiếu trên OMO, đồng thời các NHTM trả nợ 150 tỷ khoản vay cho NHTW và công chúng rút 200 tỷ tiền mặt. Cơ sở tiền tệ MB thay đổi ròng:",
"options": [
"Tăng 450 tỷ đồng",
"Tăng 250 tỷ đồng",
"Tăng 650 tỷ đồng",
"Tăng 600 tỷ đồng"
    ],
"answer": 0,
"explanation":"Mua OMO (+600) − NHTM trả nợ vay (−150) + Công chúng rút tiền mặt (0, vì C +200 và R −200 triệt tiêu nhau) = +450 tỷ đồng."
  },
  {
"id":"calc_q32",
"chapter": 4,
"clipId":"calc_07",
"formulaId":"c_mb_taccount",
"formulaHint":"OMO bán (−R, −MB) ; NHTW cho NHTM vay (+R, +MB)",
"section":"CT 7 · OMO bán & Cho vay thanh khoản NHTM",
"difficulty":"Cơ bản",
"question":"NHTW bán 400 tỷ đồng chứng khoán trên thị trường mở, đồng thời cấp khoản vay mới 100 tỷ đồng cho các NHTM. Cơ sở tiền tệ MB sẽ biến động:",
"options": [
"Giảm 500 tỷ đồng",
"Giảm 300 tỷ đồng",
"Tăng 300 tỷ đồng",
"Tăng 500 tỷ đồng"
    ],
"answer": 1,
"explanation":"Bán chứng khoán (−400 tỷ) và cấp khoản vay cho NHTM (+100 tỷ) ➔ ΔMB = −400 + 100 = −300 tỷ (giảm 300 tỷ đồng)."
  },
  {
"id":"calc_q94",
"chapter": 4,
"clipId":"calc_07",
"formulaId":"c_mb_taccount",
"formulaHint":"ΔMB = Δ(Mua ròng OMO) + Δ(Cho vay NHTM); rút tiền mặt có ΔMB = 0",
"section":"CT 7 · Tổ hợp 3 giao dịch trên Tài khoản Chữ T",
"difficulty":"Trung bình",
"question":"Trong tuần, NHTW mua 3.000 tỷ chứng khoán trên OMO, thu hồi 1.000 tỷ khoản vay từ NHTM và công chúng rút 5.000 tỷ tiền mặt. Cơ sở tiền tệ MB thay đổi ròng:",
"options": [
"Giảm 3.000 tỷ đồng",
"Tăng 7.000 tỷ đồng",
"Tăng 2.000 tỷ đồng",
"Tăng 4.000 tỷ đồng"
    ],
"answer": 2,
"explanation":"Mua OMO (+3.000) − Thu hồi vay NHTM (−1.000) + Rút tiền mặt (0) = +2.000 tỷ đồng."
  },
  {
"id":"cq_07_4",
"chapter": 4,
"clipId":"calc_07",
"formulaId":"c_mb_taccount",
"formulaHint":"Theo Mua chứng khoán tăng R (+MB), Bán chứng khoán giảm R (−MB)",
"section":"CT 7 · Bài mẫu (OMO Tài khoản Chữ T)",
"difficulty":"Cơ bản",
"question":"NHTW mua trái phiếu trị giá 100.000 USD từ một ngân hàng, sau đó bán lại chứng khoán trị giá 500.000 USD cho các ngân hàng. Tác động ròng lên dự trữ R và MB là:",
"options": [
"Tăng 400.000 USD",
"Không thay đổi",
"Giảm 600.000 USD",
"Giảm 400.000 USD"
    ],
"answer": 3,
"explanation":"Mua trái phiếu (+100.000) làm tăng R và MB; bán chứng khoán (−500.000) làm giảm R và MB ➔ ΔR = ΔMB = +100.000 − 500.000 = −400.000 USD."
  },
  {
"id":"cq_07_5",
"chapter": 4,
"clipId":"calc_07",
"formulaId":"c_mb_taccount",
"formulaHint":"giáo trình: MB thay đổi tỷ lệ 1:1 với sự thay đổi trong khoản vay từ NHTW",
"section":"CT 7 · Bài mẫu (Vay & Trả nợ NHTW 1:1)",
"difficulty":"Trung bình",
"question":"NHTW cấp khoản vay 200.000 USD cho hệ thống NHTM, sau đó các NHTM thanh toán lại 80.000 USD tiền vay cho NHTW. Cơ sở tiền tệ MB thay đổi ròng:",
"options": [
"Tăng 120.000 USD",
"Giảm 120.000 USD",
"Tăng 280.000 USD",
"Không thay đổi"
    ],
"answer": 0,
"explanation":"Theo nguyên tắc 1:1 trên bảng cân đối NHTW: cấp vay (+200.000) rồi NHTM trả nợ (−80.000) ➔ ΔMB = +120.000 USD."
  },
  {
"id":"cq_07_6",
"chapter": 4,
"clipId":"calc_07",
"formulaId":"c_mb_taccount",
"formulaHint":"giáo trình: Khi dân rút tiền mặt Tết, C tăng bằng lượng R giảm ➔ MB giữ nguyên!",
"section":"CT 7 · Bẫy Rút tiền mặt dịp Tết",
"difficulty":"Vận dụng",
"question":"Ban đầu C = 1.000 tỷ và R = 400 tỷ (MB = 1.400 tỷ). Dịp Tết Nguyên Đán, công chúng rút 100 tỷ tiền mặt để mua sắm và lì xì. Giá trị mới của C, R và MB là:",
"options": [
"C = 1.100; R = 400; MB = 1.500",
"C = 1.100; R = 300; MB = 1.400",
"C = 900; R = 300; MB = 1.200",
"C = 1.100; R = 300; MB = 1.300"
    ],
"answer": 1,
"explanation":"Theo Bảng 4.9: Tiền mặt lưu hành C tăng +100 tỷ lên 1.100 tỷ, Dự trữ R giảm −100 tỷ còn 300 tỷ ➔ MB = 1.100 + 300 = 1.400 tỷ (không đổi!)."
  },
  {
"id":"calc_q29",
"chapter": 4,
"clipId":"calc_08",
"formulaId":"c_simple_mult",
"formulaHint":"1 NH đơn lẻ giữ lại rr × ΔD0 và chỉ cho vay tối đa phần còn lại (1 − rr) × ΔD0",
"section":"CT 8 · Bẫy 1 Ngân hàng đơn lẻ vs Cả hệ thống",
"difficulty":"Vận dụng",
"question":"Tỷ lệ dự trữ bắt buộc rr = 20%, không có dự trữ dư thừa. Khi MỘT ngân hàng đơn lẻ nhận thêm 100 tỷ đồng tiền gửi mới, riêng ngân hàng đó có thể cho vay tối đa:",
"options": [
"500 tỷ đồng",
"400 tỷ đồng",
"80 tỷ đồng",
"20 tỷ đồng"
    ],
"answer": 2,
"explanation":"Một ngân hàng đơn lẻ phải trích 20% dự trữ bắt buộc (= 20 tỷ) nên chỉ được cho vay phần còn lại = 100 × (1 − 0,20) = 80 tỷ đồng."
  },
  {
"id":"calc_q30",
"chapter": 4,
"clipId":"calc_08",
"formulaId":"c_simple_mult",
"formulaHint":"m = 1 / rr ; ΔD = (1 / rr) × ΔR",
"section":"CT 8 · Tạo tiền gửi giản đơn (rr = 25%)",
"difficulty":"Cơ bản",
"question":"Trong mô hình tạo tiền giản đơn (R = RR, cho vay 100% chuyển khoản) với rr = 25%. Khi dự trữ hệ thống tăng thêm ΔR = 250 tỷ đồng, tổng tiền gửi mở rộng ΔD bằng:",
"options": [
"187,5 tỷ đồng",
"625,0 tỷ đồng",
"1.250 tỷ đồng",
"1.000 tỷ đồng"
    ],
"answer": 3,
"explanation":"Số nhân tiền gửi giản đơn m = 1 / 0,25 = 4. Tổng tiền gửi tạo ra ΔD = 4 × 250 = 1.000 tỷ đồng."
  },
  {
"id":"calc_q91",
"chapter": 4,
"clipId":"calc_08",
"formulaId":"c_simple_mult",
"formulaHint":"1 NH cho vay = (1 − rr) × D0 ; Cả hệ thống tạo tiền gửi = (1 / rr) × ΔR",
"section":"CT 8 · So sánh Ngân hàng A và Toàn hệ thống",
"difficulty":"Trung bình",
"question":"Ngân hàng A nhận khoản tiền gửi mới 1.000 tỷ đồng với rr = 10% (không giữ dự trữ dư thừa, cho vay chuyển khoản 100%). NH A cho vay và tổng tiền gửi cả hệ thống là:",
"options": [
"NH A vay 900 tỷ; Hệ thống 10.000 tỷ",
"NH A vay 10.000 tỷ; Hệ thống 10.000 tỷ",
"NH A vay 900 tỷ; Hệ thống 9.000 tỷ",
"NH A vay 100 tỷ; Hệ thống 1.000 tỷ"
    ],
"answer": 0,
"explanation":"NH A giữ lại 10% (= 100 tỷ) và cho vay 900 tỷ; qua vòng quay liên ngân hàng, tổng tiền gửi của cả hệ thống đạt (1 / 0,10) × 1.000 = 10.000 tỷ đồng."
  },
  {
"id":"calc_q92",
"chapter": 4,
"clipId":"calc_08",
"formulaId":"c_simple_mult",
"formulaHint":"ΔD = (1 / rr) × ΔR",
"section":"CT 8 · Tạo tiền gửi giản đơn (rr = 15%)",
"difficulty":"Cơ bản",
"question":"Hệ thống NHTM nhận thêm dự trữ ban đầu ΔR = 12.000 tỷ đồng với tỷ lệ dự trữ bắt buộc rr = 15% (không dự trữ dư thừa, cho vay chuyển khoản 100%). Tổng tiền gửi tạo ra là:",
"options": [
"180.000 tỷ đồng",
"80.000 tỷ đồng",
"68.000 tỷ đồng",
"48.000 tỷ đồng"
    ],
"answer": 1,
"explanation":"ΔD = (1 / 0,15) × 12.000 = 80.000 tỷ đồng."
  },
  {
"id":"cq_08_5",
"chapter": 4,
"clipId":"calc_08",
"formulaId":"c_simple_mult",
"formulaHint":"Theo Bảng 4.10 (): NH A vay 90%, NH B vay 90% của 90%, tổng D = (1/10%) × 100.000",
"section":"CT 8 · Bài mẫu (Bảng 4.10: rr = 10%)",
"difficulty":"Trung bình",
"question":"Có 100.000 USD gửi vào Ngân hàng A với rr = 10% (R = RR, cho vay chuyển khoản 100%). Mức cho vay của Ngân hàng B và tổng tiền gửi D của cả hệ thống lần lượt là:",
"options": [
"NH B: 90.000 USD; Tổng D: 1.000.000 USD",
"NH B: 81.000 USD; Tổng D: 900.000 USD",
"NH B: 81.000 USD; Tổng D: 1.000.000 USD",
"NH B: 72.900 USD; Tổng D: 1.000.000 USD"
    ],
"answer": 2,
"explanation":"Theo NH A nhận 100.000, giữ 10.000, cho vay 90.000. NH B nhận 90.000, giữ 9.000, cho vay 81.000 USD. Tổng D = (1/0,10) × 100.000 = 1.000.000 USD."
  },
  {
"id":"cq_08_6",
"chapter": 4,
"clipId":"calc_08",
"formulaId":"c_simple_mult",
"formulaHint":"Từ D = (1 / rr) × R ➔ rr = R / D",
"section":"CT 8 · Bài toán ngược tìm tỷ lệ dự trữ bắt buộc rr",
"difficulty":"Vận dụng",
"question":"Trong mô hình tạo tiền giản đơn, khi lượng dự trữ tăng thêm ΔR = 500 tỷ đồng, tổng tiền gửi toàn hệ thống mở rộng thêm ΔD = 4.000 tỷ đồng. Tỷ lệ dự trữ bắt buộc rr bằng:",
"options": [
"10,0%",
"8,0%",
"15,0%",
"12,5%"
    ],
"answer": 3,
"explanation":"Số nhân tiền gửi m = 4.000 / 500 = 8 ➔ rr = 1 / 8 = 0,125 = 12,5%."
  },
  {
"id":"calc_q33",
"chapter": 4,
"clipId":"calc_09",
"formulaId":"c_m1_mult",
"formulaHint":"m1 = (1 + c) / (rr + e + c)",
"section":"CT 9 · Tính số nhân tiền mở rộng m1",
"difficulty":"Cơ bản",
"question":"Cho tỷ lệ dự trữ bắt buộc rr = 10%, tỷ lệ dự trữ dư thừa e = 5% và tỷ lệ tiền mặt so với tiền gửi thanh toán c = 0,35. Số nhân tiền m1 bằng:",
"options": [
"2,70",
"3,38",
"2,00",
"4,50"
    ],
"answer": 0,
"explanation":"m1 = (1 + 0,35) / (0,10 + 0,05 + 0,35) = 1,35 / 0,50 = 2,70."
  },
  {
"id":"calc_q34",
"chapter": 4,
"clipId":"calc_09",
"formulaId":"c_m1_mult",
"formulaHint":"M1 = m1 × MB ➔ ΔMB = ΔM1 / m1",
"section":"CT 9 · Bài toán ngược tìm ΔMB cần bơm",
"difficulty":"Vận dụng",
"question":"Biết rr = 10%, e = 0%, c = 0,40. Để cung tiền M1 tăng thêm đúng 560 tỷ đồng thông qua hoạt động thị trường mở (OMO), NHTW cần mua bao nhiêu trái phiếu?",
"options": [
"280 tỷ đồng",
"200 tỷ đồng",
"140 tỷ đồng",
"560 tỷ đồng"
    ],
"answer": 1,
"explanation":"m1 = (1 + 0,40) / (0,10 + 0 + 0,40) = 1,40 / 0,50 = 2,80. Do ΔM1 = m1 × ΔMB nên ΔMB = 560 / 2,80 = 200 tỷ đồng."
  },
  {
"id":"calc_q97",
"chapter": 4,
"clipId":"calc_09",
"formulaId":"c_m1_mult",
"formulaHint":"m1 = (1 + c) / (rr + e + c) ; M1 = m1 × MB",
"section":"CT 9 · Tính đồng thời m1 và M1",
"difficulty":"Cơ bản",
"question":"Cho rr = 8%, e = 2%, c = 30% và cơ sở tiền tệ MB = 1.600 tỷ đồng. Số nhân tiền m1 và khối cung tiền M1 lần lượt là:",
"options": [
"m1 = 3,00; M1 = 4.800 tỷ",
"m1 = 2,50; M1 = 4.000 tỷ",
"m1 = 3,25; M1 = 5.200 tỷ",
"m1 = 3,50; M1 = 5.600 tỷ"
    ],
"answer": 2,
"explanation":"m1 = (1 + 0,30) / (0,08 + 0,02 + 0,30) = 1,30 / 0,40 = 3,25. M1 = 3,25 × 1.600 = 5.200 tỷ đồng."
  },
  {
"id":"calc_q98",
"chapter": 4,
"clipId":"calc_09",
"formulaId":"c_m1_mult",
"formulaHint":"Tính c = C / D và e = ER / D trước khi thay vào m1",
"section":"CT 9 · Tính m1 từ số tuyệt đối C, D, ER",
"difficulty":"Trung bình",
"question":"Cho C = 400 tỷ, D = 2.000 tỷ, dự trữ vượt mức ER = 100 tỷ và tỷ lệ dự trữ bắt buộc rr = 10%. Số nhân tiền m1 (làm tròn 2 chữ số) bằng:",
"options": [
"3,00",
"4,00",
"2,86",
"3,43"
    ],
"answer": 3,
"explanation":"c = 400 / 2.000 = 0,20; e = 100 / 2.000 = 0,05. m1 = (1 + 0,20) / (0,10 + 0,05 + 0,20) = 1,20 / 0,35 = 3,43."
  },
  {
"id":"cq_09_5",
"chapter": 4,
"clipId":"calc_09",
"formulaId":"c_m1_mult",
"formulaHint":"giáo trình: c = C/D, e = ER/D, m1 = (1 + c) / (rr + e + c)",
"section":"CT 9 · Bài mẫu giáo trình (ER lớn hơn D)",
"difficulty":"Trung bình",
"question":"Cho rr = 10%, tiền lưu thông C = 1.200.000 USD, tiền gửi thanh toán D = 1.600.000 USD và dự trữ vượt mức ER = 2.500.000 USD. Số nhân tiền m1 gần nhất với:",
"options": [
"0,73",
"1,75",
"2,41",
"1,45"
    ],
"answer": 0,
"explanation":"c = 1.200.000 / 1.600.000 = 0,75; e = 2.500.000 / 1.600.000 = 1,5625. m1 = (1 + 0,75) / (0,10 + 1,5625 + 0,75) = 1,75 / 2,4125 = 0,7254 ≈ 0,73."
  },
  {
"id":"cq_09_6",
"chapter": 4,
"clipId":"calc_09",
"formulaId":"c_m1_mult",
"formulaHint":"Khi rr tăng, mẫu số tăng làm m1 giảm và cung tiền M1 thu hẹp",
"section":"CT 9 · Tác động tăng rr lên M1 (MB không đổi)",
"difficulty":"Vận dụng",
"question":"Biết c = 0,20, e = 0,05 và MB = 1.000 tỷ đồng không đổi. Nếu NHTW tăng tỷ lệ dự trữ bắt buộc rr từ 5% lên 15%, cung tiền M1 sẽ biến động:",
"options": [
"Tăng 1.000 tỷ đồng",
"Giảm 1.000 tỷ đồng",
"Giảm 500 tỷ đồng",
"Giảm 250 tỷ đồng"
    ],
"answer": 1,
"explanation":"Khi rr = 5%: m1 = 1,20 / 0,30 = 4,00 ➔ M1 = 4.000 tỷ. Khi rr = 15%: m1 = 1,20 / 0,40 = 3,00 ➔ M1 = 3.000 tỷ. Vậy M1 giảm 1.000 tỷ đồng."
  },
  {
"id":"calc_q99",
"chapter": 4,
"clipId":"calc_10",
"formulaId":"c_m2_mult",
"formulaHint":"m2 = (1 + c + t + f) / (rr + e + c)",
"section":"CT 10 · Tính số nhân tiền mở rộng m2",
"difficulty":"Cơ bản",
"question":"Cho c = 0,20; rr = 0,10; e = 0,05; tỷ lệ tiền gửi tiết kiệm t = 1,50 và tỷ lệ quỹ thị trường tiền tệ f = 0,10. Số nhân tiền m2 bằng:",
"options": [
"5,60",
"3,43",
"8,00",
"7,43"
    ],
"answer": 2,
"explanation":"m2 = (1 + 0,20 + 1,50 + 0,10) / (0,10 + 0,05 + 0,20) = 2,80 / 0,35 = 8,00."
  },
  {
"id":"cq_10_2",
"chapter": 4,
"clipId":"calc_10",
"formulaId":"c_m2_mult",
"formulaHint":"Tính c=C/D, e=ER/D, t=T/D, f=MMF/D trước khi thay vào m2",
"section":"CT 10 · Tính m2 từ số tuyệt đối C, D, ER, T, MMF",
"difficulty":"Trung bình",
"question":"Cho (tỷ): C = 300; D = 1.000; ER = 50; T = 1.200; MMF = 250 và rr = 10%. Số nhân tiền m2 (làm tròn 2 chữ số) bằng:",
"options": [
"5,50",
"2,89",
"6,88",
"6,11"
    ],
"answer": 3,
"explanation":"c = 0,30; e = 0,05; t = 1,20; f = 0,25. m2 = (1 + 0,30 + 1,20 + 0,25) / (0,10 + 0,05 + 0,30) = 2,75 / 0,45 = 6,11."
  },
  {
"id":"cq_10_3",
"chapter": 4,
"clipId":"calc_10",
"formulaId":"c_m2_mult",
"formulaHint":"M2 = m2 × MB",
"section":"CT 10 · Tính đồng thời m2 và khối tiền M2",
"difficulty":"Cơ bản",
"question":"Cho c = 0,25; rr = 0,10; e = 0,05; t = 1,00; f = 0,20 và cơ sở tiền tệ MB = 1.200 tỷ đồng. Cung tiền M2 bằng:",
"options": [
"7.350 tỷ đồng",
"6.125 tỷ đồng",
"3.750 tỷ đồng",
"8.400 tỷ đồng"
    ],
"answer": 0,
"explanation":"m2 = (1 + 0,25 + 1,00 + 0,20) / (0,10 + 0,05 + 0,25) = 2,45 / 0,40 = 6,125. M2 = 6,125 × 1.200 = 7.350 tỷ đồng."
  },
  {
"id":"cq_10_4",
"chapter": 4,
"clipId":"calc_10",
"formulaId":"c_m2_mult",
"formulaHint":"giáo trình: t = T / D ; f = MMF / D ; m2 = (1 + c + t + f) / (rr + e + c)",
"section":"CT 10 · Bài mẫu giáo trình (tính tỷ lệ t, f & m2)",
"difficulty":"Trung bình",
"question":"Cho rr = 10%, C = 1.200.000, D = 1.600.000, ER = 2.500.000, T = 4.000.000 và MMF = 200.000 USD. Tổng (t + f) và số nhân m2 xấp xỉ:",
"options": [
"t + f = 2,500; m2 ≈ 1,45",
"t + f = 2,625; m2 ≈ 1,81",
"t + f = 2,625; m2 ≈ 2,41",
"t + f = 1,625; m2 ≈ 1,81"
    ],
"answer": 1,
"explanation":"t = 4.000.000 / 1.600.000 = 2,50; f = 200.000 / 1.600.000 = 0,125 ➔ t + f = 2,625. Với c = 0,75 và e = 1,5625: m2 = 4,375 / 2,4125 = 1,8135 ≈ 1,81."
  },
  {
"id":"cq_10_5",
"chapter": 4,
"clipId":"calc_10",
"formulaId":"c_m2_mult",
"formulaHint":"MB = M2 / m2",
"section":"CT 10 · Bài toán ngược tìm cơ sở tiền tệ MB",
"difficulty":"Vận dụng",
"question":"Biết c = 0,20; rr = 0,10; e = 0,10; t = 1,40; f = 0,20 và khối cung tiền M2 = 14.000 tỷ đồng. Cơ sở tiền tệ MB bằng:",
"options": [
"1.750 tỷ đồng",
"2.500 tỷ đồng",
"2.000 tỷ đồng",
"4.000 tỷ đồng"
    ],
"answer": 2,
"explanation":"m2 = (1 + 0,20 + 1,40 + 0,20) / (0,10 + 0,10 + 0,20) = 2,80 / 0,40 = 7,00. Do M2 = m2 × MB nên MB = 14.000 / 7,00 = 2.000 tỷ đồng."
  },
  {
"id":"cq_10_6",
"chapter": 4,
"clipId":"calc_10",
"formulaId":"c_m2_mult",
"formulaHint":"1 + c + t + f = m2 × (rr + e + c)",
"section":"CT 10 · Bài toán ngược tìm tỷ lệ tiền gửi tiết kiệm t",
"difficulty":"Vận dụng",
"question":"Biết số nhân tiền m2 = 5,00; c = 0,30; rr = 0,10; e = 0,10 và f = 0,20. Tỷ lệ tiền gửi tiết kiệm so với tiền gửi thanh toán (t) bằng:",
"options": [
"1,20",
"1,50",
"0,80",
"1,00"
    ],
"answer": 3,
"explanation":"Mẫu số rr + e + c = 0,50 ➔ Tử số = m2 × 0,50 = 5,00 × 0,50 = 2,50. Vậy t = 2,50 − (1 + 0,30 + 0,20) = 1,00."
  },
  {
"id":"calc_q35",
"chapter": 4,
"clipId":"calc_11",
"formulaId":"c_fisher_mv",
"formulaHint":"Md × V = P × Y ➔ V = (P × Y) / Md",
"section":"CT 11 · Tính vòng quay tiền V (Cơ bản)",
"difficulty":"Cơ bản",
"question":"Theo phương trình trao đổi Irving Fisher, tổng thu nhập danh nghĩa P × Y = 6.000 tỷ đồng và lượng tiền lưu thông Md = 1.500 tỷ đồng. Vòng quay của tiền V là:",
"options": [
"4,0 vòng/năm",
"0,25 vòng/năm",
"4,5 vòng/năm",
"9,0 vòng/năm"
    ],
"answer": 0,
"explanation":"V = (P × Y) / Md = 6.000 / 1.500 = 4,0 vòng/năm."
  },
  {
"id":"calc_q100",
"chapter": 4,
"clipId":"calc_11",
"formulaId":"c_fisher_mv",
"formulaHint":"V = (P × Y) / Md",
"section":"CT 11 · Tính vòng quay của tiền V",
"difficulty":"Cơ bản",
"question":"Nền kinh tế có tổng thu nhập danh nghĩa P × Y = 12.000 tỷ đồng và số lượng tiền lưu thông Md = 2.400 tỷ đồng. Vòng quay của tiền V bằng:",
"options": [
"4,0 vòng/năm",
"5,0 vòng/năm",
"6,0 vòng/năm",
"0,2 vòng/năm"
    ],
"answer": 1,
"explanation":"V = 12.000 / 2.400 = 5,0 vòng/năm."
  },
  {
"id":"cq_11_3",
"chapter": 4,
"clipId":"calc_11",
"formulaId":"c_fisher_mv",
"formulaHint":"giáo trình: Tính P × Y (chú ý đơn vị đồng vs triệu đồng) rồi chia cho Md",
"section":"CT 11 · Bài mẫu giáo trình (Quy đổi đơn vị đồng)",
"difficulty":"Trung bình",
"question":"Nền kinh tế có tổng sản lượng Y = 5.000 đơn vị, giá cả trung bình P = 2.000 đồng và lượng tiền trong lưu thông Md = 2 triệu đồng. Vòng quay của tiền V bằng:",
"options": [
"4,0 vòng/năm",
"2,5 vòng/năm",
"5,0 vòng/năm",
"10,0 vòng/năm"
    ],
"answer": 2,
"explanation":"Tổng thu nhập danh nghĩa P × Y = 2.000 × 5.000 = 10.000.000 đồng (10 triệu đồng). V = 10 triệu / 2 triệu = 5,0 vòng/năm."
  },
  {
"id":"cq_11_4",
"chapter": 4,
"clipId":"calc_11",
"formulaId":"c_fisher_mv",
"formulaHint":"Md = (1 / V) × P × Y",
"section":"CT 11 · Bài toán ngược tìm cầu tiền Md",
"difficulty":"Trung bình",
"question":"Biết tổng sản lượng Y = 8.000 đơn vị, mức giá trung bình P = 2.500 đồng và vòng quay tiền V = 4 vòng/năm. Lượng tiền cần thiết cho lưu thông Md là:",
"options": [
"4,0 triệu đồng",
"20,0 triệu đồng",
"6,25 triệu đồng",
"5,0 triệu đồng"
    ],
"answer": 3,
"explanation":"P × Y = 2.500 × 8.000 = 20.000.000 đồng = 20 triệu đồng. Md = (1 / 4) × 20 triệu = 5,0 triệu đồng."
  },
  {
"id":"cq_11_5",
"chapter": 4,
"clipId":"calc_11",
"formulaId":"c_fisher_mv",
"formulaHint":"Y = (Md × V) / P",
"section":"CT 11 · Bài toán ngược tìm tổng sản lượng Y",
"difficulty":"Vận dụng",
"question":"Theo phương trình trao đổi Irving Fisher, biết Md = 2.000 triệu đồng, vòng quay tiền V = 5 vòng/năm và giá cả trung bình P = 2,5 triệu đồng/sản phẩm. Tổng sản lượng Y là:",
"options": [
"4.000 sản phẩm",
"2.500 sản phẩm",
"5.000 sản phẩm",
"1.600 sản phẩm"
    ],
"answer": 0,
"explanation":"Md × V = 2.000 × 5 = 10.000 triệu đồng. Sản lượng Y = 10.000 triệu / 2,5 triệu = 4.000 sản phẩm."
  },
  {
"id":"cq_11_6",
"chapter": 4,
"clipId":"calc_11",
"formulaId":"c_fisher_mv",
"formulaHint":"giáo trình: Khi V không đổi, Md = (1/V) × (P × Y) là hàm tuyến tính của thu nhập danh nghĩa",
"section":"CT 11 · Thay đổi cầu tiền Md khi P×Y tăng (V cố định)",
"difficulty":"Vận dụng",
"question":"Theo Fisher, giả định vòng quay tiền V = 5 không đổi và lãi suất không ảnh hưởng đến cầu tiền. Khi P × Y tăng từ 10.000 tỷ lên 12.500 tỷ đồng, cầu tiền Md:",
"options": [
"Tăng thêm 2.500 tỷ đồng",
"Tăng thêm 500 tỷ đồng",
"Tăng thêm 1.000 tỷ đồng",
"Giữ nguyên 2.000 tỷ đồng"
    ],
"answer": 1,
"explanation":"Ban đầu Md = (1/5) × 10.000 = 2.000 tỷ. Sau đó Md = (1/5) × 12.500 = 2.500 tỷ ➔ Cầu tiền tăng thêm 500 tỷ đồng."
  }
];

  // ============================================================================
  // 11 CÂU THỬ THÁCH NHẬN DIỆN NHANH CÔNG THỨC (1 CÂU / CÔNG THỨC)
  // ============================================================================
  window.TTNH_FORMULA_QUIZ = [
  {
"id":"fq01",
"chapter": 1,
"clipId":"calc_01",
"scenario":"Đề cho giá trị nhà, xe, tiền gửi ngân hàng và khoản nợ vay ngân hàng, yêu cầu tính Giá trị Tài sản thuần (Net Worth).",
"options": [
"Tổng Tài sản − Tổng Nợ phải trả",
"Tiền mặt + Tiền gửi thanh toán",
"Tổng Tài sản + Tổng Nợ phải trả",
"Tiền gửi tiết kiệm − Tiền mặt"
    ],
"answer": 0,
"why":"giáo trình Chương 1: Giá trị Tài sản thuần (Net Worth) = Tổng Tài sản − Nợ phải trả."
  },
  {
"id":"fq02",
"chapter": 1,
"clipId":"calc_02",
"scenario":"Đề cho tiền mặt lưu thông (C), dự trữ tại NHTW (R), tiền gửi không kỳ hạn (D), tiết kiệm (T), MMF, K và S để tính các khối cung tiền.",
"options": [
"M0 = C + R ; M1 = C + D ; M2 = M1 + T + MMF + K",
"M0 = C + R ; M1 = C + D ; M2 = M1 + T + MMF",
"M0 = C + D ; M1 = C + R ; M2 = M1 + T + K + S",
"M0 = R + D ; M1 = C + D + T ; M2 = M1 + MMF + K"
    ],
"answer": 1,
"why":"Chương 1: M0/MB = C + R; M1 = C + D; M2 = M1 + T + MMF; M3 = M2 + K; M4 = M3 + S."
  },
  {
"id":"fq03",
"chapter": 2,
"clipId":"calc_03",
"scenario":"Mua Tín phiếu Kho bạc mệnh giá F với giá chiết khấu P, kỳ hạn n ngày và NẮM GIỮ ĐẾN ĐÁO HẠN.",
"options": [
"i = [(P − F) / F] × (n / 360)",
"i = [(F − P) / F] × (n / 365)",
"i = [(F − P) / P] × (360 / n)",
"i = [(F + P) / P] × (360 / n) + 1"
    ],
"answer": 2,
"why":"Chương 2: Lãi suất chiết khấu TPKB giữ đến đáo hạn chia cho giá mua P, nhân (360/n) hoặc (365/n) theo góc độ đầu tư."
  },
  {
"id":"fq04",
"chapter": 2,
"clipId":"calc_04",
"scenario":"Mua TPKB kỳ hạn gốc 91 ngày (mệnh giá F) với giá PP, sau 60 ngày BÁN TRƯỚC ĐÁO HẠN với giá SP.",
"options": [
"Y_T = [(F − PP) / PP] × (365 / 91)",
"Y_T = [(F − SP) / F] × (360 / 60)",
"Y_T = [(SP − PP) / F] × (365 / 91)",
"Y_T = [(SP − PP) / PP] × (365 / 60)"
    ],
"answer": 3,
"why":"Chương 2: Bán trước đáo hạn dùng giá bán SP (bỏ F), số ngày thực nắm 60 ngày (bỏ 91 ngày) và cơ sở 365 ngày."
  },
  {
"id":"fq05",
"chapter": 2,
"clipId":"calc_05",
"scenario":"Mua chứng khoán theo Hợp đồng Mua lại (Repo) ở mức giá ban đầu và thỏa thuận bán lại sau n ngày tại mức giá cao hơn.",
"options": [
"i_repo = [(Giá mua lại − Giá bán) / Giá bán] × (360 / n)",
"i_repo = [(Giá mua lại − Giá bán) / Giá mua lại] × (n / 360)",
"i_repo = [(Giá bán − Giá mua lại) / Giá bán] × (365 / n)",
"i_repo = [(Giá mua lại + Giá bán) / Giá bán] × (360 / n)"
    ],
"answer": 0,
"why":"giáo trình Chương 2: Lợi suất Repo = [(Giá mua lại − Giá bán ban đầu) / Giá bán ban đầu] × (360 / n)."
  },
  {
"id":"fq06",
"chapter": 2,
"clipId":"calc_06",
"scenario":"Đầu tư Thương phiếu (≤ 270 ngày, không trả lãi trực tiếp) hoặc Chấp phiếu Ngân hàng giữ đến đáo hạn với mệnh giá F, giá mua P, kỳ hạn n ngày.",
"options": [
"i_CP = [(F − P) / F] × (n / 360)",
"i_CP = [(F − P) / P] × (360 / n)",
"i_CP = [(P − F) / P] × (365 / n)",
"i_CP = [(F + P) / F] × (360 / n)"
    ],
"answer": 1,
"why":"& 20 Chương 2: Lợi suất Thương phiếu và Chấp phiếu Ngân hàng đều tính bằng [(F − P) / P] × (360 / n)."
  },
  {
"id":"fq07",
"chapter": 4,
"clipId":"calc_07",
"scenario":"NHTW mua/bán chứng khoán trên OMO, cấp/thu hồi khoản vay cho NHTM, đồng thời công chúng rút tiền mặt dịp Tết. Hỏi biến động MB.",
"options": [
"ΔMB = ΔOMO + ΔVay NHTM + ΔRút tiền mặt",
"ΔMB = ΔOMO − ΔVay NHTM − ΔRút tiền mặt",
"ΔMB = ΔOMO + ΔVay NHTM (Rút tiền mặt ➔ 0)",
"ΔMB = ΔOMO × (1 / rr) + ΔRút tiền mặt"
    ],
"answer": 2,
"why":"Chương 4: OMO và cho vay NHTM làm thay đổi R và MB tỷ lệ 1:1; công chúng rút tiền mặt làm C tăng đúng bằng R giảm nên MB không đổi."
  },
  {
"id":"fq08",
"chapter": 4,
"clipId":"calc_08",
"scenario":"Hệ thống NHTM không giữ dự trữ dư thừa (R = RR) và cho vay 100% bằng chuyển khoản, nhận thêm dự trữ ΔR với tỷ lệ dự trữ bắt buộc rr.",
"options": [
"m = 1 / rr ; ΔD = (1 / rr) × ΔR",
"m = rr ; ΔD = (1 − rr) × ΔR",
"m = 1 + rr ; ΔD = (1 + rr) × ΔR",
"m = (1 − rr) / rr ; ΔD = rr × ΔR"
    ],
"answer": 0,
"why":"Chương 4: Số nhân tiền gửi giản đơn m = 1 / rr và tổng tiền gửi tạo ra D = (1 / rr) × R."
  },
  {
"id":"fq09",
"chapter": 4,
"clipId":"calc_09",
"scenario":"Tính số nhân tiền m1 và cung tiền M1 khi biết tỷ lệ dự trữ bắt buộc (rr), tỷ lệ tiền mặt (c = C/D) và tỷ lệ dự trữ dư thừa (e = ER/D).",
"options": [
"m1 = 1 / (rr + e + c) ; M1 = m1 × MB",
"m1 = (1 + rr) / (c + e) ; M1 = m1 × MB",
"m1 = (rr + e + c) / (1 + c) ; M1 = m1 × MB",
"m1 = (1 + c) / (rr + e + c) ; M1 = m1 × MB"
    ],
"answer": 3,
"why":"Chương 4: m1 = (1 + c) / (rr + e + c) và M1 = m1 × MB."
  },
  {
"id":"fq10",
"chapter": 4,
"clipId":"calc_10",
"scenario":"Tính số nhân tiền mở rộng m2 khi có thêm tỷ lệ tiền gửi tiết kiệm có kỳ hạn (t = T/D) và tỷ lệ quỹ thị trường tiền tệ (f = MMF/D).",
"options": [
"m2 = (1 + c + t + f) / (rr + e + c)",
"m2 = (1 + c) / (rr + e + c + t + f)",
"m2 = (rr + e + c) / (1 + c + t + f)",
"m2 = (1 + c + t) / (rr + e + c + f)"
    ],
"answer": 0,
"why":"Chương 4: m2 = (1 + c + t + f) / (rr + e + c) và M2 = m2 × MB."
  },
  {
"id":"fq11",
"chapter": 4,
"clipId":"calc_11",
"scenario":"Đề cho số lượng tiền lưu thông (Md), giá cả trung bình (P) và tổng sản lượng (Y) theo Lý thuyết số lượng tiền của Irving Fisher.",
"options": [
"Md × P = V × Y ; V = (Md × P) / Y",
"Md × V = P × Y ; V = (P × Y) / Md",
"Md × Y = P × V ; V = (Md × Y) / P",
"Md = P × Y × V ; V = Md / (P × Y)"
    ],
"answer": 1,
"why":"Chương 4: Phương trình trao đổi Irving Fisher là Md × V = P × Y, suy ra V = (P × Y) / Md và Md = (1/V) × P × Y."
  }
];
})();
