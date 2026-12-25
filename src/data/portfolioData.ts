import type { ProductFile } from '../utils/attachmentStore';

export type PageRoute = 'index' | 'projects' | 'conclusion';

export type AssignmentCategory =
  | 'all'
  | 'hardware-data'
  | 'ai-content'
  | 'collab-ethics';

export interface StudentProfile {
  fullName: string;
  studentId: string;
  className: string;
  major: string;
  faculty: string;
  university: string;
  academicYear: string;
  semester: string;
  courseName: string;
  location: string;
  email: string;
  focusAreas: string;
  shortBio: string;
  learningGoalSummary: string;
  portfolioPurposeSummary: string;
  heroHeadline: string;
  avatarUrl?: string;
  avatarPosition?: 'top' | 'center' | 'bottom';
}

export interface GoalItem {
  number: string;
  chapterLabel: string;
  title: string;
  timeframe: string;
  description: string;
  indicator: string;
}

export interface PortfolioPurposeItem {
  number: string;
  title: string;
  description: string;
  evidenceNote: string;
}

export interface WeeklyAssignment {
  id: string;
  index: string;
  chapterLabel: string;
  weekLabel: string;
  fileCode: string;
  suggestedFilename: string;
  title: string;
  shortTitle: string;
  category: Exclude<AssignmentCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  envConnection: string;
  image?: string;
  imageAlt: string;
  schematicType?: 'royal-collab' | 'story-content';
  objectives: string[];
  deliverables: string[];
  toolsUsed: string[];
  keyTakeaway: string;
  reflectionNote: string;
  sampleRows: { item: string; detail: string; outcome: string }[];
  presentationSections?: {
    number: string;
    heading: string;
    description?: string;
    items?: string[];
  }[];
}

export interface KeySkillHighlight {
  id: string;
  label: string;
  shortLabel: string;
  weekRef: string;
  masteryLevel: number;
  description: string;
  envApplication: string;
}

export interface ReflectionHighlight {
  number: string;
  title: string;
  context: string;
  detail: string;
}

export interface ChallengeItem {
  number: string;
  challenge: string;
  howAddressed: string;
  lessonLearned: string;
}

export const STORAGE_KEYS = {
  profile: 'env_portfolio_profile_v1',
  attachments: 'env_portfolio_attachments_v1',
};

export const IMAGES = {
  cinderellaHero: '/src/assets/images/cinderella_hero_1798102207777.jpg',
  cinderellaStudy: '/src/assets/images/cinderella_study_1798102209321.jpg',
  cinderellaTech: '/src/assets/images/cinderella_tech_1798102210235.jpg',
  cinderellaMagicAi: '/src/assets/images/cinderella_magic_ai_1798102209281.jpg',
  cinderellaRoyalEthics: '/src/assets/images/cinderella_royal_ethics_1798102211183.jpg',
};

export const DEFAULT_PROFILE: StudentProfile = {
  fullName: 'Lê Hồng Anh',
  studentId: '26002114',
  className: 'KHMT-K71',
  major: 'Khoa học Môi trường',
  faculty: 'Khoa Môi trường',
  university: 'Trường Đại học Khoa học Tự nhiên — ĐHQGHN',
  academicYear: '2026–2027',
  semester: 'Học kỳ 1 · 6 chương thực hành',
  courseName: 'Nhập môn Kỹ năng số & Ứng dụng học thuật',
  location: 'Hà Nội, Việt Nam',
  email: '26002114@hus.edu.vn',
  focusAreas: 'Kỹ năng số · Tư duy khoa học · Sáng tạo & liêm chính học thuật',
  heroHeadline: 'Digital Portfolio',
  shortBio:
    'Chào mừng bạn bước vào cuốn sổ tay cổ tích ghi lại hành trình 6 tuần khám phá năng lực số của mình — nơi từng bài học từ Bài tập 1 đến Bài tập 6 được kể lại như sáu mảnh ghép lấp lánh giúp mình tự tin hơn trong học tập.',
  learningGoalSummary:
    'Mình hướng tới làm chủ công cụ số và nguồn dữ liệu tin cậy, biết vận dụng AI sáng tạo có kiểm chứng, đồng thời giữ vững tinh thần hợp tác văn minh và liêm chính học thuật trong mọi bài làm.',
  portfolioPurposeSummary:
    'Cuốn portfolio này giúp mình lưu giữ đầy đủ 6 bài thực hành (Bài tập 1 → Bài tập 6) kèm sản phẩm đính kèm (PDF, hình ảnh…), tóm tắt rõ quá trình thực hiện và thể hiện dấu ấn thẩm mỹ riêng của mình.',
  avatarUrl: '/assets/aistudio/TID05638__2__830d3d36.jpg',
  avatarPosition: 'top',
};

export const HOME_OVERVIEW_METRICS = [
  { value: '06', unit: 'chương', label: 'Hành trình 6 tuần thực hành đầy cảm hứng' },
  { value: '06', unit: 'bài tập', label: 'Đủ bộ sản phẩm từ Bài tập 1 đến Bài tập 6' },
  { value: '12:00', unit: 'nguyên tắc', label: 'Đúng hạn, minh bạch và trung thực học thuật' },
  { value: '03', unit: 'trang', label: 'Trang chủ · Dự án · Tổng kết học phần' },
];

export const LEARNING_GOALS: GoalItem[] = [
  {
    number: '01',
    chapterLabel: 'Chặng 1 · Khởi hành',
    title: 'Làm chủ công cụ số & sắp xếp tài liệu tin cậy',
    timeframe: 'Ngắn hạn · Năm nhất – Năm hai',
    description:
      'Mình muốn hiểu rõ máy tính, tổ chức thư mục khoa học và rèn kỹ năng tìm kiếm, sàng lọc nguồn thông tin chính thống để mỗi bài viết đều vững vàng về dữ liệu.',
    indicator: 'Tổ chức kho tài liệu gọn gàng, trích nguồn chuẩn từ cơ sở dữ liệu uy tín.',
  },
  {
    number: '02',
    chapterLabel: 'Chặng 2 · Biến hóa',
    title: 'Ứng dụng AI và sáng tạo nội dung số tinh tế',
    timeframe: 'Trung hạn · Năm hai – Năm ba',
    description:
      'Mình sử dụng AI như người bạn gợi ý ý tưởng, kết hợp khả năng thiết kế trực quan để biến kiến thức học thuật trở nên nhẹ nhàng, dễ đọc và dễ nhớ hơn.',
    indicator: 'Viết câu lệnh rõ ràng, luôn kiểm chứng số liệu gốc và trình bày ấn phẩm hài hòa.',
  },
  {
    number: '03',
    chapterLabel: 'Chặng 3 · Tỏa sáng',
    title: 'Hợp tác văn minh & giữ trọn liêm chính học thuật',
    timeframe: 'Dài hạn · Hướng tới tốt nghiệp',
    description:
      'Giống như chiếc giày thủy tinh chỉ vừa với người xứng đáng, sự chuyên nghiệp được xây từ thói quen làm việc nhóm trách nhiệm, bảo mật dữ liệu và trung thực trong từng trích dẫn.',
    indicator: 'Xây dựng hồ sơ học tập minh bạch, sẵn sàng cho nghiên cứu và thực tập chuyên ngành.',
  },
];

export const PORTFOLIO_PURPOSES: PortfolioPurposeItem[] = [
  {
    number: '01',
    title: 'Lưu giữ trọn vẹn 6 bài tập & sản phẩm đính kèm',
    description:
      'Tập hợp toàn bộ 6 bài thực hành (từ Bài tập 1 đến Bài tập 6) cùng tệp PDF, hình ảnh minh chứng trong một cuốn sổ số đồng nhất, giúp thầy cô và bạn bè dễ dàng mở xem.',
    evidenceNote: 'Trang Dự án · Bài tập 1 → Bài tập 6',
  },
  {
    number: '02',
    title: 'Tóm tắt rõ quá trình thực hiện từng tuần',
    description:
      'Mỗi bài không chỉ lưu sản phẩm cuối mà còn trình bày ngắn gọn cấu trúc, các bước mình đã làm và kết quả đạt được để dễ ôn tập lại khi cần.',
    evidenceNote: 'Chi tiết từng bài thực hành',
  },
  {
    number: '03',
    title: 'Thể hiện dấu ấn thẩm mỹ & tư duy sáng tạo',
    description:
      'Mình chọn chủ đề cổ tích Lọ Lem với tông xanh pastel, vàng champagne và hồng phấn nhẹ nhàng để vận dụng kiến thức thiết kế nội dung số vào thực tế.',
    evidenceNote: 'Chủ đề Lọ Lem · Sáng & Tối ánh trăng',
  },
  {
    number: '04',
    title: 'Chuẩn bị hành trang học thuật lâu dài',
    description:
      'Tạo thói quen sao lưu tệp có hệ thống, ghi nguồn minh bạch và trình bày chỉn chu — hành trang hữu ích cho các học phần và dự án tương lai của mình.',
    evidenceNote: 'Dễ cập nhật hồ sơ & đính kèm thêm tệp',
  },
];

export const ASSIGNMENT_FILTERS: { id: AssignmentCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả 6 bài' },
  { id: 'hardware-data', label: 'Thiết bị & Dữ liệu' },
  { id: 'ai-content', label: 'AI & Nội dung số' },
  { id: 'collab-ethics', label: 'Giao tiếp & An toàn' },
];

export const EMBEDDED_PRODUCT_FILES: Record<string, ProductFile[]> = {
  'bai-1': [
    {
      id: 'embedded-bai-1-pdf',
      assignmentId: 'bai-1',
      name: 'Bài tập 1 — Thao tác trên thư mục và tệp tin.pdf',
      size: 8050737,
      mimeType: 'application/pdf',
      dataUrl: '/assets/aistudio/b_i_t_p_1_81c21c79.pdf',
      addedAt: '17/10/2026',
      builtIn: true,
    },
  ],
  'bai-2': [
    {
      id: 'embedded-bai-2-pdf',
      assignmentId: 'bai-2',
      name: 'Bài tập 2 — Báo cáo thu thập và đánh giá thông tin học thuật.pdf',
      size: 324576,
      mimeType: 'application/pdf',
      dataUrl: '/assets/aistudio/b_i_t_p_2_88ad1e2a.pdf',
      addedAt: '22/10/2026',
      builtIn: true,
    },
  ],
  'bai-3': [
    {
      id: 'embedded-bai-3-pdf',
      assignmentId: 'bai-3',
      name: 'Bài tập 3 — Thiết kế và đánh giá hiệu quả Prompt.pdf',
      size: 378286,
      mimeType: 'application/pdf',
      dataUrl: '/assets/aistudio/b_i_t_p_3_bfd4f06b.pdf',
      addedAt: '25/12/2026',
      builtIn: true,
    },
  ],
  'bai-4': [
    {
      id: 'embedded-bai-4-pdf',
      assignmentId: 'bai-4',
      name: 'Bài tập 4 — Ứng dụng công cụ hợp tác trực tuyến.pdf',
      size: 1196461,
      mimeType: 'application/pdf',
      dataUrl: '/assets/aistudio/b_i_t_p_4_e02d13d7.pdf',
      addedAt: '25/12/2026',
      builtIn: true,
    },
  ],
  'bai-5': [
    {
      id: 'embedded-bai-5-pdf',
      assignmentId: 'bai-5',
      name: 'Bài tập 5 — Sáng tạo nội dung bằng công cụ AI (Infographic).pdf',
      size: 5050297,
      mimeType: 'application/pdf',
      dataUrl: '/assets/aistudio/b_i_t_p_5_28f68814.pdf',
      addedAt: '25/12/2026',
      builtIn: true,
    },
  ],
  'bai-6': [
    {
      id: 'embedded-bai-6-pdf',
      assignmentId: 'bai-6',
      name: 'Bài tập 6 — Sử dụng AI có trách nhiệm trong học thuật.pdf',
      size: 5422491,
      mimeType: 'application/pdf',
      dataUrl: '/assets/aistudio/b_i_t_p_6_a2939b57.pdf',
      addedAt: '25/12/2026',
      builtIn: true,
    },
  ],
};

export const WEEKLY_ASSIGNMENTS: WeeklyAssignment[] = [
  {
    id: 'bai-1',
    index: '01',
    chapterLabel: 'Chương 1',
    weekLabel: 'Tuần 1',
    fileCode: 'Bài tập 1',
    suggestedFilename: 'BaiTap1_ThucHanh-HoTen.pdf',
    title: 'Máy tính và các thiết bị ngoại vi',
    shortTitle: 'Quản lý thư mục & tệp tin',
    category: 'hardware-data',
    categoryLabel: 'Thiết bị & Dữ liệu',
    summary:
      'Thực hành tổ chức tài liệu thành các thư mục riêng biệt từ thư mục gốc ThucHanh-HoTen, thao tác tạo ghi chú, đổi tên, sao chép, xóa và khôi phục tệp từ thùng rác.',
    envConnection:
      'Như căn phòng ngăn nắp trước giờ dạ hội, việc phân chia tài liệu thành từng thư mục rõ ràng giúp mọi dữ liệu luôn ở đúng chỗ, dễ tìm kiếm và hạn chế thất lạc.',
    image: IMAGES.cinderellaTech,
    imageAlt: 'Minh họa laptop xanh pastel gắn vương miện vàng, chú chuột trắng nhỏ dễ thương và đồng hồ cát',
    presentationSections: [
      {
        number: '1',
        heading: 'Cấu trúc thư mục',
        description:
          'Tổ chức tài liệu thành các thư mục riêng biệt để dễ tìm kiếm và quản lý.',
      },
      {
        number: '2',
        heading: 'Cách thực hiện',
        items: [
          'Tạo thư mục gốc: ThucHanh-HoTen',
          'Tạo tệp ghi chú, đổi tên, sao chép vào thư mục con',
          'Xóa tệp rồi khôi phục từ thùng rác',
        ],
      },
      {
        number: '3',
        heading: 'Kết quả',
        description:
          'Sắp xếp tài liệu khoa học. Dễ dàng tìm kiếm và sử dụng, đồng thời hạn chế thất lạc dữ liệu.',
      },
    ],
    objectives: [
      'Tổ chức tài liệu thành các thư mục riêng biệt để dễ tìm kiếm và quản lý.',
      'Thành thạo các thao tác tạo tệp ghi chú, đổi tên và sao chép vào thư mục con.',
      'Hiểu quy trình xóa tệp và khôi phục dữ liệu an toàn từ thùng rác.',
    ],
    deliverables: [
      'Cây thư mục thực hành bắt đầu từ thư mục gốc ThucHanh-HoTen (Bài tập 1).',
      'Các tệp ghi chú đã được đổi tên rõ ràng và sao chép vào thư mục con.',
      'Minh chứng thao tác xóa tệp và khôi phục thành công từ thùng rác.',
    ],
    toolsUsed: ['Quản lý thư mục', 'Thao tác tệp ghi chú', 'Thùng rác & khôi phục dữ liệu'],
    keyTakeaway:
      'Sắp xếp tài liệu khoa học giúp dễ dàng tìm kiếm và sử dụng, đồng thời hạn chế thất lạc dữ liệu.',
    reflectionNote:
      'Qua Bài tập 1, mình đã rèn được thói quen tạo cấu trúc thư mục rõ ràng ngay từ đầu (ThucHanh-HoTen), đặt tên tệp nhất quán và luôn biết cách khôi phục tệp khi lỡ tay xóa nhầm.',
    sampleRows: [
      {
        item: '1. Cấu trúc thư mục',
        detail: 'Tổ chức tài liệu thành các thư mục riêng biệt',
        outcome: 'Dễ tìm kiếm và quản lý',
      },
      {
        item: '2. Cách thực hiện',
        detail: 'Tạo ThucHanh-HoTen; tạo tệp ghi chú, đổi tên, sao chép vào thư mục con; xóa và khôi phục từ thùng rác',
        outcome: 'Thành thạo quy trình quản lý tệp cơ bản',
      },
      {
        item: '3. Kết quả',
        detail: 'Sắp xếp tài liệu khoa học',
        outcome: 'Dễ dàng tìm kiếm, sử dụng và hạn chế thất lạc dữ liệu',
      },
    ],
  },
  {
    id: 'bai-2',
    index: '02',
    chapterLabel: 'Chương 2',
    weekLabel: 'Tuần 2',
    fileCode: 'Bài tập 2',
    suggestedFilename: 'BaiTap2_KhaiThacDuLieu.pdf',
    title: 'Khai thác dữ liệu và thông tin',
    shortTitle: 'Khai thác dữ liệu & thông tin',
    category: 'hardware-data',
    categoryLabel: 'Thiết bị & Dữ liệu',
    summary:
      'Chủ đề “PFAS và dư lượng thực phẩm trong nguồn nước”: tìm kiếm qua Google Books, Google Scholar, website tạp chí khoa học (WRE, Water Research...) và đánh giá độ tin cậy 10 tài liệu.',
    envConnection:
      'Giữa vô vàn trang tin trên Internet, biết cách kiểm chứng nguồn như lật từng trang sổ tay cẩn trọng giúp bài nghiên cứu về môi trường nước luôn giữ được độ chuẩn xác.',
    image: IMAGES.cinderellaStudy,
    imageAlt: 'Minh họa cuốn sổ cổ tích mở sẵn, bút lông vũ xanh pastel, đồng hồ bỏ túi và chim xanh nhỏ',
    presentationSections: [
      {
        number: '',
        heading: 'Mục tiêu',
        description:
          'Sau khi tham khảo và tìm hiểu, mình đã quyết định chọn chủ đề: “PFAS và dư lượng thực phẩm trong nguồn nước”.',
      },
      {
        number: '1',
        heading: 'Công cụ tìm kiếm',
        description: 'Google Books, Google Scholar, Website tạp chí khoa học.',
      },
      {
        number: '2',
        heading: 'Tài liệu tìm được',
        items: [
          'Kỷ yếu hội thảo WRE',
          'Bài báo khoa học: Water Research,...',
        ],
      },
      {
        number: '3',
        heading: 'Đánh giá độ tin cậy',
        items: [
          'Mức 4 – Rất cao: 8 tài liệu',
          'Mức 3 – Khá cao: 2 tài liệu',
          '(Đánh giá dựa trên tác giả, nhà xuất bản, phương pháp và mức độ phù hợp)',
        ],
      },
    ],
    objectives: [
      'Tìm kiếm tài liệu học thuật về chủ đề “PFAS và dư lượng thực phẩm trong nguồn nước”.',
      'Khai thác hiệu quả Google Books, Google Scholar và website tạp chí khoa học.',
      'Đánh giá độ tin cậy của 10 tài liệu dựa trên tác giả, nhà xuất bản, phương pháp và mức độ phù hợp.',
    ],
    deliverables: [
      'Danh mục 10 tài liệu đã kiểm chứng (8 tài liệu mức 4 – Rất cao, 2 tài liệu mức 3 – Khá cao).',
      'Tài liệu từ kỷ yếu hội thảo WRE và bài báo khoa học Water Research.',
    ],
    toolsUsed: ['Google Books', 'Google Scholar', 'Website tạp chí khoa học', 'WRE', 'Water Research'],
    keyTakeaway:
      'Đánh giá kỹ tác giả, nhà xuất bản, phương pháp và mức độ phù hợp giúp mình chọn được nguồn tài liệu đáng tin cậy.',
    reflectionNote:
      'Bài tập 2 giúp mình rèn thói quen tra cứu nguồn học thuật chính thống cho chủ đề PFAS trong nguồn nước thay vì chọn vội các trang tin thiếu kiểm chứng.',
    sampleRows: [
      { item: '1. Công cụ tìm kiếm', detail: 'Google Books, Google Scholar, Website tạp chí khoa học', outcome: 'Tiếp cận nguồn học thuật chính thống' },
      { item: '2. Tài liệu tìm được', detail: 'Kỷ yếu hội thảo WRE, bài báo Water Research,...', outcome: 'Thu thập đúng tài liệu chủ đề PFAS' },
      { item: '3. Đánh giá độ tin cậy', detail: 'Mức 4 – Rất cao: 8 tài liệu; Mức 3 – Khá cao: 2 tài liệu', outcome: 'Dựa trên tác giả, NXB, phương pháp & độ phù hợp' },
    ],
  },
  {
    id: 'bai-3',
    index: '03',
    chapterLabel: 'Chương 3',
    weekLabel: 'Tuần 3',
    fileCode: 'Bài tập 3',
    suggestedFilename: 'BaiTap3_TriTueNhanTao.pdf',
    title: 'Tổng quan về trí tuệ nhân tạo',
    shortTitle: 'Tổng quan về trí tuệ nhân tạo',
    category: 'ai-content',
    categoryLabel: 'AI & Nội dung số',
    summary:
      'Thực hành xây dựng và cải tiến Prompt có vai trò, ngữ cảnh, yêu cầu cụ thể về chủ đề PFAS trong nguồn nước, sau đó so sánh hiệu quả giữa Prompt cơ bản và Prompt cải tiến.',
    envConnection:
      'Giống như chiếc gương soi chiếu nhiều ý tưởng mới, AI giúp mình gợi mở góc nhìn sâu sắc hơn khi đặt câu hỏi đúng vai trò và ngữ cảnh.',
    image: IMAGES.cinderellaMagicAi,
    imageAlt: 'Minh họa chiếc gương thần viền vàng tỏa sáng sao nhỏ bên cạnh cuốn sách ý tưởng và đũa phép',
    presentationSections: [
      {
        number: '',
        heading: 'Mục tiêu',
        description:
          'Hiểu được vai trò của Prompt trong quá trình tương tác với các công cụ trí tuệ nhân tạo. Thực hành xây dựng và cải tiến câu lệnh có vai trò, ngữ cảnh và yêu cầu cụ thể nhằm nâng cao chất lượng, độ chính xác và tính phù hợp của kết quả do AI tạo ra.',
      },
      {
        number: '1',
        heading: 'Prompt cơ bản',
        description: '“Hãy tìm hiểu về PFAS và tác động của chúng đến môi trường nước.”',
      },
      {
        number: '2',
        heading: 'Prompt cải tiến',
        description:
          '“Bạn là chuyên gia môi trường. Hãy phân tích PFAS trong nguồn nước về khái niệm, tác hại và công nghệ xử lý. Trình bày ngắn gọn, khoa học, dễ hiểu và có ví dụ minh họa.”',
      },
      {
        number: '',
        heading: 'Đánh giá hiệu quả',
        items: [
          'Prompt cơ bản cho kết quả khái quát.',
          'Prompt cải tiến tạo ra nội dung cụ thể, có hệ thống và chuyên sâu hơn.',
        ],
      },
    ],
    objectives: [
      'Hiểu vai trò của Prompt khi tương tác với các công cụ trí tuệ nhân tạo.',
      'Xây dựng và cải tiến câu lệnh có vai trò, ngữ cảnh và yêu cầu cụ thể.',
      'So sánh chất lượng, độ chính xác giữa Prompt cơ bản và Prompt cải tiến.',
    ],
    deliverables: [
      'So sánh kết quả giữa Prompt cơ bản và Prompt cải tiến cho chủ đề PFAS (Bài tập 3).',
      'Nhận xét đánh giá hiệu quả cải tiến câu lệnh.',
    ],
    toolsUsed: ['Trí tuệ nhân tạo (AI)', 'Kỹ thuật viết Prompt', 'Đánh giá kết quả'],
    keyTakeaway:
      'Prompt cải tiến có vai trò, ngữ cảnh và yêu cầu cụ thể tạo ra nội dung hệ thống và chuyên sâu hơn hẳn.',
    reflectionNote:
      'Sau bài 3, mình biết cách đặt câu lệnh rõ vai trò chuyên gia, định hướng bố cục và yêu cầu ví dụ minh họa để nhận câu trả lời sát nhu cầu học tập.',
    sampleRows: [
      { item: '1. Prompt cơ bản', detail: '“Hãy tìm hiểu về PFAS và tác động của chúng đến môi trường nước.”', outcome: 'Cho kết quả khái quát' },
      { item: '2. Prompt cải tiến', detail: 'Đóng vai chuyên gia môi trường, yêu cầu khái niệm, tác hại, công nghệ xử lý & ví dụ', outcome: 'Nội dung cụ thể, hệ thống và chuyên sâu hơn' },
    ],
  },
  {
    id: 'bai-4',
    index: '04',
    chapterLabel: 'Chương 4',
    weekLabel: 'Tuần 4',
    fileCode: 'Bài tập 4',
    suggestedFilename: 'BaiTap4_GiaoTiepHopTacSo.pdf',
    title: 'Giao tiếp và hợp tác trong môi trường số',
    shortTitle: 'Giao tiếp & hợp tác số',
    category: 'collab-ethics',
    categoryLabel: 'Giao tiếp & An toàn',
    summary:
      'Sử dụng Google Drive, Google Docs và Trello để trao đổi thông tin, chia sẻ tài liệu, lập kế hoạch và phối hợp làm việc nhóm trực tuyến hiệu quả.',
    envConnection:
      'Cũng như cả nhóm bạn cùng chung tay chuẩn bị cho đêm dạ hội, các công cụ số giúp mọi thành viên phối hợp nhịp nhàng dù không gặp mặt trực tiếp.',
    schematicType: 'royal-collab',
    imageAlt: 'Sơ đồ hợp tác nhóm phong cách cổ tích với tài liệu cung điện trung tâm và 4 thành viên kết nối',
    presentationSections: [
      {
        number: '',
        heading: 'Mục tiêu & Giới thiệu',
        description:
          'Trong quá trình học tập và thực hiện các dự án nhóm, mình đã tìm hiểu và sử dụng một số công cụ trực tuyến nhằm hỗ trợ việc trao đổi thông tin, chia sẻ tài liệu và phối hợp công việc. Mục tiêu là sử dụng các cách tìm kiếm nâng cao và đánh giá độ tin cậy của nguồn tài liệu trước khi trích dẫn.',
      },
      {
        number: '1',
        heading: 'Các công cụ sử dụng',
        items: [
          'Google Drive: Lưu trữ và chia sẻ tài liệu.',
          'Google Docs: Cùng chỉnh sửa và hoàn thiện nội dung.',
          'Trello: Lập kế hoạch, sắp xếp nhiệm vụ và theo dõi tiến độ công việc cá nhân.',
        ],
      },
      {
        number: '2',
        heading: 'Quá trình thực hiện',
        description:
          'Thông qua các công cụ trên, các thành viên có thể dễ dàng trao đổi, cập nhật tiến độ và phối hợp hoàn thành nhiệm vụ mà không cần gặp mặt trực tiếp.',
      },
    ],
    objectives: [
      'Ứng dụng công cụ trực tuyến để trao đổi thông tin, chia sẻ tài liệu và phối hợp nhóm.',
      'Quản lý công việc và tiến độ rõ ràng qua Trello.',
      'Kết hợp tìm kiếm nâng cao và đánh giá độ tin cậy nguồn tài liệu trước khi trích dẫn.',
    ],
    deliverables: [
      'Không gian lưu trữ Google Drive và tài liệu chỉnh sửa chung Google Docs (Bài tập 4).',
      'Bảng Trello lập kế hoạch, phân chia nhiệm vụ và theo dõi tiến độ.',
    ],
    toolsUsed: ['Google Drive', 'Google Docs', 'Trello'],
    keyTakeaway:
      'Phối hợp qua công cụ số giúp các thành viên dễ cập nhật tiến độ và hoàn thành nhiệm vụ ngay cả khi làm việc từ xa.',
    reflectionNote:
      'Thực hành bài 4 giúp mình quản lý đầu việc rõ ràng hơn trên Trello và giữ tài liệu nhóm gọn gàng trên Google Drive/Docs.',
    sampleRows: [
      { item: 'Google Drive', detail: 'Lưu trữ và chia sẻ tài liệu', outcome: 'Tài liệu tập trung, dễ truy cập' },
      { item: 'Google Docs', detail: 'Cùng chỉnh sửa và hoàn thiện nội dung', outcome: 'Hợp tác trực tiếp theo thời gian thực' },
      { item: 'Trello', detail: 'Lập kế hoạch, sắp xếp nhiệm vụ & theo dõi tiến độ', outcome: 'Kiểm soát công việc cá nhân và nhóm' },
    ],
  },
  {
    id: 'bai-5',
    index: '05',
    chapterLabel: 'Chương 5',
    weekLabel: 'Tuần 5',
    fileCode: 'Bài tập 5',
    suggestedFilename: 'BaiTap5_SangTaoNoiDungSo.pdf',
    title: 'Sáng tạo nội dung số',
    shortTitle: 'Sáng tạo nội dung số',
    category: 'ai-content',
    categoryLabel: 'AI & Nội dung số',
    summary:
      'Quy trình 3 bước tạo infographic: ChatGPT xây dựng nội dung → Google Gemini kiểm tra, hoàn thiện thông tin → Canva AI thiết kế, sau đó chủ động chọn lọc và đánh giá vai trò của AI.',
    envConnection:
      'Sự kết hợp giữa công cụ AI và gu thẩm mỹ riêng giúp mình biến thông tin học thuật thành ấn phẩm infographic sinh động, rõ ràng và dễ đọc.',
    schematicType: 'story-content',
    imageAlt: 'Sơ đồ sáng tạo nội dung số với khung bố cục, bảng màu Lọ Lem pastel và các yếu tố thị giác',
    presentationSections: [
      {
        number: '1',
        heading: 'Quy trình 3 bước chính',
        description:
          'ChatGPT xây dựng nội dung → Google Gemini kiểm tra, hoàn thiện thông tin → Canva AI thiết kế infographic.',
      },
      {
        number: '2',
        heading: 'Chỉnh sửa & hoàn thiện sản phẩm',
        description:
          'Sau đó, mình chủ động chọn lọc, chỉnh sửa nội dung, hình ảnh và bố cục để hoàn thiện sản phẩm.',
      },
      {
        number: '3',
        heading: 'Đánh giá',
        description:
          'Cuối cùng, đánh giá hiệu quả, hạn chế và vai trò của AI trong quá trình sáng tạo.',
      },
    ],
    objectives: [
      'Kết hợp hiệu quả nhiều công cụ AI theo quy trình 3 bước rõ ràng.',
      'Chủ động chọn lọc, chỉnh sửa nội dung, hình ảnh và bố cục infographic.',
      'Đánh giá đúng hiệu quả, hạn chế và vai trò của AI trong sáng tạo nội dung số.',
    ],
    deliverables: [
      'Infographic hoàn chỉnh sau khi chỉnh sửa nội dung, hình ảnh và bố cục (Bài tập 5).',
      'Nhận xét đánh giá hiệu quả, hạn chế và vai trò của AI.',
    ],
    toolsUsed: ['ChatGPT', 'Google Gemini', 'Canva AI', 'Infographic'],
    keyTakeaway:
      'AI giúp tăng tốc quá trình sáng tạo, nhưng khâu chọn lọc và chỉnh sửa của con người mới quyết định chất lượng sản phẩm.',
    reflectionNote:
      'Qua bài 5, mình nhận thấy việc phối hợp ChatGPT, Google Gemini và Canva AI rồi tự tay biên tập lại bố cục giúp sản phẩm hài hòa và chính xác hơn.',
    sampleRows: [
      { item: 'Bước 1', detail: 'ChatGPT xây dựng nội dung', outcome: 'Có khung thông tin ban đầu' },
      { item: 'Bước 2', detail: 'Google Gemini kiểm tra, hoàn thiện thông tin', outcome: 'Nội dung chặt chẽ, chuẩn xác hơn' },
      { item: 'Bước 3', detail: 'Canva AI thiết kế infographic & tự chỉnh sửa', outcome: 'Ấn phẩm hoàn chỉnh, rõ bố cục' },
    ],
  },
  {
    id: 'bai-6',
    index: '06',
    chapterLabel: 'Chương 6',
    weekLabel: 'Tuần 6',
    fileCode: 'Bài tập 6',
    suggestedFilename: 'BaiTap6_AnToanLiemChinh.pdf',
    title: 'An toàn và liêm chính học thuật trong môi trường số',
    shortTitle: 'An toàn & liêm chính học thuật',
    category: 'collab-ethics',
    categoryLabel: 'Giao tiếp & An toàn',
    summary:
      'Tìm hiểu ứng dụng AI trong phục hồi và bảo tồn phim ảnh, phân tích bản quyền – tính trung thực – sự phụ thuộc vào AI và xây dựng infographic sử dụng AI có trách nhiệm.',
    envConnection:
      'Tựa như dấu sáp vàng bảo chứng cho một bức chiếu thư hoàng gia, việc kiểm chứng thông tin và tôn trọng bản quyền là nguyên tắc quan trọng khi dùng AI trong học tập.',
    image: IMAGES.cinderellaRoyalEthics,
    imageAlt: 'Minh họa cuộn chiếu thư thắt ruy-băng xanh gắn dấu sáp trái tim vàng bên ổ khóa bảo mật và giày thủy tinh',
    presentationSections: [
      {
        number: '1',
        heading: 'Tìm hiểu & Tổng hợp nội dung',
        description:
          'Tìm hiểu ứng dụng AI trong phục hồi và bảo tồn phim ảnh → Phân tích lợi ích, hạn chế và vấn đề đạo đức → Tổng hợp nội dung thành dàn ý thuyết trình.',
      },
      {
        number: '2',
        heading: 'Kiểm chứng & Phân tích vấn đề đạo đức',
        description:
          'Sau đó, mình đánh giá, chọn lọc, kiểm chứng và chỉnh sửa kết quả AI, đồng thời phân tích các vấn đề về bản quyền, tính trung thực và sự phụ thuộc vào AI.',
      },
      {
        number: '3',
        heading: 'Sản phẩm minh họa',
        description:
          'Cuối cùng, xây dựng infographic minh họa việc sử dụng AI có trách nhiệm trong học tập.',
      },
    ],
    objectives: [
      'Tìm hiểu ứng dụng AI trong phục hồi và bảo tồn phim ảnh cùng các vấn đề đạo đức liên quan.',
      'Đánh giá, chọn lọc, kiểm chứng và chỉnh sửa kết quả do AI tạo ra.',
      'Phân tích bản quyền, tính trung thực, sự phụ thuộc vào AI và tạo infographic minh họa.',
    ],
    deliverables: [
      'Dàn ý thuyết trình phân tích ứng dụng AI trong phục hồi và bảo tồn phim ảnh (Bài tập 6).',
      'Infographic minh họa việc sử dụng AI có trách nhiệm trong học tập.',
    ],
    toolsUsed: ['Kiểm chứng kết quả AI', 'Bản quyền & đạo đức số', 'Thiết kế infographic'],
    keyTakeaway:
      'Sử dụng AI có trách nhiệm là luôn kiểm chứng, tôn trọng bản quyền, trung thực và không phụ thuộc thụ động vào công cụ.',
    reflectionNote:
      'Sau bài 6, mình hiểu rõ hơn những rủi ro đạo đức khi dùng AI và biết cách truyền tải thông điệp học tập trung thực qua infographic.',
    sampleRows: [
      { item: 'Tìm hiểu & tổng hợp', detail: 'AI phục hồi, bảo tồn phim ảnh → dàn ý thuyết trình', outcome: 'Nhìn rõ lợi ích, hạn chế & đạo đức' },
      { item: 'Kiểm chứng & phân tích', detail: 'Bản quyền, tính trung thực và sự phụ thuộc vào AI', outcome: 'Chọn lọc, chỉnh sửa kết quả AI chính xác' },
      { item: 'Sản phẩm cuối', detail: 'Infographic sử dụng AI có trách nhiệm trong học tập', outcome: 'Thông điệp trực quan, dễ ghi nhớ' },
    ],
  },
];

/* =====================================================================
   PHẦN TỔNG KẾT — Hoàn toàn KHÔNG lồng ghép chủ đề, xưng "mình" tự nhiên
   ===================================================================== */
export const CONCLUSION_REFLECTION = {
  leadQuote:
    'Sau 6 tuần học và hoàn thành đầy đủ 6 bài tập, điều quý giá nhất mình nhận lại không chỉ là các tệp bài nộp chỉn chu, mà là sự tự tin khi sử dụng công nghệ số một cách chủ động, sáng tạo và có trách nhiệm.',
  paragraphs: [
    'Mỗi tuần học giúp mình bồi đắp thêm một kỹ năng nền tảng thiết thực: từ việc biết sắp xếp thư mục và quản lý tệp tin khoa học ở Bài tập 1, rèn kỹ năng tìm kiếm và kiểm chứng nguồn thông tin đáng tin cậy ở Bài tập 2, cho tới hiểu đúng cách sử dụng trí tuệ nhân tạo hỗ trợ học tập ở Bài tập 3.',
    'Ở ba tuần cuối về giao tiếp – hợp tác trực tuyến (Bài tập 4), sáng tạo nội dung số (Bài tập 5) và an toàn – liêm chính học thuật (Bài tập 6), mình nhận ra tất cả các kỹ năng đều liên kết chặt chẽ với nhau. Việc tự tay hoàn thiện portfolio này là dịp để mình hệ thống lại những gì đã học và chuẩn bị tốt hơn cho các học phần tiếp theo.',
  ],
};

export const CORE_SKILLS_LEARNED: KeySkillHighlight[] = [
  {
    id: 'sk-hardware',
    label: 'Quản lý thư mục, tệp tin & thiết bị số',
    shortLabel: 'Thiết bị & tệp',
    weekRef: 'Tuần 1 · Bài tập 1',
    masteryLevel: 84,
    description: 'Biết tổ chức thư mục khoa học, thao tác tệp an toàn và duy trì thói quen sao lưu dữ liệu.',
    envApplication: 'Giúp mình quản lý gọn gàng tài liệu môn học, hạn chế nhầm lẫn hoặc mất tệp.',
  },
  {
    id: 'sk-data',
    label: 'Khai thác & kiểm chứng thông tin',
    shortLabel: 'Dữ liệu',
    weekRef: 'Tuần 2 · Bài tập 2',
    masteryLevel: 88,
    description: 'Tìm kiếm nâng cao có chủ đích, lọc bỏ nguồn tin thiếu căn cứ và lưu trữ tài liệu có hệ thống.',
    envApplication: 'Tra cứu nhanh giáo trình, văn bản chính thống và bài báo khoa học đáng tin cậy.',
  },
  {
    id: 'sk-ai',
    label: 'Ứng dụng AI tạo sinh có kiểm soát',
    shortLabel: 'AI học thuật',
    weekRef: 'Tuần 3 · Bài tập 3',
    masteryLevel: 81,
    description: 'Biết đặt câu hỏi rõ bối cảnh, tận dụng AI gợi ý dàn ý và luôn kiểm chứng chéo trước khi sử dụng.',
    envApplication: 'Tiết kiệm thời gian tìm ý tưởng mà vẫn giữ được tư duy độc lập của bản thân.',
  },
  {
    id: 'sk-collab',
    label: 'Giao tiếp & hợp tác nhóm trực tuyến',
    shortLabel: 'Hợp tác',
    weekRef: 'Tuần 4 · Bài tập 4',
    masteryLevel: 86,
    description: 'Viết email học thuật lịch sự, phân quyền rõ ràng và quản lý lịch sử chỉnh sửa chung.',
    envApplication: 'Phối hợp nhịp nhàng với nhóm bạn, tránh trùng lặp hoặc thất lạc phiên bản bài làm.',
  },
  {
    id: 'sk-content',
    label: 'Sáng tạo & trình bày nội dung số',
    shortLabel: 'Nội dung số',
    weekRef: 'Tuần 5 · Bài tập 5',
    masteryLevel: 92,
    description: 'Xây dựng bố cục mạch lạc, phối màu hài hòa và trình bày thông tin trực quan, dễ đọc.',
    envApplication: 'Ứng dụng trực tiếp vào bài thuyết trình, báo cáo và trang portfolio này.',
  },
  {
    id: 'sk-ethics',
    label: 'An toàn & liêm chính học thuật số',
    shortLabel: 'Liêm chính',
    weekRef: 'Tuần 6 · Bài tập 6',
    masteryLevel: 90,
    description: 'Bảo mật tài khoản hai lớp, tôn trọng bản quyền và thực hành trích dẫn chuẩn mực.',
    envApplication: 'Giữ vững uy tín cá nhân và bảo vệ dữ liệu học tập an toàn lâu dài.',
  },
];

export const PROUDEST_HIGHLIGHTS: ReflectionHighlight[] = [
  {
    number: '01',
    title: 'Hoàn thiện đầy đủ và hệ thống lại cả 6 bài tập từ Bài tập 1 đến Bài tập 6',
    context: 'Xuyên suốt Tuần 1 – Tuần 6',
    detail:
      'Điều mình hài lòng nhất là mọi bài tập đều được tóm tắt rõ ràng, dễ theo dõi và có chỗ đính kèm sản phẩm trực tiếp trong cùng một trang web.',
  },
  {
    number: '02',
    title: 'Tự xây dựng giao diện trình bày mạch lạc và dễ dùng',
    context: 'Nổi bật từ Bài tập 5',
    detail:
      'Mình đã chủ động lựa chọn bố cục, phông chữ dễ đọc, chế độ sáng/tối và sắp xếp các mục rõ ràng để người xem tra cứu thuận tiện trên cả máy tính lẫn điện thoại.',
  },
  {
    number: '03',
    title: 'Hình thành thói quen kiểm chứng nguồn và làm việc trung thực',
    context: 'Kết hợp Bài 2, Bài 3 & Bài 6',
    detail:
      'Mình đã tự tin hơn khi phân biệt nguồn tài liệu uy tín, không phụ thuộc hoàn toàn vào AI và luôn chú ý ghi nguồn đầy đủ trong bài làm.',
  },
];

export const CHALLENGES_AND_SOLUTIONS: ChallengeItem[] = [
  {
    number: '01',
    challenge: 'Dễ bị rối giữa quá nhiều nguồn thông tin khi bắt đầu tìm kiếm',
    howAddressed:
      'Mình thu hẹp truy vấn bằng toán tử chính xác và ưu tiên tài liệu PDF từ trường đại học hoặc cơ quan chính thức.',
    lessonLearned:
      'Ít nguồn nhưng đáng tin cậy luôn hiệu quả hơn gom quá nhiều trang tin thiếu kiểm chứng.',
  },
  {
    number: '02',
    challenge: 'Giữ sự cân bằng giữa hỗ trợ của AI và cách diễn đạt thật của bản thân',
    howAddressed:
      'Mình tự lên ý tưởng trước rồi mới nhờ AI gợi ý cấu trúc, sau đó đọc lại kỹ và đối chiếu với tài liệu gốc.',
    lessonLearned:
      'Khi hiểu rõ điều mình muốn trình bày, mình sẽ làm chủ công cụ số hiệu quả hơn.',
  },
  {
    number: '03',
    challenge: 'Quản lý nhiều phiên bản tệp khi làm việc cùng nhóm bạn',
    howAddressed:
      'Nhóm thống nhất dùng chung một bản tài liệu trực tuyến, phân công rõ người phụ trách và kiểm tra trước hạn nộp.',
    lessonLearned:
      'Sắp xếp ngăn nắp từ đầu giúp tránh căng thẳng và không bỏ sót chi tiết vào phút cuối.',
  },
];
