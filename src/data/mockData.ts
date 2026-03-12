export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  content: string;
  formula?: string;
  icon: string;
}

export const QUIZ_DATA: Question[] = [
  {
    id: 1,
    question: "Thiết bị nào sau đây hoạt động dựa trên lực ly tâm để tách bụi?",
    options: ["Lọc túi vải", "Cyclone", "Tháp hấp thụ", "ESP (Lọc bụi tĩnh điện)"],
    correctAnswer: 1,
    explanation: "Cyclone sử dụng lực ly tâm để tách các hạt bụi có kích thước lớn ra khỏi dòng khí."
  },
  {
    id: 2,
    question: "Công thức tính hiệu suất xử lý khí thải (η) là gì?",
    options: [
      "η = (Cout - Cin) / Cin × 100%",
      "η = Cin / Cout × 100%",
      "η = (Cin - Cout) / Cin × 100%",
      "η = (Cin - Cout) / Cout × 100%"
    ],
    correctAnswer: 2,
    explanation: "Hiệu suất xử lý được tính bằng lượng chất ô nhiễm bị giữ lại chia cho lượng đầu vào."
  },
  {
    id: 3,
    question: "Phương pháp hấp thụ thường được dùng để xử lý loại chất ô nhiễm nào?",
    options: ["Bụi mịn", "Khí độc (SO2, NOx, H2S)", "Rác thải y tế", "Tiếng ồn"],
    correctAnswer: 1,
    explanation: "Hấp thụ là quá trình hòa tan chất khí vào chất lỏng, thường dùng cho các khí độc dễ tan."
  },
  {
    id: 4,
    question: "Ưu điểm chính của thiết bị lọc bụi tĩnh điện (ESP) là gì?",
    options: [
      "Giá thành rẻ nhất",
      "Xử lý được lưu lượng khí lớn với hiệu suất cao",
      "Kích thước nhỏ gọn",
      "Không cần dùng điện"
    ],
    correctAnswer: 1,
    explanation: "ESP có khả năng xử lý lưu lượng khí cực lớn và hiệu suất tách bụi mịn rất cao."
  },
  {
    id: 5,
    question: "Biofilter (Lọc sinh học) sử dụng đối tượng nào để phân hủy chất ô nhiễm?",
    options: ["Hóa chất mạnh", "Vi sinh vật", "Than hoạt tính", "Tia cực tím"],
    correctAnswer: 1,
    explanation: "Biofilter sử dụng màng vi sinh vật bám trên vật liệu lọc để hấp thụ và phân hủy các hợp chất hữu cơ bay hơi (VOCs)."
  }
];

export const TOPICS: Topic[] = [
  {
    id: "tong-quan",
    title: "Tổng quan ô nhiễm không khí",
    description: "Khái niệm cơ bản về các nguồn phát thải và tác hại của ô nhiễm không khí.",
    content: "Ô nhiễm không khí là sự thay đổi thành phần của không khí do khói, bụi, hơi hoặc các khí lạ đưa vào không khí, có mùi lạ, làm giảm tầm nhìn, gây biến đổi khí hậu, gây bệnh cho con người và sinh vật.",
    icon: "Wind"
  },
  {
    id: "cyclone",
    title: "Thiết bị Cyclone",
    description: "Nguyên lý tách bụi bằng lực ly tâm.",
    content: "Cyclone là thiết bị lọc bụi kiểu ly tâm. Dòng khí chứa bụi đi vào thiết bị theo phương tiếp tuyến, tạo thành dòng xoáy. Các hạt bụi dưới tác dụng của lực ly tâm sẽ văng vào thành thiết bị và rơi xuống phễu thu.",
    formula: "η = (Cin - Cout) / Cin * 100%",
    icon: "RotateCw"
  },
  {
    id: "thap-hap-thu",
    title: "Tháp hấp thụ",
    description: "Xử lý khí độc bằng dung dịch hấp thụ.",
    content: "Hấp thụ là quá trình truyền khối, trong đó các phân tử khí ô nhiễm được giữ lại trong chất lỏng. Thường dùng để xử lý SO2, NOx, HCl...",
    icon: "Droplets"
  },
  {
    id: "biofilter",
    title: "Công nghệ Biofilter",
    description: "Xử lý khí bằng phương pháp sinh học.",
    content: "Sử dụng vi sinh vật để phân hủy các chất ô nhiễm hữu cơ. Đây là phương pháp thân thiện với môi trường, chi phí vận hành thấp.",
    icon: "Leaf"
  }
];
