// ---------- Chuyển tab ----------
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
  });
});

// ---------- Các hàm tính ----------
function calcCrCl() {
  const age = Number(document.getElementById("crcl-age").value);
  const weight = Number(document.getElementById("crcl-weight").value);
  const creat = Number(document.getElementById("crcl-creat").value);
  const sex = Number(document.getElementById("crcl-sex").value);
  const el = document.getElementById("result-crcl");

  if (!age || !weight || !creat) { el.textContent = "Vui lòng nhập đủ thông tin"; return; }
  if (age <= 0 || age >= 140 || weight <= 0 || creat <= 0) { el.textContent = "Giá trị không hợp lệ"; return; }

  const crcl = 1.2278 * sex * (140 - age) * weight / creat;
  el.textContent = crcl.toFixed(1) + " mL/phút";
}

function calcQSOFA() {
  let score = 0;
  if (document.getElementById("qsofa-rr").checked) score++;
  if (document.getElementById("qsofa-mental").checked) score++;
  if (document.getElementById("qsofa-bp").checked) score++;

  let msg = score + " điểm";
  if (score >= 2) msg += " — Nguy cơ cao, đánh giá sepsis";
  document.getElementById("result-qsofa").textContent = msg;
}

function calcCURB65() {
  let score = 0;
  ["curb-confusion", "curb-urea", "curb-rr", "curb-bp", "curb-age"].forEach(id => {
    if (document.getElementById(id).checked) score++;
  });

  let msg = score + " điểm";
  if (score <= 1) msg += " — Có thể điều trị ngoại trú";
  else if (score === 2) msg += " — Nên nhập viện";
  else msg += " — Nặng, cân nhắc ICU";
  document.getElementById("result-curb65").textContent = msg;
}

function calcCHADS() {
  const age75 = document.getElementById("age75").checked;
  const age65 = document.getElementById("age65").checked;
  const el = document.getElementById("result-chads");

  if (age75 && age65) { el.textContent = "Chỉ chọn 1 mức tuổi"; return; }

  let score = 0;
  if (document.getElementById("chf").checked) score++;
  if (document.getElementById("htn").checked) score++;
  if (age75) score += 2;
  if (document.getElementById("dm").checked) score++;
  if (document.getElementById("stroke").checked) score += 2;
  if (document.getElementById("vascular").checked) score++;
  if (age65) score++;
  if (document.getElementById("female").checked) score++;

  el.textContent = score + " điểm";
}

function calcHASBLED() {
  let score = 0;
  ["hb-htn", "hb-renal", "hb-liver", "hb-stroke", "hb-bleed",
   "hb-inr", "hb-elderly", "hb-drugs", "hb-alcohol"].forEach(id => {
    if (document.getElementById(id).checked) score++;
  });

  let msg = score + " điểm";
  if (score >= 3) msg += " — Nguy cơ chảy máu cao";
  document.getElementById("result-hasbled").textContent = msg;
}

function calcImprove() {
  let score = 0;
  const map = {
    "imp-renal1": 1, "imp-male": 1, "imp-age40": 1.5, "imp-cancer": 2,
    "imp-rheum": 2, "imp-cvc": 2, "imp-icu": 2.5, "imp-renal2": 2.5,
    "imp-liver": 2.5, "imp-age85": 3.5, "imp-plt": 4, "imp-bleed": 4,
    "imp-ulcer": 4.5
  };
  for (const id in map) {
    if (document.getElementById(id).checked) score += map[id];
  }
  let msg = score.toFixed(1) + " điểm";
  if (score >= 7) msg += " — Nguy cơ chảy máu CAO";
  else msg += " — Nguy cơ thấp";
  document.getElementById("result-improve").textContent = msg;
}

function calcWells() {
  let score = 0;
  ["w-cancer", "w-paralysis", "w-bed", "w-tender", "w-swelling",
   "w-calf", "w-pitting", "w-collateral", "w-prev"].forEach(id => {
    if (document.getElementById(id).checked) score++;
  });
  if (document.getElementById("w-alt").checked) score -= 2;

  let msg = score + " điểm";
  if (score >= 2) msg += " — DVT 'có khả năng'";
  else msg += " — DVT 'không có khả năng'";
  document.getElementById("result-wells").textContent = msg;
}

function calcNIHSS() {
  const ids = ["nih-1a","nih-1b","nih-1c","nih-2","nih-3","nih-4",
               "nih-5","nih-6","nih-7","nih-8","nih-9","nih-10","nih-11"];
  let total = 0;
  ids.forEach(id => {
    total += Number(document.getElementById(id).value) || 0;
  });

  let msg = total + " điểm";
  if (total === 0) msg += " — Không có khiếm khuyết";
  else if (total <= 4) msg += " — Nhẹ";
  else if (total <= 15) msg += " — Trung bình";
  else if (total <= 20) msg += " — Trung bình-nặng";
  else msg += " — Nặng";
  document.getElementById("result-nihss").textContent = msg;
}

function calcATS() {
  const major = document.getElementById("ats-major-shock").checked ||
                document.getElementById("ats-major-vent").checked;

  let minorCount = 0;
  ["ats-rr","ats-pf","ats-multilobar","ats-confusion","ats-urea",
   "ats-wbc","ats-plt","ats-temp","ats-hypo"].forEach(id => {
    if (document.getElementById(id).checked) minorCount++;
  });

  let msg;
  if (major) msg = "Có tiêu chuẩn CHÍNH → Viêm phổi NẶNG, cân nhắc ICU";
  else if (minorCount >= 3) msg = minorCount + " tiêu chuẩn phụ → Viêm phổi NẶNG, cân nhắc ICU";
  else msg = minorCount + " tiêu chuẩn phụ → Chưa đủ tiêu chuẩn nặng theo ATS";
  document.getElementById("result-ats").textContent = msg;
}

// ============================================================
// DỮ LIỆU KHÁNG SINH — Theo HDSD V.3.5 BVĐK Thống Nhất Đồng Nai (06/09/2023)
// ============================================================
const ABX_DATA = [
  {
    name: "Acyclovir (IV)",
    note: "Dùng ABW cho BN béo phì; Ưu tiên quản lý theo QĐ 5631/QĐ-BYT 2020.",
    regimens: [
      {
        label: "Dự phòng — Ghép tủy",
        rules: [
          { min: 50, max: Infinity, text: "250 mg/m² q12h" },
          { min: 25, max: 50, text: "125 mg/m² q12h" },
          { min: 10, max: 25, text: "125 mg/m² q24h" },
          { min: -Infinity, max: 10, text: "62.5 mg/m² q24h" }
        ],
        ihd: "Chưa ghi riêng trong bảng (tham khảo CrCl <10)",
        capd: "Chưa ghi riêng trong bảng (tham khảo CrCl <10)",
        crrt: "Chưa ghi riêng trong bảng"
      },
      {
        label: "Dự phòng — Huyết học/Ung thư",
        rules: [
          { min: 50, max: Infinity, text: "2 mg/kg q12h" },
          { min: 25, max: 50, text: "2 mg/kg q12h" },
          { min: 10, max: 25, text: "2 mg/kg q24h" },
          { min: -Infinity, max: 10, text: "1 mg/kg q24h" }
        ],
        ihd: "Chưa ghi riêng", capd: "Chưa ghi riêng", crrt: "Chưa ghi riêng"
      },
      {
        label: "Điều trị — Thông thường (HSV da/niêm mạc)",
        rules: [
          { min: 50, max: Infinity, text: "5 mg/kg q8h" },
          { min: 25, max: 50, text: "5 mg/kg q12h" },
          { min: 10, max: 25, text: "5 mg/kg q24h" },
          { min: -Infinity, max: 10, text: "2.5 mg/kg q24h" }
        ],
        ihd: "Chưa ghi riêng", capd: "Chưa ghi riêng", crrt: "Chưa ghi riêng"
      },
      {
        label: "Điều trị — Nặng (HSV CNS/lan tỏa, thủy đậu)",
        rules: [
          { min: 50, max: Infinity, text: "10 mg/kg q8h" },
          { min: 25, max: 50, text: "10 mg/kg q12h" },
          { min: 10, max: 25, text: "10 mg/kg q24h" },
          { min: -Infinity, max: 10, text: "5 mg/kg q24h" }
        ],
        ihd: "Chưa ghi riêng", capd: "Chưa ghi riêng", crrt: "Chưa ghi riêng"
      }
    ]
  },
  {
    name: "Acyclovir (PO)",
    note: "",
    regimens: [
      {
        label: "Dự phòng — Ghép tủy",
        rules: [
          { min: 50, max: Infinity, text: "800 mg q12h" },
          { min: 25, max: 50, text: "400 mg q12h" },
          { min: 10, max: 25, text: "200 mg q12h" },
          { min: -Infinity, max: 10, text: "200 mg q24h" }
        ]
      },
      {
        label: "Dự phòng — Huyết học/Ung thư",
        rules: [
          { min: 50, max: Infinity, text: "400 mg q12h" },
          { min: 25, max: 50, text: "400 mg q12h" },
          { min: 10, max: 25, text: "200 mg q12h" },
          { min: -Infinity, max: 10, text: "200 mg q24h" }
        ]
      },
      {
        label: "Điều trị — Thông thường (HSV da/niêm mạc)",
        rules: [
          { min: 25, max: Infinity, text: "400 mg q8h (Thay thế: 200 mg 5 lần/ngày)" },
          { min: 10, max: 25, text: "200 mg q8h" },
          { min: -Infinity, max: 10, text: "200 mg q12h" }
        ]
      },
      {
        label: "Điều trị — Nặng (HSV CNS/lan tỏa, thủy đậu)",
        rules: [
          { min: 25, max: Infinity, text: "800 mg q4h (hoặc 5 lần/ngày); xem xét valacyclovir nếu cần quãng liều dài hơn" },
          { min: 10, max: 25, text: "800 mg q8h" },
          { min: -Infinity, max: 10, text: "800 mg q12h" }
        ]
      }
    ]
  },
  {
    name: "Amikacin",
    note: "Dùng ABW cho BN béo phì. TDM: đáy 30 phút trước liều 4, đỉnh 30 phút sau truyền. Chế độ 1 lần/ngày: đỉnh 35–60, đáy <4 mcg/ml. Cổ điển: đỉnh 25–35 (nặng) / 15–20 (NT tiểu), đáy <4–8 mcg/ml.",
    regimens: [
      {
        label: "Liều cổ điển",
        rules: [
          { min: 60, max: Infinity, text: "5–7.5 mg/kg q8h" },
          { min: 40, max: 60, text: "5–7.5 mg/kg q12h" },
          { min: 20, max: 40, text: "5–7.5 mg/kg q24h" },
          { min: -Infinity, max: 20, text: "Liều nạp 5 mg/kg, sau đó chỉnh theo nồng độ. Thay thế: 7.5 mg/kg q48–72h" }
        ]
      },
      {
        label: "Liều cao mở rộng khoảng cách (1 lần/ngày)",
        rules: [
          { min: 60, max: Infinity, text: "15–20 mg/kg q24h" },
          { min: 40, max: 60, text: "15 mg/kg q36h" },
          { min: 30, max: 40, text: "15 mg/kg q48h" },
          { min: -Infinity, max: 30, text: "Không khuyến cáo (nếu <20: liều nạp 5 mg/kg, sau đó theo TDM)" }
        ]
      },
      {
        label: "PPID 9th Ed (mở rộng)",
        rules: [
          { min: 80, max: Infinity, text: "20 mg/kg q24h" },
          { min: 60, max: 80, text: "15 mg/kg q24h" },
          { min: 40, max: 60, text: "12 mg/kg q24h" },
          { min: 30, max: 40, text: "15 mg/kg q48h" },
          { min: 20, max: 30, text: "12 mg/kg q48h" },
          { min: 10, max: 20, text: "10 mg/kg q48h" },
          { min: -Infinity, max: 10, text: "7.5 mg/kg q48h" }
        ]
      }
    ]
  },
  {
    name: "Amoxicillin (PO)",
    note: "",
    regimens: [
      {
        label: "Thông thường / Nhiễm khuẩn",
        rules: [
          { min: 50, max: Infinity, text: "500–1000 mg q8–12h; VPCĐ: 1000 mg q8h; H. pylori: 1000 mg q12h; Dự phòng thủ thuật: 2000 mg x1" },
          { min: 30, max: 50, text: "500–1000 mg q8–12h" },
          { min: 10, max: 30, text: "250–500 mg q12h" },
          { min: -Infinity, max: 10, text: "250–500 mg q24h" }
        ],
        ihd: "250–500 mg q24h; bổ sung liều sau lọc",
        capd: "250–500 mg q12h",
        crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Amoxicillin/clavulanat (PO) — tính theo Amoxicillin",
    note: "CrCl <30: Không dùng viên hàm lượng 875 mg.",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 30, max: Infinity, text: "250–500 mg q8h hoặc 875 mg q12h" },
          { min: 10, max: 30, text: "250–500 mg q12h" },
          { min: -Infinity, max: 10, text: "250–500 mg q24h" }
        ],
        ihd: "250–500 mg q24h; bổ sung liều sau lọc",
        capd: "Không có dữ liệu",
        crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Amphotericin B (phức hợp lipid)",
    note: "Dùng ABW cho BN béo phì; Ưu tiên QĐ 5631/QĐ-BYT 2020.",
    regimens: [
      {
        label: "Mọi mức CrCl",
        rules: [
          { min: -Infinity, max: Infinity, text: "3–5 mg/kg/ngày (Không đổi theo CrCl)" }
        ],
        ihd: "Không đổi", capd: "Không đổi", crrt: "Không đổi"
      }
    ]
  },
  {
    name: "Amphotericin B deoxycholat",
    note: "Test 1 mg TM trong 20–30 phút trước khởi đầu. Khởi đầu 0.25–0.3 mg/kg/ngày, tăng dần 5–10 mg/ngày đến 0.5–0.7 mg/kg/ngày. Cách ngày: 1–1.5 mg/kg. Viêm màng não: 0.7–1 mg/kg/ngày. Naegleria: 1 mg/kg/ngày. Nếu RL chức năng thận do thuốc: giảm 50% hoặc cách ngày.",
    regimens: [
      {
        label: "Mọi mức CrCl",
        rules: [
          { min: -Infinity, max: Infinity, text: "Không đổi theo CrCl (theo phác đồ test & tăng liều như ghi chú)" }
        ],
        ihd: "Không đổi", capd: "Không đổi", crrt: "Không đổi"
      }
    ]
  },
  {
    name: "Ampicillin (IV)",
    note: "",
    regimens: [
      {
        label: "Nhẹ / Không biến chứng",
        rules: [
          { min: 50, max: Infinity, text: "1–2 g q6h" },
          { min: 10, max: 50, text: "1 g q6–8h" },
          { min: -Infinity, max: 10, text: "1 g q12h" }
        ],
        ihd: "1 g q12h", capd: "0.5–1 g q12h", crrt: "CVVH: 2 g q8–12h; CVVHDF: 2 g q6–8h"
      },
      {
        label: "Viêm màng não / Nội mạch / Nhiễm khuẩn khớp giả",
        rules: [
          { min: 50, max: Infinity, text: "2 g q4h" },
          { min: 10, max: 50, text: "2 g q6–12h" },
          { min: -Infinity, max: 10, text: "2 g q12–24h hoặc 1 g q8h" }
        ],
        ihd: "2 g q12–24h", capd: "0.5–1 g q12h", crrt: "2 g q6h"
      }
    ]
  },
  {
    name: "Ampicillin/sulbactam",
    note: "Liều tối đa theo Dược thư QG VN 2022 là 12 g/ngày (lưu ý thanh toán BHYT nếu >12 g/ngày).",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: -Infinity, max: Infinity, text: "1.5–3 g q6–8h (theo mức độ nặng; xem bảng Acinetobacter nếu GNBĐK)" }
        ],
        ihd: "1.5–3 g q12–24h (ngày có lọc dùng sau lọc)",
        capd: "3 g q24h",
        crrt: "3 g q6–8h"
      },
      {
        label: "Điều trị Acinetobacter baumannii (TT mở rộng >4h)",
        rules: [
          { min: 60, max: Infinity, text: "9 g q8h" },
          { min: 30, max: 60, text: "6 g q8h" },
          { min: 15, max: 30, text: "6 g q12h" },
          { min: -Infinity, max: 15, text: "3 g q12h" }
        ],
        ihd: "1.5–3 g q12–24h (sau lọc)",
        capd: "3 g q24h",
        crrt: "3 g q6–8h"
      }
    ]
  },
  {
    name: "Azithromycin (IV/PO)",
    note: "",
    regimens: [
      {
        label: "Mọi mức CrCl",
        rules: [
          { min: 50, max: Infinity, text: "500 mg q24h" },
          { min: -Infinity, max: 50, text: "500 mg q24h (Không đổi)" }
        ],
        ihd: "Không đổi", capd: "Không đổi", crrt: "Không đổi"
      }
    ]
  },
  {
    name: "Aztreonam",
    note: "",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 50, max: Infinity, text: "1–2 g q8h" },
          { min: 30, max: 50, text: "1–2 g q8h" },
          { min: 10, max: 30, text: "1 g q8h" },
          { min: -Infinity, max: 10, text: "500 mg q8h" }
        ],
        ihd: "1 g q24h (ngày có lọc dùng sau lọc)",
        capd: "2 g q24h",
        crrt: "Liều nạp 2 g, sau đó 1 g q8h hoặc 2 g q12h"
      },
      {
        label: "Nặng / Viêm màng não",
        rules: [
          { min: 50, max: Infinity, text: "2 g q6–8h" },
          { min: 30, max: 50, text: "2 g q6–8h" },
          { min: 10, max: 30, text: "1 g q6–8h" },
          { min: -Infinity, max: 10, text: "1 g q12h" }
        ],
        ihd: "1 g q12h (sau lọc)",
        capd: "2 g q24h",
        crrt: "Liều nạp 2 g, sau đó 1 g q8h hoặc 2 g q12h"
      }
    ]
  },
  {
    name: "Caspofungin",
    note: "Ưu tiên QĐ 5631/QĐ-BYT 2020. Dùng 70 mg q24h nếu kèm phenytoin, rifampin hoặc thuốc cảm ứng enzym mạnh. Viêm nội tâm mạc/nội mạch: 150 mg q24h.",
    regimens: [
      {
        label: "Mọi mức CrCl",
        rules: [
          { min: -Infinity, max: Infinity, text: "70 mg x1 (liều nạp), sau đó 50 mg q24h" }
        ],
        ihd: "Không đổi", capd: "Không đổi", crrt: "Không đổi"
      }
    ]
  },
  {
    name: "Cefaclor",
    note: "",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 10, max: Infinity, text: "500 mg q8h" },
          { min: -Infinity, max: 10, text: "500 mg q12h" }
        ],
        ihd: "500 mg q12h (sau lọc)", capd: "500 mg q12h (sau lọc)", crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Cefadroxil",
    note: "Liều đầu 1000 mg cho mọi mức CrCl.",
    regimens: [
      {
        label: "Liều duy trì",
        rules: [
          { min: 40, max: Infinity, text: "500–1000 mg q12h (sau liều đầu 1000 mg)" },
          { min: 20, max: 40, text: "500 mg q12–24h (sau liều đầu 1000 mg)" },
          { min: -Infinity, max: 20, text: "500 mg q24–48h (sau liều đầu 1000 mg)" }
        ],
        ihd: "Đầu 1000 mg; duy trì 500–1000 mg chỉ dùng sau lọc, ngày thường không dùng",
        capd: "Đầu 1000 mg; duy trì 500 mg q24–48h",
        crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Cefamandol",
    note: "Liều đầu 1–2 g cho mọi mức CrCl.",
    regimens: [
      {
        label: "Liều duy trì",
        rules: [
          { min: 80, max: Infinity, text: "0.5–2 g q4–8h" },
          { min: 50, max: 80, text: "750 mg–2 g q6h" },
          { min: 25, max: 50, text: "750 mg–1.5 g q8h" },
          { min: 10, max: 25, text: "500 mg–1.25 g q8h" },
          { min: 2, max: 10, text: "500 mg–1 g q12h" },
          { min: -Infinity, max: 2, text: "250–750 mg q12h" }
        ],
        ihd: "Không có dữ liệu", capd: "Không có dữ liệu", crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Cefazolin",
    note: "",
    regimens: [
      {
        label: "Nhẹ / Trung bình",
        rules: [
          { min: 35, max: Infinity, text: "1 g q8h" },
          { min: 10, max: 35, text: "1 g q12h" },
          { min: -Infinity, max: 10, text: "1 g q24h" }
        ],
        ihd: "1 g q24h (sau lọc); Thay thế: 2g/2g/3g chỉ dùng sau lọc",
        capd: "0.5 g q12h",
        crrt: "2 g q12h"
      },
      {
        label: "Nặng",
        rules: [
          { min: 35, max: Infinity, text: "2 g q8h" },
          { min: 10, max: 35, text: "2 g q12h" },
          { min: -Infinity, max: 10, text: "2 g q24h" }
        ],
        ihd: "Thay thế: 2g/2g/3g chỉ dùng sau lọc",
        capd: "0.5 g q12h",
        crrt: "2 g q12h"
      }
    ]
  },
  {
    name: "Cefdinir",
    note: "",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 30, max: Infinity, text: "300 mg q12h hoặc 600 mg q24h" },
          { min: -Infinity, max: 30, text: "300 mg q24h" }
        ],
        ihd: "300 mg q48h (ngày có lọc dùng sau lọc)",
        capd: "Không có dữ liệu",
        crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Cefepime",
    note: "Tăng thanh thải thận (CrCl ≥130): xem xét 2 g q6h (truyền mở rộng 3h).",
    regimens: [
      {
        label: "Thông thường / Nặng (truyền thường)",
        rules: [
          { min: 60, max: Infinity, text: "Thông thường: 1–2 g q8–12h; Gram âm đa kháng/CNS/NK huyết/nặng: 2 g q8h" },
          { min: 30, max: 60, text: "Thông thường: 1–2 g q12–24h; Nặng: 2 g q12h" },
          { min: 11, max: 30, text: "Thông thường: 500 mg–1 g q24h; Nặng: 1 g q12h (nên liều đầu 2 g)" },
          { min: -Infinity, max: 11, text: "Thông thường: 250–500 mg q24h; Nặng: 1 g q24h (có thể đầu 2 g, cân nhắc lợi ích-nguy cơ)" }
        ],
        ihd: "Thông thường: đầu 1 g, duy trì 500 mg q24h; Nặng/GNBĐK/CNS: 1 g q24h (có thể đầu 2 g x1). Thay thế: 2 g chỉ sau lọc",
        capd: "0.5–2 g q48h",
        crrt: "2 g q24h (có thể tăng 2 g q12h nếu chưa đạt đích); Thay thế: nạp 2 g, sau đó 1 g q8h (truyền 4h)"
      },
      {
        label: "Tiêm truyền mở rộng 4h — chế độ liều 1 g q12h/24h",
        rules: [
          { min: 60, max: Infinity, text: "1 g q12h" },
          { min: 30, max: 60, text: "1 g q24h" },
          { min: 11, max: 30, text: "500 mg q24h" },
          { min: -Infinity, max: 11, text: "250 mg q24h" }
        ]
      },
      {
        label: "Tiêm truyền mở rộng 4h — chế độ 2 g q12h/24h",
        rules: [
          { min: 60, max: Infinity, text: "2 g q12h" },
          { min: 30, max: 60, text: "1 g q12h" },
          { min: 11, max: 30, text: "1 g q24h" },
          { min: -Infinity, max: 11, text: "500 mg q24h" }
        ]
      },
      {
        label: "Tiêm truyền mở rộng 4h — chế độ nặng (1 g q6–24h)",
        rules: [
          { min: 60, max: Infinity, text: "1 g q6h" },
          { min: 30, max: 60, text: "1 g q8h" },
          { min: 11, max: 30, text: "1 g q12h" },
          { min: -Infinity, max: 11, text: "1 g q24h" }
        ]
      },
      {
        label: "Tiêm truyền mở rộng 4h — chế độ nặng nhất (2 g q8–24h)",
        rules: [
          { min: 60, max: Infinity, text: "2 g q8h" },
          { min: 30, max: 60, text: "2 g q12h" },
          { min: 11, max: 30, text: "1 g q12h (nên dùng liều đầu 2 g)" },
          { min: -Infinity, max: 11, text: "1 g q24h (có thể dùng liều đầu 2 g, cân nhắc lợi ích-nguy cơ)" }
        ]
      }
    ]
  },
  {
    name: "Cefixime",
    note: "",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 50, max: Infinity, text: "200 mg q12h hoặc 400 mg q24h (lậu cầu: 800 mg x1)" },
          { min: 10, max: 50, text: "300 mg q24h" },
          { min: -Infinity, max: 10, text: "200 mg q24h" }
        ],
        ihd: "200 mg q24h (ngày có lọc dùng sau lọc)",
        capd: "200 mg q24h",
        crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Cefoperazone",
    note: "Lưu ý chỉnh liều ở BN suy gan, tắc mật.",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 50, max: Infinity, text: "1–2 g q12h (nhiễm khuẩn nặng: có thể đến 12 g/24h chia 2–4 lần)" },
          { min: -Infinity, max: 50, text: "Không đổi theo CrCl" }
        ],
        ihd: "Không có dữ liệu (bị loại bỏ một phần qua thẩm tách)",
        capd: "Không có dữ liệu",
        crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Cefoperazone/sulbactam (theo thành phần Cefoperazone)",
    note: "Lưu ý liều ở BN suy gan, tắc mật.",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 30, max: Infinity, text: "1–2 g q12h" },
          { min: 15, max: 30, text: "1 g q12h" },
          { min: -Infinity, max: 15, text: "500 mg q12h" }
        ],
        ihd: "Không có dữ liệu", capd: "Không có dữ liệu", crrt: "Không có dữ liệu"
      }
    ]
  },
  {
    name: "Cefotaxime",
    note: "",
    regimens: [
      {
        label: "Thông thường",
        rules: [
          { min: 50, max: Infinity, text: "1–2 g q8h" },
          { min: 10, max: 50, text: "1–2 g q12h" },
          { min: -Infinity, max: 10, text: "1–2 g q24h" }
        ],
        ihd: "Tương tự CrCl <10 (1–2 g q24h)", capd: "0.5–1 g q24h", crrt: "Tương tự CrCl 10–50 (1–2 g q12h)"
      },
      {
        label: "Chỉ định đặc biệt khác",
        rules: [
          { min: 50, max: Infinity, text: "1–2 g q6h" },
          { min: 10, max: 50, text: "1–2 g q8h" },
          { min: -Infinity, max: 10, text: "1–2 g q12h" }
        ],
        ihd: "1–2 g q12h", capd: "0.5–1 g q24h", crrt: "1–2 g q8h"
      },
      {
        label: "Nhiễm trùng đe dọa tính mạng / Viêm màng não",
        rules: [
          { min: 50, max: Infinity, text: "2 g q4h" },
          { min: 10, max: 50, text: "2 g q6–8h" },
          { min: -Infinity, max: 10, text: "2 g q12h" }
        ],
        ihd: "2 g q12h", capd: "0.5–1 g q24h", crrt: "2 g q6–8h"
      }
    ]
  }
];

// ---------- KHÁNG SINH: KHỞI TẠO & TÍNH ----------
function initABX() {
  const drugSel = document.getElementById("abx-drug");
  if (!drugSel) return;

  drugSel.innerHTML = '<option value="">-- Chọn kháng sinh --</option>';
  ABX_DATA.forEach((d, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = d.name;
    drugSel.appendChild(opt);
  });

  // Tính CrCl nhanh trong tab
  document.getElementById("abx-calc-crcl").addEventListener("click", () => {
    const age = Number(document.getElementById("abx-age").value);
    const wt = Number(document.getElementById("abx-weight").value);
    const cr = Number(document.getElementById("abx-creat").value);
    const sx = Number(document.getElementById("abx-sex").value);
    if (!age || !wt || !cr) {
      document.getElementById("result-abx").textContent = "Nhập đủ Tuổi, Cân nặng, Creatinin để tính CrCl";
      return;
    }
    const crcl = 1.2278 * sx * (140 - age) * wt / cr;
    document.getElementById("abx-crcl").value = crcl.toFixed(1);
    document.getElementById("result-abx").textContent =
      "CrCl ước tính: " + crcl.toFixed(1) + " mL/phút. Chọn kháng sinh rồi bấm Tra cứu liều.";
  });

  // Khi đổi thuốc → cập nhật danh sách chế độ liều
  drugSel.addEventListener("change", () => {
    const idx = drugSel.value;
    const regSel = document.getElementById("abx-regimen");
    regSel.innerHTML = "";
    if (idx === "") return;
    ABX_DATA[idx].regimens.forEach((r, rIdx) => {
      const opt = document.createElement("option");
      opt.value = rIdx;
      opt.textContent = r.label;
      regSel.appendChild(opt);
    });
  });
}

function calcABX() {
  const idx = document.getElementById("abx-drug").value;
  const out = document.getElementById("result-abx");
  const ref = document.getElementById("abx-ref");

  if (idx === "") {
    out.textContent = "Vui lòng chọn kháng sinh";
    ref.innerHTML = "";
    return;
  }

  const drug = ABX_DATA[idx];
  const rIdx = Number(document.getElementById("abx-regimen").value) || 0;
  const reg = drug.regimens[rIdx];
  const dialysis = document.getElementById("abx-dialysis").value;
  const crcl = Number(document.getElementById("abx-crcl").value);

  let mainAnswer = "";

  if (dialysis === "ihd") {
    mainAnswer = reg.ihd || "Chưa có dữ liệu IHD";
  } else if (dialysis === "capd") {
    mainAnswer = reg.capd || "Chưa có dữ liệu CAPD";
  } else if (dialysis === "crrt") {
    mainAnswer = reg.crrt || "Chưa có dữ liệu CRRT";
  } else {
    if (!crcl || crcl <= 0) {
      out.textContent = "Vui lòng nhập CrCl (hoặc dùng nút Tính CrCl ở trên)";
      ref.innerHTML = "";
      return;
    }
    // Tìm khoảng khớp: min <= crcl < max (với max Infinity; nếu min = -Infinity)
    const match = reg.rules.find(r => crcl >= r.min && crcl < r.max);
    mainAnswer = match ? match.text : "Không tìm thấy khoảng phù hợp";
  }

  // Hiển thị kết quả chính
  let html = "<strong>" + drug.name + "</strong><br>";
  html += "<em>" + reg.label + "</em><br>";
  html += "<span style='color:#27ae60; font-size:15px;'>👉 " + mainAnswer + "</span>";
  if (drug.note) {
    html += "<div style='margin-top:6px; font-size:11px; color:#c0392b;'>* " + drug.note + "</div>";
  }
  out.innerHTML = html;

  // Hiển thị bảng tham chiếu toàn bộ ngưỡng CrCl của chế độ này
  let refHtml = "<strong>Tham chiếu toàn bảng (" + reg.label + "):</strong><ul style='margin:4px 0 0 16px; padding:0;'>";
  reg.rules.forEach(r => {
    let rangeLabel = "";
    if (r.min === -Infinity && r.max === Infinity) rangeLabel = "Mọi CrCl";
    else if (r.min === -Infinity) rangeLabel = "CrCl < " + r.max;
    else if (r.max === Infinity) rangeLabel = "CrCl ≥ " + r.min;
    else rangeLabel = "CrCl " + r.min + " – <" + r.max;
    refHtml += "<li>" + rangeLabel + ": " + r.text + "</li>";
  });
  refHtml += "</ul>";
  refHtml += "<div style='margin-top:4px;'><strong>IHD:</strong> " + (reg.ihd || "—") +
             " | <strong>CAPD:</strong> " + (reg.capd || "—") +
             " | <strong>CRRT:</strong> " + (reg.crrt || "—") + "</div>";
  ref.innerHTML = refHtml;
}

// Gọi khởi tạo sau khi DOM sẵn sàng
document.addEventListener("DOMContentLoaded", initABX);

// ---------- Gắn nút bấm với hàm ----------
const calculators = {
  crcl: calcCrCl,
  qsofa: calcQSOFA,
  curb65: calcCURB65,
  chads: calcCHADS,
  hasbled: calcHASBLED,
  improve: calcImprove,
  wells: calcWells,
  nihss: calcNIHSS,
  ats: calcATS,
  abx: calcABX
};

document.querySelectorAll("button.calc").forEach(btn => {
  btn.addEventListener("click", () => {
    calculators[btn.dataset.calc]();
  });
});