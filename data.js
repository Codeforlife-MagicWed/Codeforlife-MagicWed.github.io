window.PORTFOLIO_DATA = {
  profile: {
    github: 'Codeforlife-MagicWed',
    githubUrl: 'https://github.com/Codeforlife-MagicWed',
    email: 'dohoangphuc795@gmail.com',
  },

  i18n: {
    vi: {
      'nav.work': 'Dự án chính',
      'nav.archive': 'Bổ trợ & Labs',
      'nav.craft': 'Chuyên môn',
      'nav.contact': 'Liên hệ',
      'hero.status': 'AI ENGINEER · RAG · LLM FINE-TUNING · NLP & COMPUTER VISION',
      'hero.line1': 'Xây dựng hệ thống',
      'hero.line2': 'AI, RAG & LLM',
      'hero.line3': 'từ gốc đến thực tế.',
      'hero.lead': 'Tập trung vào các hệ thống tự tay thiết kế và kiểm chứng định lượng: Hybrid RAG & LoRA Fine-Tuning (Tiki 22K sản phẩm), ứng dụng AI Full-Stack (EnergySync), phân loại cảm xúc NLP, thị giác máy tính và game 3D WebGL.',
      'hero.ctaWork': 'Xem 5 dự án chính',
      'metrics.core': 'Dự án cốt lõi tự thiết kế & làm chủ',
      'metrics.repos': 'Public repositories trên GitHub',
      'metrics.sync': 'Đồng bộ trực tiếp GitHub API',
      'selected.kicker': 'DỰ ÁN CỐT LÕI (5 CASE STUDIES)',
      'selected.title': 'Những dự án mình trực tiếp xây dựng',
      'archive.kicker': 'MLOPS, CV & BÀI LAB THỰC HÀNH',
      'archive.title': 'Các repo bổ trợ & thực hành chuyên sâu',
      'archive.search': 'Tìm theo tên hoặc công nghệ...',
      'archive.empty': 'Không tìm thấy mục phù hợp.',
      'archive.reset': 'Đặt lại',
      'live.label': 'HOẠT ĐỘNG GẦN NHẤT TRÊN GITHUB',
      'craft.kicker': 'CHUYÊN MÔN & HÀNH TRÌNH',
      'craft.title': 'Năng lực kỹ thuật thực chiến',
      'craft.note': 'Ưu tiên làm chủ từ nền tảng: xử lý dữ liệu, so sánh thực nghiệm mô hình (classical ML đến LLM), kiến trúc backend an toàn, kiểm thử tự động và tối ưu hiệu năng.',
      'journey.kicker': 'MỐC HÀNH TRÌNH',
      'contact.kicker': 'LIÊN HỆ',
      'contact.title': 'Cùng xây dựng sản phẩm AI tiếp theo?',
      'contact.hint': 'Nhấn để sao chép email',
      'contact.mailto': 'Gửi Email trực tiếp',
      'footer.note': 'Hồ sơ kỹ thuật · GitHub Pages',
      'ui.liveDemo': 'Live Demo',
      'ui.videoDemo': 'Video Demo',
      'ui.reportPdf': 'Báo cáo PDF',
      'ui.sourceCode': 'Mã nguồn GitHub',
      'ui.highlights': 'Kiến trúc & Kết quả thực nghiệm',
      'ui.techStack': 'Công nghệ cốt lõi',
      'ui.close': 'Đóng',
      'ui.copied': 'Đã sao chép: dohoangphuc795@gmail.com',
    },
    en: {
      'nav.work': 'Core Work',
      'nav.archive': 'MLOps & Labs',
      'nav.craft': 'Craft',
      'nav.contact': 'Contact',
      'hero.status': 'AI ENGINEER · RAG · LLM FINE-TUNING · NLP & COMPUTER VISION',
      'hero.line1': 'Building real-world',
      'hero.line2': 'AI, RAG & LLM',
      'hero.line3': 'systems from first principles.',
      'hero.lead': 'Focused on end-to-end systems I designed and benchmarked myself: Vietnamese Hybrid RAG & LoRA fine-tuning (22K Tiki products), full-stack AI apps (EnergySync), NLP/CV pipelines, and deterministic 3D WebGL engineering.',
      'hero.ctaWork': 'Explore 5 core projects',
      'metrics.core': 'Core self-built flagship projects',
      'metrics.repos': 'Public repositories on GitHub',
      'metrics.sync': 'Synced live with GitHub API',
      'selected.kicker': 'CORE WORK (5 CASE STUDIES)',
      'selected.title': 'Projects I Designed & Built',
      'archive.kicker': 'MLOPS, CV & STRUCTURED LABS',
      'archive.title': 'Supporting Repos & Hands-on Coursework',
      'archive.search': 'Search repo or technology...',
      'archive.empty': 'No matching items found.',
      'archive.reset': 'Reset',
      'live.label': 'LATEST GITHUB ACTIVITY',
      'craft.kicker': 'CRAFT & JOURNEY',
      'craft.title': 'Hands-on engineering fundamentals',
      'craft.note': 'Built from the ground up: dataset curation, systematic model comparisons (classical ML to LoRA-tuned LLMs), secure backend proxies, contract testing, and performance benchmarking.',
      'journey.kicker': 'MILESTONES',
      'contact.kicker': 'GET IN TOUCH',
      'contact.title': "Let's build something real together.",
      'contact.hint': 'Click to copy email',
      'contact.mailto': 'Send Email directly',
      'footer.note': 'Engineering Portfolio · GitHub Pages',
      'ui.liveDemo': 'Live Demo',
      'ui.videoDemo': 'Demo Video',
      'ui.reportPdf': 'Full Report PDF',
      'ui.sourceCode': 'GitHub Source',
      'ui.highlights': 'Architecture & Measured Results',
      'ui.techStack': 'Core Stack',
      'ui.close': 'Close',
      'ui.copied': 'Copied: dohoangphuc795@gmail.com',
    },
  },

  categories: [
    { id: 'all', vi: 'Tất cả', en: 'All' },
    { id: 'mlops', vi: 'MLOps & Vision (Repo gốc)', en: 'MLOps & Vision (Original)' },
    { id: 'labs', vi: 'AI20K Track 3 (Bài lab thực hành)', en: 'AI20K Track 3 (Hands-on Labs)' },
  ],

  /* =========================================================================
     5 CORE PROJECTS (Section 01 — Selected Work)
     ========================================================================= */
  projects: [
    {
      id: 'energysync',
      flagship: true,
      category: 'core',
      date: '2026.09',
      domain: { vi: 'Full-Stack AI Application', en: 'Full-Stack AI Application' },
      title: {
        vi: 'EnergySync — Gamified AI Time-Orchestration Engine',
        en: 'EnergySync — Gamified AI Time-Orchestration Engine',
      },
      summary: {
        vi: 'Ứng dụng full-stack sắp xếp công việc theo mức năng lượng sinh học (High / Medium / Low) kèm Overload Rescue, Gmail AI Inbox Triage (Google OAuth) và thú ảo desktop Chrono-Egg tương tác vật lý.',
        en: 'Full-stack cognitive time-orchestration platform aligning tasks with circadian energy states (High / Medium / Low), featuring Overload Rescue, Gmail AI Inbox Triage (Google OAuth), and the physics-enabled Chrono-Egg desktop companion.',
      },
      highlights: {
        vi: [
          'Kiến trúc Zero-Exposure Backend Proxy: React 19 + TypeScript 5.8 + Vite 6 + Tailwind v4 gọi qua Express proxy tới @google/genai (Gemini 2.5 Flash), tuyệt đối không lộ API key ở frontend.',
          'Gmail AI Inbox Triage: xác thực Google OAuth, quét email chưa đọc, trích xuất đầu việc và đề xuất mức độ ưu tiên ngay trong giao diện.',
          'Energy-Aware Time-Blocking & Overload Rescue: vòng tròn đo tải tập trung theo thời gian thực (vd. 480 phút/ngày) và tự động cân bằng lại lịch khi quá tải.',
          'Thú ảo desktop Chrono-Egg phong cách Neo-Brutalist với tiến hóa RPG (Chrono-Egg → Celestial Time-Keeper) và âm thanh tổng hợp từ Web Audio API.',
        ],
        en: [
          'Zero-Exposure Backend Proxy: React 19 + TypeScript 5.8 + Vite 6 + Tailwind v4 routed through an Express proxy to @google/genai (Gemini 2.5 Flash), keeping secrets completely isolated from client bundles.',
          'Gmail AI Inbox Triage: Google OAuth integration scanning unread emails to extract actionable tasks and suggest priority tags.',
          'Energy-Aware Time-Blocking & Overload Rescue: live daily focus capacity ring with one-click rebalancing of non-critical tasks to prevent burnout.',
          'Chrono-Egg Neo-Brutalist desktop pet with workspace physics, RPG leveling progression, and native Web Audio API chimes.',
        ],
      },
      tech: ['TypeScript 5.8', 'React 19', 'Vite 6', 'Express', 'Gemini 2.5 Flash', 'Google OAuth'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/EnergySync',
      demoUrl: 'https://energysync-bdo9.onrender.com/',
      videoUrl: 'https://youtu.be/7_6MmGrXVnc',
    },
    {
      id: 'tiki-rag',
      flagship: true,
      category: 'core',
      date: '2026.02',
      domain: { vi: 'Hybrid RAG & LoRA LLM', en: 'Hybrid RAG & LoRA LLM' },
      title: {
        vi: 'E-commerce Chatbot for Tiki using RAG',
        en: 'E-commerce Chatbot for Tiki using RAG',
      },
      summary: {
        vi: 'Trợ lý mua sắm tiếng Việt xây dựng trên 22.102 sản phẩm Tiki & 116 mục FAQ, kết hợp Hybrid Retrieval (BGE-M3 + BM25 + RRF trên Qdrant) với LoRA fine-tuning so sánh PhoGPT-4B, Qwen1.8 và Qwen2.5-7B.',
        en: 'Vietnamese shopping assistant built on 22,102 Tiki products & 116 FAQs, pairing Hybrid Retrieval (BGE-M3 + BM25 + RRF in Qdrant) with LoRA fine-tuning across PhoGPT-4B, Qwen1.8, and Qwen2.5-7B-Instruct.',
      },
      highlights: {
        vi: [
          'Thu thập & chuẩn hóa dữ liệu thực từ Tiki: 22.102 sản phẩm (thương hiệu, giá, rating, thông số) và 116 FAQ thuộc 6 nhóm chính sách.',
          'Pipeline Hybrid RAG 5 tầng: Dense BGE-M3 + Sparse BM25 + Reciprocal Rank Fusion (RRF) lưu trên Qdrant kết hợp Query Routing & Product Chunk Expansion.',
          'Fine-tune LoRA trên ~9.000 mẫu instruction–response (90/10, fp16/bf16): Qwen1.8 đạt 99/100 câu truy vấn thực tế chính xác; Qwen2.5-7B-Instruct dẫn đầu về suy luận phức tạp và vượt rõ rệt PhoGPT-4B.',
          'Kiểm soát ảo giác chặt chẽ: ép buộc sinh câu trả lời bám ngữ cảnh truy xuất, lọc sạch context và trả về fallback khi thiếu thông tin.',
        ],
        en: [
          'Curated real Tiki dataset: 22,102 products (specs, normalized prices, ratings, reviews) and 116 FAQ entries across 6 policy categories.',
          '5-stage Hybrid RAG architecture: BGE-M3 dense embeddings + BM25 sparse search + Reciprocal Rank Fusion (RRF) on Qdrant with query routing and chunk expansion.',
          'LoRA fine-tuning on ~9,000 instruction–response pairs (90/10 split, fp16/bf16): Qwen1.8 scored 99/100 on real-world test queries while Qwen2.5-7B-Instruct led complex reasoning over PhoGPT-4B.',
          'Strict hallucination controls: evidence-grounded generation, context sanitization, and explicit no-information fallbacks.',
        ],
      },
      tech: ['Python', 'BGE-M3', 'BM25 + RRF', 'Qdrant', 'LoRA (Qwen2.5 / PhoGPT)'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/E-commerce-for-Tiki-with-RAG',
    },
    {
      id: 'dao-den-long',
      flagship: true,
      category: 'core',
      date: '2026.11',
      domain: { vi: '3D WebGL & Simulation', en: '3D WebGL & Simulation' },
      title: {
        vi: 'Đảo Đèn Lồng — Game phiêu lưu 3D WebGL',
        en: 'Lantern Island — 3D WebGL Adventure Game',
      },
      summary: {
        vi: 'Game phiêu lưu 3D góc nhìn thứ ba qua 3 Đêm (Đảo Bến, Đảo Cau, Đảo Chuông) với kiến trúc tách lõi mô phỏng tất định 60 tick/s và đồ họa Three.js InstancedMesh — đạt 59.1 FPS ở 1280×720 và 23/23 test.',
        en: 'Third-person 3D WebGL adventure across 3 nights built with a deterministic 60 tick/s headless core cleanly decoupled from Three.js rendering — hitting 59.1 avg FPS at 1280×720 and 23/23 passing contract tests.',
      },
      highlights: {
        vi: [
          'Hiệu năng đo thực tế (Puppeteer Chromium 1280×720, tắt vsync, 200 Bóng Mực + 100 đom đóm): avg 59.1 FPS, p95 frame time 16.8 ms, tải trang 849 ms, JS heap 15.6 MB.',
          'Độ bền hệ thống: vượt qua 23/23 unit/contract/regression tests (Contract v1.3) và Soak Test 10 Đêm liên tiếp với 0 crash (RAM ổn định 44.1 → 48 MB).',
          'Đồ họa & trải nghiệm tự thiết kế: sông suối CatmullRomCurve3 + UV scroll, cỏ 3D InstancedMesh đung đưa theo gió, Bóng Mực có eye-tracking liếc theo nhân vật Mây và cảnh Bình Minh 3D 4.2 giây.',
          'Tích hợp Accessibility toàn diện: đổi phím tự do có kiểm trùng, bảng màu hỗ trợ mù màu, chữ lớn ×1.25 và chế độ giảm chuyển động.',
        ],
        en: [
          'Measured Puppeteer 3D benchmark (1280×720, vsync off, 200 enemies + 100 fireflies): 59.1 avg FPS, 16.8 ms p95 frame time, 849 ms load time, and 15.6 MB JS heap.',
          'Deterministic engineering: 23/23 passing contract & regression tests (Contract v1.3) plus a 10-night soak test with 0 crashes (44.1 → 48 MB).',
          'Custom Three.js craft: CatmullRomCurve3 UV-scrolling rivers, wind-swaying InstancedMesh grass, eye-tracking multi-layer enemies, and a 4.2s 3D sunrise cinematic.',
          'Full accessibility support: custom keybind remapping, colorblind palette, ×1.25 large UI text, directional alerts, and reduced-motion mode.',
        ],
      },
      tech: ['JavaScript', 'Three.js / WebGL', 'Deterministic Engine', 'Puppeteer Bench', 'Docker'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-DAY12-DoHoangPhuc-2A202603652-AI-SDLC-Dao-Den-Long',
    },
    {
      id: 'text-emotion',
      flagship: true,
      category: 'core',
      date: '2025.07',
      domain: { vi: 'NLP · Multi-Model Benchmark', en: 'NLP · Multi-Model Benchmark' },
      title: {
        vi: 'Text Emotion Classification (GoEmotions)',
        en: 'Text Emotion Classification (GoEmotions)',
      },
      summary: {
        vi: 'Nghiên cứu và thực nghiệm phân loại cảm xúc văn bản đa lớp trên bộ dữ liệu GoEmotions, so sánh có hệ thống từ Machine Learning cổ điển (Logistic Regression, SVM) đến Transformers (BERT-base, RoBERTa, DeBERTa).',
        en: 'Systematic multi-class text emotion classification benchmark on the GoEmotions dataset, comparing classical ML baselines (Logistic Regression, SVM) against fine-tuned Transformers (BERT-base, RoBERTa, DeBERTa).',
      },
      highlights: {
        vi: [
          'Thiết kế thực nghiệm tiến dần theo độ phức tạp: TF-IDF + Logistic Regression / SVM làm baseline đối chiếu trực tiếp với BERT-base, RoBERTa và DeBERTa.',
          'Xử lý bài toán phân loại cảm xúc tinh tế nhiều nhãn trên bộ dữ liệu GoEmotions với đánh giá công bằng trên cùng tập kiểm thử.',
          'Xây dựng giao diện demo tương tác trực quan để nhập văn bản và kiểm tra xác suất cảm xúc dự đoán theo thời gian thực.',
        ],
        en: [
          'Progressive experimental design benchmarking TF-IDF + Logistic Regression & SVM baselines directly against BERT-base, RoBERTa, and DeBERTa.',
          'Tackles fine-grained emotion recognition on GoEmotions with consistent preprocessing and evaluation splits.',
          'Includes an interactive demo UI visualizing real-time predicted emotions on custom user inputs.',
        ],
      },
      tech: ['Python', 'PyTorch', 'DeBERTa', 'RoBERTa', 'BERT-base', 'Scikit-learn (LR / SVM)'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/text_emotion_classification',
    },
    {
      id: 'face-recognition',
      flagship: true,
      category: 'core',
      date: '2025.07',
      domain: { vi: 'Computer Vision · Real-Time', en: 'Computer Vision · Real-Time' },
      title: {
        vi: 'Face Recognition & Real-Time Tracking',
        en: 'Face Recognition & Real-Time Tracking',
      },
      summary: {
        vi: 'Hệ thống nhận diện và bám vết khuôn mặt thời gian thực qua webcam kết hợp Haar Cascade (phát hiện), LBPH (nhận diện) và KCF (tracking) — tối ưu tốc độ xử lý trên CPU kèm báo cáo kỹ thuật đầy đủ.',
        en: 'Real-time webcam face recognition and tracking pipeline combining Haar Cascade detection, LBPH recognition, and KCF correlation-filter tracking — optimized for CPU video streams with a full technical report.',
      },
      highlights: {
        vi: [
          'Tách rõ 3 tầng xử lý kinh điển: Haar Cascade phát hiện khuôn mặt → LBPH (Local Binary Pattern Histogram) nhận dạng danh tính → KCF bám vết liên tục giữa các khung hình.',
          'Kết hợp tracking KCF giúp giảm tải chi phí detect từng frame và duy trì bounding box mượt mà khi khuôn mặt di chuyển.',
          'Hoàn chỉnh toàn bộ quy trình từ tiền xử lý dữ liệu, huấn luyện model, chạy thực tế trên webcam đến viết báo cáo kỹ thuật PDF chi tiết.',
        ],
        en: [
          'Clean 3-stage classical CV pipeline: Haar Cascade face detection → LBPH identity recognition → KCF (Kernelized Correlation Filter) continuous video tracking.',
          'Hybrid detection + KCF tracking lowers per-frame compute overhead while maintaining smooth bounding-box updates.',
          'Covers dataset preprocessing, LBPH training, live webcam inference, and a complete written technical PDF report.',
        ],
      },
      tech: ['Python', 'OpenCV', 'Haar Cascade', 'LBPH', 'KCF Tracking'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/face_recognition_and_tracking',
      reportUrl: 'https://github.com/Codeforlife-MagicWed/face_recognition_and_tracking/blob/main/Face_recognition_and_tracking.pdf',
    },

    /* =======================================================================
       SUPPORTING ORIGINAL REPOS (MLOps & Vision — non-fork)
       ======================================================================= */
    {
      id: 'triton-onnx',
      flagship: false,
      category: 'mlops',
      date: '2025.02',
      domain: { vi: 'MLOps · Original Repo', en: 'MLOps · Original Repo' },
      title: {
        vi: 'PyTorch → ONNX → NVIDIA Triton Serving',
        en: 'PyTorch → ONNX → NVIDIA Triton Serving',
      },
      summary: {
        vi: 'Chuỗi 3 repo gốc thực hành tối ưu và phục vụ mô hình: xuất PyTorch sang ONNX, triển khai ONNX Runtime và cấu hình Docker image NVIDIA Triton tinh gọn (ONNXRuntime, TensorRT, vLLM).',
        en: '3-repo original serving track covering PyTorch-to-ONNX export, ONNX Runtime deployment, and lean NVIDIA Triton Inference Server Docker images (ONNXRuntime, TensorRT-LLM, vLLM).',
      },
      highlights: {
        vi: [
          'Tối ưu image Triton loại bỏ các backend không dùng, kèm script tự tải model từ Hugging Face bằng Docker Compose.',
          'Nối liền 3 repo: Pytorch_to_ONNX → Deploy-ONNX-model → Triton-Inference-Server-Images.',
        ],
        en: [
          'Lean Triton server images removing unused backends with automated Hugging Face model loading via Docker Compose.',
          'Spans 3 original repositories: Pytorch_to_ONNX, Deploy-ONNX-model, and Triton-Inference-Server-Images.',
        ],
      },
      tech: ['NVIDIA Triton', 'ONNX Runtime', 'TensorRT', 'PyTorch', 'Docker'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/Triton-Inference-Server-Images',
    },
    {
      id: 'multiple-class-detection',
      flagship: false,
      category: 'mlops',
      date: '2025.07',
      domain: { vi: 'Computer Vision · Original', en: 'Computer Vision · Original' },
      title: {
        vi: 'Multiple Class Detection with YOLOv8',
        en: 'Multiple Class Detection with YOLOv8',
      },
      summary: {
        vi: 'Phát hiện và phân loại 20 lớp đối tượng (Person, Animal, Vehicle, Indoor) sử dụng mô hình YOLOv8.',
        en: 'Object detection and classification across 20 classes (Person, Animal, Vehicle, Indoor) using YOLOv8.',
      },
      highlights: {
        vi: [
          'Bao phủ 20 nhãn đối tượng thuộc 4 nhóm chính từ tiền xử lý dữ liệu đến huấn luyện & suy luận YOLOv8.',
          'Bổ trợ nền tảng Computer Vision song song với hệ thống Face Recognition & Tracking.',
        ],
        en: [
          'Covers 20 target object classes across 4 semantic categories with YOLOv8 training and inference notebooks.',
          'Complements classical CV work alongside the Face Recognition & Tracking pipeline.',
        ],
      },
      tech: ['Python', 'YOLOv8', 'PyTorch', 'Computer Vision'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/multiple_class_detection',
    },
    {
      id: 'catvton-deploy',
      flagship: false,
      category: 'mlops',
      date: '2025.03',
      domain: { vi: 'Diffusion · Original Repo', en: 'Diffusion · Original Repo' },
      title: {
        vi: 'CatVTON Virtual Try-On Deployment',
        en: 'CatVTON Virtual Try-On Deployment',
      },
      summary: {
        vi: 'Thiết lập môi trường và chạy pipeline suy luận thử đồ ảo (Virtual Try-On) dựa trên mô hình Diffusion CatVTON và bộ dữ liệu VITON-HD.',
        en: 'Environment setup and inference deployment pipeline for high-resolution Virtual Try-On using the CatVTON diffusion model on VITON-HD.',
      },
      highlights: {
        vi: [
          'Chuẩn hóa môi trường Conda và quy trình chạy suy luận thử đồ ảo CatVTON trên ảnh VITON-HD.',
        ],
        en: [
          'Reproducible Conda environment and inference pipeline for CatVTON diffusion try-on.',
        ],
      },
      tech: ['Python', 'Diffusion', 'CatVTON', 'PyTorch'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/CatVTON-deploy',
    },

    /* =======================================================================
       HANDS-ON COURSEWORK LABS (AI20K Track 3 — Transparently labeled as Labs)
       ======================================================================= */
    {
      id: 'lab-voice-mcp',
      flagship: false,
      category: 'labs',
      date: '2026.12',
      domain: { vi: 'AI20K Lab · Day 24 & 26', en: 'AI20K Lab · Day 24 & 26' },
      title: {
        vi: 'Voice Agent (Pipecat) & Multi-Agent MCP / AI Gateway',
        en: 'Voice Agent (Pipecat) & Multi-Agent MCP / AI Gateway',
      },
      summary: {
        vi: 'Bài thực hành chuyên sâu AI20K Track 3 (fork từ starter lab): dựng voice agent tiếng Việt (STT/LLM/TTS + search_knowledge) và hệ thống đa tác tử dùng MCP, AI Gateway & AG-UI.',
        en: 'Structured AI20K Track 3 hands-on labs (built on course starters): Vietnamese Pipecat voice Q&A agent and multi-agent investigation with MCP, AI Gateway, and AG-UI.',
      },
      highlights: {
        vi: [
          'Thực hành tích hợp pipeline thoại Pipecat thời gian thực bám knowledge base (Day 26).',
          'Thực hành kết nối nhiều agent qua giao thức MCP, AI Gateway và AG-UI (Day 24).',
        ],
        en: [
          'Hands-on Pipecat real-time Vietnamese voice pipeline with grounded search_knowledge tool (Day 26).',
          'Multi-agent investigation workflow over MCP, AI Gateway, and AG-UI (Day 24).',
        ],
      },
      tech: ['Python', 'Pipecat', 'MCP', 'AI Gateway', 'AG-UI'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day26-DoHoangPhuc-2A202603652-VoiceAgent',
    },
    {
      id: 'lab-posttrain-rl',
      flagship: false,
      category: 'labs',
      date: '2026.12',
      domain: { vi: 'AI20K Lab · Day 21 & 22', en: 'AI20K Lab · Day 21 & 22' },
      title: {
        vi: 'LoRA SFT (Qwen3-0.6B) & RLVR Post-Training (GRPO / DAPO)',
        en: 'LoRA SFT (Qwen3-0.6B) & RLVR Post-Training (GRPO / DAPO)',
      },
      summary: {
        vi: 'Bài thực hành huấn luyện hậu kỳ AI20K Track 3 (fork từ starter lab): mask audit + LoRA SFT trên Qwen3-0.6B và RLVR với GRPO/DAPO trên Qwen3.5-2B.',
        en: 'AI20K Track 3 post-training labs (built on course starters): loss-mask auditing + LoRA SFT on Qwen3-0.6B and RLVR (GRPO & DAPO) on Qwen3.5-2B.',
      },
      highlights: {
        vi: [
          'Thực hành đối chiếu công bằng giữa model nhỏ đã fine-tune LoRA SFT và prompted base model (Day 21).',
          'Thực hành hàm reward kiểm chứng tự động (RLVR) so sánh GRPO và DAPO (Day 22).',
        ],
        en: [
          'Controlled benchmark comparing LoRA SFT Qwen3-0.6B against prompt-engineered base model (Day 21).',
          'Verifiable-reward post-training experiments comparing GRPO and DAPO (Day 22).',
        ],
      },
      tech: ['Python', 'LoRA SFT', 'RLVR', 'GRPO', 'DAPO'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day22-DoHoangPhuc-2A202603652-PostTrainingRL',
    },
    {
      id: 'lab-graphrag-memory',
      flagship: false,
      category: 'labs',
      date: '2026.12',
      domain: { vi: 'AI20K Lab · Day 17 & 18', en: 'AI20K Lab · Day 17 & 18' },
      title: {
        vi: 'GraphRAG Benchmark & Agent Memory Systems',
        en: 'GraphRAG Benchmark & Agent Memory Systems',
      },
      summary: {
        vi: 'Bài thực hành truy xuất & bộ nhớ AI20K Track 3 (fork từ starter lab): benchmark 6 kiến trúc RAG/GraphRAG trên corpus 110 trang và bộ nhớ xuyên phiên nén ngữ cảnh.',
        en: 'AI20K Track 3 retrieval & memory labs (built on course starters): 6-architecture GraphRAG benchmark across 110 pages and persistent cross-session agent memory.',
      },
      highlights: {
        vi: [
          'Đo ROI đánh chỉ mục giữa Flat RAG, Agentic Retrieval, Compiled Wiki và Knowledge Graph (Day 17).',
          'Xây dựng bộ nhớ bền vững User.md + nén ngữ cảnh chạy hoàn toàn offline (Day 18).',
        ],
        en: [
          'Measured indexing ROI across Flat RAG, Agentic Retrieval, Compiled Wiki, and Knowledge Graph (Day 17).',
          'Offline persistent User.md memory with context compaction verified by pytest (Day 18).',
        ],
      },
      tech: ['Python', 'GraphRAG', 'Knowledge Graph', 'Agent Memory'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day17-DoHoangPhuc-2A202603652-GraphRagAndKnowledgeGraphs',
    },
    {
      id: 'lab-evals-security',
      flagship: false,
      category: 'labs',
      date: '2026.11',
      domain: { vi: 'AI20K Lab · Day 09, 11 & 14', en: 'AI20K Lab · Day 09, 11 & 14' },
      title: {
        vi: 'Agent Evals, Guardrails Red/Blue Team & Observability',
        en: 'Agent Evals, Guardrails Red/Blue Team & Observability',
      },
      summary: {
        vi: 'Chuỗi bài thực hành vận hành & an toàn AI20K (fork từ starter lab): pydantic-evals + CI gate, phòng thủ Blue/Red Team và Docker deployment graceful shutdown.',
        en: 'AI20K reliability & safety labs (built on course starters): pydantic-evals + CI gates, Blue/Red-Team guardrails, and Docker graceful-shutdown observability.',
      },
      highlights: {
        vi: [
          'Thực hành hiệu chuẩn LLM-as-a-Judge (Day 09), Blue/Red Team Guardrails (Day 11) và 12/12 tiêu chí production container (Day 14).',
        ],
        en: [
          'Hands-on judge calibration (Day 09), Blue/Red-Team guardrails (Day 11), and 12-point Docker readiness (Day 14).',
        ],
      },
      tech: ['Python', 'pydantic-evals', 'Guardrails', 'Docker', 'Observability'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-DAY11-DoHoangPhuc-2A202603652-Guardrails-HITL-Responsible-AI',
    },
  ],

  capabilities: [
    {
      num: '01',
      title: { vi: 'RAG, Truy xuất lai & Fine-Tuning LLM', en: 'Hybrid RAG & LLM Fine-Tuning' },
      desc: {
        vi: 'Thiết kế hệ thống RAG tiếng Việt từ dữ liệu thực (22K+ sản phẩm), kết hợp Dense + Sparse + RRF trên Qdrant, fine-tune LoRA (Qwen2.5, PhoGPT) và kiểm soát ảo giác.',
        en: 'Designing Vietnamese RAG systems on real datasets (22K+ products), combining Dense + Sparse + RRF in Qdrant, LoRA fine-tuning (Qwen2.5, PhoGPT), and hallucination control.',
      },
      inline: 'BGE-M3 · BM25 · RRF · Qdrant · LoRA Fine-Tuning · Qwen2.5 · PhoGPT · GraphRAG · Hallucination Control',
    },
    {
      num: '02',
      title: { vi: 'NLP & Computer Vision Thực nghiệm', en: 'Applied NLP & Computer Vision' },
      desc: {
        vi: 'Thực nghiệm bài bản từ thuật toán cổ điển đến Deep Learning hiện đại: phân loại cảm xúc GoEmotions (LR/SVM → DeBERTa), nhận diện & bám vết khuôn mặt thời gian thực và YOLOv8.',
        en: 'Rigorous modeling from classical baselines to modern Deep Learning: GoEmotions NLP (LR/SVM → DeBERTa), real-time Haar/LBPH/KCF face tracking, and YOLOv8 detection.',
      },
      inline: 'PyTorch · DeBERTa · RoBERTa · BERT · Scikit-learn · OpenCV · Haar / LBPH / KCF · YOLOv8 · CatVTON',
    },
    {
      num: '03',
      title: { vi: 'Full-Stack AI & Kỹ thuật 3D WebGL', en: 'Full-Stack AI & 3D WebGL Systems' },
      desc: {
        vi: 'Biến mô hình AI và ý tưởng tương tác thành sản phẩm chạy thật: kiến trúc React 19 + TypeScript + Express proxy bảo mật, Google OAuth, Three.js WebGL tối ưu FPS và kiểm thử tự động.',
        en: 'Shipping polished interactive products: React 19 + TypeScript + secure Express AI proxies, Google OAuth integrations, FPS-benchmarked Three.js WebGL, and deterministic testing.',
      },
      inline: 'TypeScript · React 19 · Vite · TailwindCSS v4 · Express · Gemini API · Three.js · Puppeteer · Docker',
    },
    {
      num: '04',
      title: { vi: 'Model Serving & Agentic AI Foundations', en: 'Model Serving & Agentic Foundations' },
      desc: {
        vi: 'Triển khai tối ưu inference qua PyTorch → ONNX → NVIDIA Triton, cùng nền tảng thực hành Agentic AI hiện đại (MCP, Pipecat Voice AI, RLVR, Guardrails & Evals).',
        en: 'Inference optimization via PyTorch → ONNX → NVIDIA Triton, paired with structured hands-on experience in MCP, Pipecat Voice AI, RLVR, guardrails, and agent evals.',
      },
      inline: 'NVIDIA Triton · ONNX Runtime · TensorRT · MCP · Pipecat · RLVR (GRPO/DAPO) · pydantic-evals',
    },
  ],

  timeline: [
    {
      period: { vi: '11 — 12/2026', en: 'Nov — Dec 2026' },
      title: {
        vi: 'Đảo Đèn Lồng (3D WebGL) & Chuỗi thực hành AI20K Track 3 (VinUniversity)',
        en: 'Lantern Island (3D WebGL) & AI20K Track 3 Labs (VinUniversity)',
      },
      desc: {
        vi: 'Hoàn thiện game 3D Đảo Đèn Lồng (23/23 contract tests, 59.1 FPS @ 1280×720, 0 crash soak test) và hoàn thành chương trình thực hành chuyên sâu AI20K Track 3 về Agentic AI, MCP, Voice AI, GraphRAG, LoRA & RLVR.',
        en: 'Built Lantern Island 3D (23/23 contract tests, 59.1 FPS @ 1280×720, 0-crash 10-night soak test) alongside the AI20K Track 3 intensive hands-on labs in Agentic AI, MCP, Voice AI, GraphRAG, and post-training.',
      },
    },
    {
      period: { vi: '08 — 09/2026', en: 'Aug — Sep 2026' },
      title: {
        vi: 'Phát hành EnergySync — Full-Stack AI Time-Orchestration Engine',
        en: 'Shipped EnergySync — Full-Stack AI Time-Orchestration Engine',
      },
      desc: {
        vi: 'Tự xây dựng và deploy live ứng dụng quản lý thời gian theo năng lượng sinh học với React 19, TypeScript, Express proxy bảo mật, Gemini 2.5 Flash, Gmail AI Triage và thú ảo Chrono-Egg.',
        en: 'Designed and deployed a full-stack energy-aware productivity app with React 19, TypeScript, zero-exposure Express proxy, Gemini 2.5 Flash, Gmail OAuth triage, and Chrono-Egg.',
      },
    },
    {
      period: { vi: '02/2026', en: 'Feb 2026' },
      title: {
        vi: 'E-commerce Chatbot for Tiki using Hybrid RAG & LoRA',
        en: 'E-commerce Chatbot for Tiki using Hybrid RAG & LoRA',
      },
      desc: {
        vi: 'Xây dựng hệ thống Hybrid RAG (BGE-M3 + BM25 + RRF + Qdrant) trên 22.102 sản phẩm Tiki & 116 FAQ, fine-tune LoRA so sánh PhoGPT-4B, Qwen1.8 (99/100 truy vấn đúng) và Qwen2.5-7B-Instruct.',
        en: 'Engineered a Vietnamese Hybrid RAG system (BGE-M3 + BM25 + RRF + Qdrant) over 22,102 Tiki products & 116 FAQs, LoRA fine-tuning PhoGPT-4B, Qwen1.8 (99/100 test accuracy), and Qwen2.5-7B-Instruct.',
      },
    },
    {
      period: { vi: '02 — 07/2025', en: 'Feb — Jul 2025' },
      title: {
        vi: 'NLP, Computer Vision & MLOps Serving',
        en: 'NLP, Computer Vision & MLOps Serving',
      },
      desc: {
        vi: 'Hoàn thiện Text Emotion Classification (GoEmotions: LR/SVM → DeBERTa), Face Recognition & Tracking (Haar/LBPH/KCF + báo cáo PDF), YOLOv8 20 lớp, CatVTON Diffusion và chuỗi PyTorch → ONNX → NVIDIA Triton.',
        en: 'Built GoEmotions Text Emotion Classification (LR/SVM → DeBERTa), real-time Face Recognition & Tracking (Haar/LBPH/KCF + PDF report), 20-class YOLOv8, CatVTON, and PyTorch → ONNX → NVIDIA Triton serving.',
      },
    },
  ],

  fallbackLiveRepos: [
    { name: 'EnergySync', html_url: 'https://github.com/Codeforlife-MagicWed/EnergySync' },
    { name: 'E-commerce-for-Tiki-with-RAG', html_url: 'https://github.com/Codeforlife-MagicWed/E-commerce-for-Tiki-with-RAG' },
    { name: 'AI-SDLC-Dao-Den-Long', html_url: 'https://github.com/Codeforlife-MagicWed/K5-L3A-DAY12-DoHoangPhuc-2A202603652-AI-SDLC-Dao-Den-Long' },
    { name: 'text_emotion_classification', html_url: 'https://github.com/Codeforlife-MagicWed/text_emotion_classification' },
    { name: 'face_recognition_and_tracking', html_url: 'https://github.com/Codeforlife-MagicWed/face_recognition_and_tracking' },
  ],
};
