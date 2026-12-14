window.PORTFOLIO_DATA = {
  profile: {
    github: 'Codeforlife-MagicWed',
    githubUrl: 'https://github.com/Codeforlife-MagicWed',
    email: 'dohoangphuc795@gmail.com',
  },

  i18n: {
    vi: {
      'nav.work': 'Dự án',
      'nav.archive': 'Danh mục',
      'nav.craft': 'Chuyên môn',
      'nav.contact': 'Liên hệ',
      'hero.status': 'AI SYSTEMS ENGINEER · VINUNI AI20K TRACK 3 · AVAILABLE',
      'hero.line1': 'Xây dựng hệ thống',
      'hero.line2': 'Agentic AI & LLM',
      'hero.line3': 'chạy thật, đo được.',
      'hero.lead': 'Từ kiến trúc đa tác tử (MCP, AI Gateway), Voice AI tiếng Việt (Pipecat), huấn luyện hậu kỳ LoRA/RLVR đến hạ tầng serving NVIDIA Triton và ứng dụng full-stack.',
      'hero.ctaWork': 'Xem dự án chọn lọc',
      'metrics.repos': 'Public repositories trên GitHub',
      'metrics.systems': 'Hệ thống Agentic, RAG & RLVR',
      'metrics.sync': 'Đồng bộ trực tiếp GitHub API',
      'selected.kicker': 'DỰ ÁN CHỌN LỌC',
      'selected.title': 'Những hệ thống tiêu biểu',
      'archive.kicker': 'DANH MỤC HỆ THỐNG',
      'archive.title': 'Toàn bộ dự án & phòng lab',
      'archive.search': 'Tìm theo tên hoặc công nghệ...',
      'archive.empty': 'Không tìm thấy dự án phù hợp.',
      'archive.reset': 'Đặt lại',
      'live.label': 'CẬP NHẬT GẦN NHẤT TRÊN GITHUB',
      'craft.kicker': 'CHUYÊN MÔN & HÀNH TRÌNH',
      'craft.title': 'Tư duy hệ thống xuyên suốt vòng đời AI',
      'craft.note': 'Không chỉ gọi API model — mình tập trung vào dữ liệu, truy xuất, tinh chỉnh trọng số, kiểm chứng tự động, bảo mật và tốc độ triển khai thực tế.',
      'journey.kicker': 'MỐC HÀNH TRÌNH',
      'contact.kicker': 'LIÊN HỆ',
      'contact.title': 'Cùng xây dựng hệ thống AI tiếp theo?',
      'contact.hint': 'Nhấn để sao chép email',
      'contact.mailto': 'Gửi Email trực tiếp',
      'footer.note': 'Hồ sơ kỹ thuật · GitHub Pages',
      'ui.liveDemo': 'Live Demo',
      'ui.sourceCode': 'Mã nguồn GitHub',
      'ui.highlights': 'Điểm nhấn kiến trúc',
      'ui.techStack': 'Công nghệ cốt lõi',
      'ui.close': 'Đóng',
      'ui.copied': 'Đã sao chép: dohoangphuc795@gmail.com',
    },
    en: {
      'nav.work': 'Work',
      'nav.archive': 'Archive',
      'nav.craft': 'Craft',
      'nav.contact': 'Contact',
      'hero.status': 'AI SYSTEMS ENGINEER · VINUNI AI20K TRACK 3 · AVAILABLE',
      'hero.line1': 'Engineering grounded',
      'hero.line2': 'Agentic AI & LLM',
      'hero.line3': 'systems that ship.',
      'hero.lead': 'From multi-agent protocols (MCP, AI Gateway), real-time Vietnamese Voice AI (Pipecat), and LoRA/RLVR post-training to NVIDIA Triton serving and full-stack AI apps.',
      'hero.ctaWork': 'Explore selected work',
      'metrics.repos': 'Public repositories on GitHub',
      'metrics.systems': 'Agentic, RAG & RLVR systems',
      'metrics.sync': 'Synced live with GitHub API',
      'selected.kicker': 'SELECTED WORK',
      'selected.title': 'Flagship AI Systems',
      'archive.kicker': 'SYSTEMS ARCHIVE',
      'archive.title': 'All Projects & Technical Labs',
      'archive.search': 'Search project or technology...',
      'archive.empty': 'No matching projects found.',
      'archive.reset': 'Reset',
      'live.label': 'LATEST GITHUB ACTIVITY',
      'craft.kicker': 'CRAFT & JOURNEY',
      'craft.title': 'Systems thinking across the AI lifecycle',
      'craft.note': 'Beyond API wrappers — focused on retrieval architecture, post-training, verifiable evaluation, security guardrails, and production serving.',
      'journey.kicker': 'MILESTONES',
      'contact.kicker': 'GET IN TOUCH',
      'contact.title': "Let's build the next AI system together.",
      'contact.hint': 'Click to copy email',
      'contact.mailto': 'Send Email directly',
      'footer.note': 'Engineering Portfolio · GitHub Pages',
      'ui.liveDemo': 'Live Demo',
      'ui.sourceCode': 'GitHub Source',
      'ui.highlights': 'Architecture Highlights',
      'ui.techStack': 'Core Stack',
      'ui.close': 'Close',
      'ui.copied': 'Copied: dohoangphuc795@gmail.com',
    },
  },

  categories: [
    { id: 'all', vi: 'Tất cả', en: 'All' },
    { id: 'agents', vi: 'Agentic & MCP', en: 'Agentic & MCP' },
    { id: 'llm', vi: 'Post-Training & RAG', en: 'Post-Training & RAG' },
    { id: 'product', vi: 'Full-Stack & 3D', en: 'Full-Stack & 3D' },
    { id: 'mlops', vi: 'MLOps & Vision', en: 'MLOps & Vision' },
  ],

  projects: [
    {
      id: 'energysync',
      flagship: true,
      category: 'product',
      date: '2026.09',
      domain: { vi: 'Full-Stack AI Product', en: 'Full-Stack AI Product' },
      title: {
        vi: 'EnergySync',
        en: 'EnergySync',
      },
      summary: {
        vi: 'Ứng dụng full-stack điều phối công việc theo mức năng lượng sinh học thời gian thực, tích hợp AI Playbooks (Gemini 2.5 Flash) và thú ảo desktop Neo-Brutalist (Chrono-Egg).',
        en: 'Full-stack cognitive time-orchestration app aligning tasks with real-time biological energy states, powered by Gemini 2.5 Flash playbooks and a Neo-Brutalist desktop pet (Chrono-Egg).',
      },
      highlights: {
        vi: [
          'Codebase TypeScript full-stack 520KB+ với React 19, Vite 6, TailwindCSS v4 và Express API.',
          'Google Gemini 2.5 Flash sinh kế hoạch hành động thích ứng giúp giảm burnout thay vì to-do list cứng nhắc.',
          'Đã triển khai Live Demo công khai trên Render với trải nghiệm tương tác mượt mà.',
        ],
        en: [
          '520KB+ full-stack TypeScript codebase built with React 19, Vite 6, TailwindCSS v4, and Express.',
          'Google Gemini 2.5 Flash generates adaptive cognitive playbooks aligned with daily capacity.',
          'Deployed publicly on Render with real-time interactive gamification.',
        ],
      },
      tech: ['TypeScript', 'React 19', 'Vite 6', 'TailwindCSS v4', 'Express', 'Gemini 2.5 Flash'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/EnergySync',
      demoUrl: 'https://energysync-bdo9.onrender.com/',
    },
    {
      id: 'voice-agent',
      flagship: true,
      category: 'agents',
      date: '2026.12',
      domain: { vi: 'Multimodal Voice AI', en: 'Multimodal Voice AI' },
      title: {
        vi: 'Vietnamese Voice Q&A Agent',
        en: 'Vietnamese Voice Q&A Agent',
      },
      summary: {
        vi: 'Voice Agent hỏi đáp tiếng Việt thời gian thực trên trình duyệt với Pipecat (STT → LLM → TTS), chỉ phản hồi dựa trên bằng chứng từ tool search_knowledge để chống bịa.',
        en: 'Real-time browser-based Vietnamese voice agent built on Pipecat (STT → LLM → TTS), strictly grounded through a search_knowledge tool to prevent hallucinations.',
      },
      highlights: {
        vi: [
          'Pipeline thoại thời gian thực kết nối Speech-to-Text, LLM reasoning và Text-to-Speech tiếng Việt.',
          'Cơ chế tool-grounded answers: bắt buộc tra cứu tri thức qua search_knowledge trước khi phát thoại.',
          'Xử lý tự nhiên các câu hỏi ngoài phạm vi tài liệu mà không suy diễn sai lệch.',
        ],
        en: [
          'Low-latency voice pipeline orchestrating Vietnamese STT, LLM reasoning, and natural TTS.',
          'Tool-grounded architecture enforcing search_knowledge lookups before generating speech.',
          'Graceful out-of-scope handling to maintain factual fidelity during live conversations.',
        ],
      },
      tech: ['Python', 'Pipecat', 'STT / TTS', 'Tool Grounding', 'Voice AI'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day26-DoHoangPhuc-2A202603652-VoiceAgent',
    },
    {
      id: 'mcp-a2a-gateway',
      flagship: true,
      category: 'agents',
      date: '2026.12',
      domain: { vi: 'Multi-Agent · MCP', en: 'Multi-Agent · MCP' },
      title: {
        vi: 'Multi-Agent MCP & AI Gateway',
        en: 'Multi-Agent MCP & AI Gateway',
      },
      summary: {
        vi: 'Hệ thống đa tác tử điều tra khiếu nại thương mại điện tử qua MCP, A2A, AI Gateway, MCP Apps và AG-UI — chỉ kết luận khi truy xuất đủ bằng chứng xác thực.',
        en: 'Evidence-driven multi-agent system investigating e-commerce disputes via MCP, A2A, AI Gateway, MCP Apps, and AG-UI — strictly enforcing verifiable proof before conclusions.',
      },
      highlights: {
        vi: [
          'Điều phối nhiều agent chuyên biệt thông qua Model Context Protocol (MCP) và AI Gateway tập trung.',
          'Giao diện tương tác trực tiếp bằng MCP Apps kết hợp giao thức streaming AG-UI.',
          'Chạy hoàn toàn trên CPU với quy trình kiểm toán bằng chứng rõ ràng.',
        ],
        en: [
          'Specialized investigator agents coordinated via Model Context Protocol (MCP) and AI Gateway.',
          'Interactive agentic frontend powered by MCP Apps and AG-UI event streams.',
          'CPU-friendly deterministic execution with strict evidence audit trails.',
        ],
      },
      tech: ['Python', 'MCP', 'A2A', 'AI Gateway', 'MCP Apps', 'AG-UI'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day24-DoHoangPhuc-2A202603652-MCP-A2A-AI-Gateway',
    },
    {
      id: 'post-training-rl',
      flagship: true,
      category: 'llm',
      date: '2026.12',
      domain: { vi: 'RLVR · GRPO & DAPO', en: 'RLVR · GRPO & DAPO' },
      title: {
        vi: 'Post-Training RLVR (Qwen3.5-2B)',
        en: 'RLVR Post-Training (Qwen3.5-2B)',
      },
      summary: {
        vi: 'Huấn luyện hậu kỳ Qwen3.5-2B bằng Reinforcement Learning with Verifiable Rewards (GRPO & DAPO) cho bài toán suy luận tồn kho tiếng Việt, đối chiếu định lượng với base model.',
        en: 'Post-training Qwen3.5-2B using Reinforcement Learning with Verifiable Rewards (GRPO & DAPO) on Vietnamese inventory reasoning, benchmarked directly against the untuned base model.',
      },
      highlights: {
        vi: [
          'Hàm thưởng kiểm chứng tự động (Verifiable Rewards) chấm chính xác suy luận định lượng tiếng Việt.',
          'So sánh thực nghiệm trực tiếp GRPO vs DAPO để trả lời bài toán thực tế: có đáng thay base model không.',
          'Pipeline tái lập đầy đủ bằng Python, Notebook và Makefile.',
        ],
        en: [
          'Automated verifiable reward functions scoring exact Vietnamese quantitative calculations.',
          'Head-to-head comparison of GRPO vs. DAPO evaluating real-world base model replacement ROI.',
          'Reproducible Python, Notebook, and Makefile experiment suite.',
        ],
      },
      tech: ['Python', 'RLVR', 'GRPO', 'DAPO', 'Qwen3.5-2B'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day22-DoHoangPhuc-2A202603652-PostTrainingRL',
    },
    {
      id: 'self-improving-agents',
      flagship: false,
      category: 'agents',
      date: '2026.12',
      domain: { vi: 'Self-Improving Loop', en: 'Self-Improving Loop' },
      title: {
        vi: 'Safe Self-Improving Bugfix Agent',
        en: 'Safe Self-Improving Bugfix Agent',
      },
      summary: {
        vi: 'Vòng lặp tự cải tiến an toàn: agent học từ lỗi biên lặp lại trên tập dev, đề xuất chỉnh chỉ dẫn (v0 → v1) và chỉ phát hành khi vượt qua validation gate khóa ngưỡng trước.',
        en: 'Safe self-improvement harness where a coding agent mines recurring dev failures, proposes instruction updates (v0 → v1), and promotes changes only after beating locked validation gates.',
      },
      highlights: {
        vi: [
          'Cải tiến chất lượng agent ở tầng chỉ dẫn mà không cần re-train trọng số model.',
          'Tách biệt tập dev/val và khóa ngưỡng promotion trước để tránh nới lỏng tiêu chuẩn.',
          'Tự động giữ bản ACTIVE nếu phiên bản mới gây thoái lui.',
        ],
        en: [
          'Weight-free self-improvement operating on versioned agent instructions.',
          'Independent dev/val split with pre-committed promotion gates preventing overfitting.',
          'Automatic hold/rollback preserving the active production agent.',
        ],
      },
      tech: ['Python', 'Self-Improvement', 'Eval Gates', 'Bugfix Agent'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day23-DoHoangPhuc-2A202603652-Self-Improving-Agents',
    },
    {
      id: 'lora-sft-qwen3',
      flagship: false,
      category: 'llm',
      date: '2026.12',
      domain: { vi: 'LoRA Fine-Tuning', en: 'LoRA Fine-Tuning' },
      title: {
        vi: 'LoRA SFT trên Qwen3-0.6B',
        en: 'LoRA SFT on Qwen3-0.6B',
      },
      summary: {
        vi: 'Tinh chỉnh LoRA SFT mô hình nhỏ Qwen3-0.6B trên trajectory tổng hợp LogiX-VN qua 4 bước: mask audit, huấn luyện, so sánh công bằng với prompted base và export.',
        en: '4-stage LoRA supervised fine-tuning of Qwen3-0.6B on synthetic LogiX-VN trajectories: loss-mask auditing, training, apples-to-apples prompted-base benchmark, and export.',
      },
      highlights: {
        vi: [
          'Audit loss mask kỹ trước khi train để đảm bảo gradient chỉ học trên token phản hồi.',
          'Đo trực diện xem model 0.6B sau fine-tune có thắng được prompt tốt nhất trên cùng tập task không.',
          'Xuất báo cáo HTML trực quan hóa kết quả và adapter hoàn chỉnh.',
        ],
        en: [
          'Strict loss-mask auditing verifying clean gradient flow across assistant turns.',
          'Controlled head-to-head benchmark against prompt-engineered base Qwen3-0.6B.',
          'Interactive HTML evaluation artifacts and clean adapter export.',
        ],
      },
      tech: ['Python', 'LoRA SFT', 'Qwen3-0.6B', 'TRL / Unsloth'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day21-DoHoangPhuc-2A202603652-LoRASFT',
    },
    {
      id: 'graphrag-kg',
      flagship: false,
      category: 'llm',
      date: '2026.12',
      domain: { vi: 'GraphRAG Benchmark', en: 'GraphRAG Benchmark' },
      title: {
        vi: 'Agent Knowledge Base & GraphRAG',
        en: 'Agent Knowledge Base & GraphRAG',
      },
      summary: {
        vi: 'Benchmark 6 kiến trúc truy xuất (Flat RAG, Agentic Retrieval, Compiled Wiki, Knowledge Graph) trên cùng 1 LLM với corpus 110 trang SDK để đo ROI thực tế của việc đánh chỉ mục.',
        en: 'Benchmarking 6 retrieval architectures (Flat RAG, Agentic Retrieval, Compiled Wiki, Knowledge Graph) across a 110-page SDK corpus to measure true indexing ROI.',
      },
      highlights: {
        vi: [
          'Bộ chấm điểm 6 hệ thống × 25 câu hỏi đa bước trên tài liệu Graph Nexus (110 trang).',
          'Đo đồng thời độ chính xác, chi phí token và giá trị gia tăng của Knowledge Graph.',
          'Kiến trúc Python modular dễ áp dụng cho agent tra cứu tài liệu kỹ thuật.',
        ],
        en: [
          '6-system × 25-query multi-hop benchmark over a 110-page technical SDK corpus.',
          'Quantifies answer precision versus indexing/token overhead across flat, wiki, and graph setups.',
          'Modular Python retrieval architecture built for engineering documentation agents.',
        ],
      },
      tech: ['Python', 'GraphRAG', 'Knowledge Graph', 'Agentic Retrieval'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day17-DoHoangPhuc-2A202603652-GraphRagAndKnowledgeGraphs',
    },
    {
      id: 'tiki-rag',
      flagship: false,
      category: 'llm',
      date: '2026.02',
      domain: { vi: 'Vietnamese RAG', en: 'Vietnamese RAG' },
      title: {
        vi: 'Tiki E-commerce Hybrid RAG Chatbot',
        en: 'Tiki E-commerce Hybrid RAG Chatbot',
      },
      summary: {
        vi: 'Trợ lý mua sắm tiếng Việt cho Tiki kết hợp Hybrid Retrieval và Instruction-tuned LLM: tìm sản phẩm, lọc thông số, so sánh thương hiệu và tra cứu FAQ có dẫn chứng.',
        en: 'Vietnamese shopping assistant for Tiki pairing hybrid retrieval with instruction-tuned LLMs for product search, spec/price queries, brand comparison, and policy FAQs.',
      },
      highlights: {
        vi: [
          'Truy xuất lai (Hybrid Retrieval) xử lý đồng thời từ khóa mã sản phẩm và truy vấn ngữ nghĩa tiếng Việt.',
          'Hỗ trợ so sánh thông số kỹ thuật, giá bán và chính sách bán hàng có nguồn rõ ràng.',
          'Triển khai trọn bộ từ xử lý dữ liệu TMĐT đến pipeline RAG đánh giá phản hồi.',
        ],
        en: [
          'Hybrid retrieval balances exact product SKUs with semantic Vietnamese shopping queries.',
          'Grounded spec comparisons, pricing lookups, and policy Q&A.',
          'End-to-end Python & Jupyter pipeline from dataset curation to RAG evaluation.',
        ],
      },
      tech: ['Python', 'Hybrid RAG', 'LLM', 'Vietnamese NLP'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/E-commerce-for-Tiki-with-RAG',
    },
    {
      id: 'memory-systems',
      flagship: false,
      category: 'agents',
      date: '2026.12',
      domain: { vi: 'Agent Memory', en: 'Agent Memory' },
      title: {
        vi: 'Memory Systems for Long-Horizon Agents',
        en: 'Memory Systems for Long-Horizon Agents',
      },
      summary: {
        vi: 'Bộ nhớ AI Agent chạy hoàn toàn offline: kết hợp hồ sơ bền vững User.md và nén ngữ cảnh (compact memory) giúp ghi nhớ xuyên phiên mà không phình context window.',
        en: 'Offline-first agent memory combining persistent User.md profiles with context compaction to maintain cross-session recall while bounding long-conversation context size.',
      },
      highlights: {
        vi: [
          'So sánh Baseline Thread Memory vs. Advanced Persistent & Compact Memory.',
          'Chứng minh khả năng nhớ đúng xuyên phiên và đo mức tiết kiệm token ở hội thoại dài.',
          'Thuần Python 3.11 + pytest không phụ thuộc Redis hay vector DB bên ngoài.',
        ],
        en: [
          'Benchmarks Baseline single-thread recall against persistent User.md + compact memory.',
          'Measures cross-session fidelity alongside context compression on long transcripts.',
          'Zero-external-dependency Python 3.11 implementation verified via pytest.',
        ],
      },
      tech: ['Python', 'Agent Memory', 'Context Compaction', 'pytest'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day18-DoHoangPhuc-2A202603652-MemorySystems4Agent',
    },
    {
      id: 'dao-den-long',
      flagship: false,
      category: 'product',
      date: '2026.11',
      domain: { vi: '3D WebGL · AI SDLC', en: '3D WebGL · AI SDLC' },
      title: {
        vi: 'Đảo Đèn Lồng (Lantern Island 3D)',
        en: 'Lantern Island 3D (AI SDLC)',
      },
      summary: {
        vi: 'Game phiêu lưu 3D góc nhìn thứ ba qua 3 Đêm xây dựng trọn vẹn theo quy trình AI SDLC 4 pha với đầy đủ ADR, Puppeteer benchmark và đóng gói Docker.',
        en: 'Third-person 3D WebGL adventure game spanning 3 nights, engineered through a disciplined 4-phase AI SDLC with ADRs, Puppeteer benchmarks, and Docker packaging.',
      },
      highlights: {
        vi: [
          '220KB+ JavaScript 3D WebGL với hệ thống ánh sáng đèn lồng, đom đóm và 3 màn chơi hoàn chỉnh.',
          'Tài liệu kỹ thuật chuẩn mực: Phase notes, Architecture Decision Records (ADR), Changelog & Retro.',
          'Benchmark tự động bằng Puppeteer và chạy ngay từ clone sạch chỉ với 2 lệnh.',
        ],
        en: [
          '220KB+ JavaScript 3D WebGL world with dynamic lighting and 3-night progression.',
          'Complete AI SDLC artifacts including phase specs, ADRs, release notes, and retrospectives.',
          'Automated Puppeteer benchmarking and clean Dockerized startup.',
        ],
      },
      tech: ['JavaScript', 'WebGL 3D', 'Node.js', 'Puppeteer', 'Docker'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-DAY12-DoHoangPhuc-2A202603652-AI-SDLC-Dao-Den-Long',
    },
    {
      id: 'guardrails-security',
      flagship: false,
      category: 'agents',
      date: '2026.11',
      domain: { vi: 'AI Security · Red/Blue', en: 'AI Security · Red/Blue' },
      title: {
        vi: 'Controlled Agent Security & Red Teaming',
        en: 'Controlled Agent Security & Red Teaming',
      },
      summary: {
        vi: 'Thiết kế phòng thủ Blue Team (Guardrails, HITL, Audit Log) kết hợp tấn công đối kháng Red Team nhằm kiểm định sức chống chịu của AI Agent.',
        en: 'Blue-Team defensive architecture (guardrails, HITL, audit logs) paired with automated Red-Team adversarial attacks evaluating agent resilience.',
      },
      highlights: {
        vi: [
          'Xây lớp guardrail kiểm soát đầu vào/ra, phân quyền gọi tool và lưu audit log đầy đủ.',
          'Chạy mô phỏng Red Team đối chiếu kết quả giữa unsafe agent và guarded agent.',
          'Kiểm thử tự động với pytest và sinh báo cáo chấm điểm an toàn định lượng.',
        ],
        en: [
          'Defensive guardrails enforcing policy checks, HITL approvals, and structured audit logs.',
          'Automated Red-Team attack harness comparing unguarded vs. guarded agent behavior.',
          'Quantitative security grading reports backed by pytest smoke & public suites.',
        ],
      },
      tech: ['Python', 'Guardrails', 'Red Teaming', 'HITL', 'Audit Logs'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-DAY11-DoHoangPhuc-2A202603652-Guardrails-HITL-Responsible-AI',
    },
    {
      id: 'eval-failure-analysis',
      flagship: false,
      category: 'agents',
      date: '2026.11',
      domain: { vi: 'Evals & CI Gates', en: 'Evals & CI Gates' },
      title: {
        vi: 'Agent Evaluation & Failure Analysis',
        en: 'Agent Evaluation & Failure Analysis',
      },
      summary: {
        vi: 'Đánh giá hệ thống AI Agent và phân tích lỗi bằng pydantic-evals, hiệu chuẩn LLM-as-a-Judge và tích hợp CI gate chặn thoái lui chất lượng.',
        en: 'Systematic agent evaluation and failure analysis using pydantic-evals, LLM-as-a-Judge calibration, and automated CI quality gates.',
      },
      highlights: {
        vi: [
          'Hiệu chuẩn độ tương đồng giữa LLM-as-a-Judge và nhãn chuẩn, phân loại rõ các failure mode.',
          'Tích hợp cổng CI evaluation gate ngăn thay đổi làm giảm chất lượng lên production.',
          'Song hành cùng Day 20 Advanced Agent Benchmarking tạo quy trình đánh giá khép kín.',
        ],
        en: [
          'Calibrated LLM-as-a-Judge alignment against ground-truth labels and error taxonomies.',
          'CI evaluation gates blocking prompt or code regressions automatically.',
          'Complements Day 20 Advanced Agent Benchmarking for full eval coverage.',
        ],
      },
      tech: ['Python', 'pydantic-evals', 'Judge Calibration', 'CI Gate'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-DAY09-DoHoangPhuc-2A202603652-EvaluationandFailureAnalysis',
    },
    {
      id: 'deployment-observability',
      flagship: false,
      category: 'mlops',
      date: '2026.11',
      domain: { vi: 'Cloud & Observability', en: 'Cloud & Observability' },
      title: {
        vi: 'Agent Deployment & Observability',
        en: 'Agent Deployment & Observability',
      },
      summary: {
        vi: 'Đóng gói AI Agent chuẩn production trong Docker: đo độ trễ & độ chính xác dưới tải thực, xử lý graceful shutdown (SIGTERM) và giám sát telemetry.',
        en: 'Containerized agent productionization covering latency/accuracy load benchmarking, POSIX SIGTERM graceful shutdown readiness, and runtime observability.',
      },
      highlights: {
        vi: [
          'Đạt 12/12 tiêu chí production-readiness bao gồm health checks và POSIX SIGTERM graceful shutdown.',
          'Benchmark độ trễ và độ chính xác đồng thời trong môi trường container hóa.',
          'Kết hợp Python, Docker và Go tooling cho kiểm thử vận hành thực tế.',
        ],
        en: [
          'Passes a 12-point production-readiness checklist including POSIX SIGTERM graceful shutdown.',
          'Benchmarks throughput latency and answer accuracy inside Dockerized workloads.',
          'Combines Python services, Docker builds, and Go verification tooling.',
        ],
      },
      tech: ['Python', 'Docker', 'FastAPI', 'Observability', 'Benchmarking'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/K5-L3A-DAY14-DoHoangPhuc-2A202603652-Deployment-Benchmark-Observability',
    },
    {
      id: 'triton-onnx',
      flagship: false,
      category: 'mlops',
      date: '2025.02',
      domain: { vi: 'Inference Serving', en: 'Inference Serving' },
      title: {
        vi: 'PyTorch → ONNX → NVIDIA Triton',
        en: 'PyTorch → ONNX → NVIDIA Triton',
      },
      summary: {
        vi: 'Chuỗi tối ưu và phục vụ mô hình độ trễ thấp: chuyển đổi PyTorch sang ONNX, tối ưu bằng ONNXRuntime/TensorRT và triển khai qua NVIDIA Triton Inference Server.',
        en: 'Low-latency inference pipeline converting PyTorch models to ONNX and serving lean NVIDIA Triton Inference Server containers (ONNXRuntime, TensorRT-LLM, vLLM).',
      },
      highlights: {
        vi: [
          'Tối ưu image Triton loại bỏ backend thừa, hỗ trợ ONNXRuntime, TensorRT-LLM và vLLM.',
          'Tự động tải model từ Hugging Face trước khi khởi chạy Triton bằng Docker Compose.',
          'Chuỗi 3 repo liền mạch: Pytorch_to_ONNX → Deploy-ONNX-model → Triton-Inference-Server-Images.',
        ],
        en: [
          'Lean Triton server images supporting ONNXRuntime, TensorRT-LLM, and vLLM backends.',
          'Automated Hugging Face model pre-loading orchestrated with Docker Compose.',
          '3-repository serving track covering conversion, ONNX runtime, and Triton deployment.',
        ],
      },
      tech: ['NVIDIA Triton', 'ONNX Runtime', 'TensorRT', 'PyTorch', 'Docker'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/Triton-Inference-Server-Images',
    },
    {
      id: 'catvton-deploy',
      flagship: false,
      category: 'mlops',
      date: '2025.03',
      domain: { vi: 'Generative Diffusion', en: 'Generative Diffusion' },
      title: {
        vi: 'CatVTON Virtual Try-On Deployment',
        en: 'CatVTON Virtual Try-On Deployment',
      },
      summary: {
        vi: 'Triển khai pipeline suy luận thử đồ ảo độ phân giải cao (Virtual Try-On) dựa trên mô hình Diffusion CatVTON và bộ dữ liệu VITON-HD.',
        en: 'High-resolution Virtual Try-On inference deployment built around the CatVTON diffusion architecture and VITON-HD garment dataset.',
      },
      highlights: {
        vi: [
          'Đóng gói môi trường Conda và quy trình suy luận CatVTON ổn định, dễ tái lập.',
          'Chuẩn hóa tiền xử lý ảnh người & trang phục theo đặc tả VITON-HD.',
          'Kinh nghiệm thực chiến triển khai mô hình Generative Vision ngoài bài toán text.',
        ],
        en: [
          'Reproducible Conda environment and inference pipeline for CatVTON try-on.',
          'Structured preprocessing pipeline for high-resolution VITON-HD inputs.',
          'Hands-on generative vision deployment complementing LLM engineering.',
        ],
      },
      tech: ['Python', 'Diffusion', 'CatVTON', 'PyTorch', 'VITON-HD'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/CatVTON-deploy',
    },
    {
      id: 'cv-nlp-suite',
      flagship: false,
      category: 'mlops',
      date: '2025.07',
      domain: { vi: 'Vision & NLP', en: 'Vision & NLP' },
      title: {
        vi: 'YOLOv8, Face Tracking & DeBERTa NLP',
        en: 'YOLOv8, Face Tracking & DeBERTa NLP',
      },
      summary: {
        vi: 'Bộ 3 dự án nền tảng: phát hiện 20 lớp với YOLOv8, nhận diện & bám vết khuôn mặt thời gian thực (Haar + LBPH + KCF) và phân loại cảm xúc GoEmotions (BERT/RoBERTa/DeBERTa).',
        en: 'Foundational CV & NLP trio: 20-class YOLOv8 detection, real-time face recognition & KCF tracking, and GoEmotions classification across BERT, RoBERTa, and DeBERTa.',
      },
      highlights: {
        vi: [
          'YOLOv8 phát hiện 20 lớp thuộc 4 nhóm (Person, Animal, Vehicle, Indoor).',
          'Nhận diện và tracking khuôn mặt thời gian thực qua webcam kèm báo cáo kỹ thuật PDF.',
          'So sánh toàn diện từ LR/SVM đến BERT-base, RoBERTa và DeBERTa trên GoEmotions.',
        ],
        en: [
          '20-class YOLOv8 object detector spanning Person, Animal, Vehicle, and Indoor groups.',
          'Real-time webcam face recognition and KCF tracking with full technical report.',
          'GoEmotions benchmark spanning classical ML (LR, SVM) to BERT, RoBERTa, and DeBERTa.',
        ],
      },
      tech: ['YOLOv8', 'OpenCV', 'DeBERTa', 'RoBERTa', 'BERT', 'Python'],
      repoUrl: 'https://github.com/Codeforlife-MagicWed/multiple_class_detection',
    },
  ],

  capabilities: [
    {
      num: '01',
      title: { vi: 'Agentic AI & Hệ thống Đa tác tử', en: 'Agentic AI & Multi-Agent Systems' },
      desc: {
        vi: 'Xây vòng lặp suy luận ReAct từ đầu, kết nối công cụ chuẩn MCP / A2A / AI Gateway, Voice AI thời gian thực và bộ nhớ xuyên phiên.',
        en: 'Building ReAct loops from scratch, standardized MCP / A2A / AI Gateway orchestration, real-time Voice AI, and cross-session memory.',
      },
      inline: 'MCP · A2A · AI Gateway · AG-UI · Pipecat Voice AI · ReAct Loop · Persistent Memory · Self-Improving Agents',
    },
    {
      num: '02',
      title: { vi: 'Post-Training LLM & Kiến trúc RAG', en: 'LLM Post-Training & Retrieval' },
      desc: {
        vi: 'Tinh chỉnh mô hình mở (Qwen3) với LoRA SFT và RLVR (GRPO, DAPO), xây verifier sinh dữ liệu tổng hợp và benchmark Hybrid RAG đến GraphRAG.',
        en: 'Fine-tuning open-weight models (Qwen3) with LoRA SFT & RLVR (GRPO, DAPO), verifier-backed synthetic data, and Hybrid RAG / GraphRAG.',
      },
      inline: 'LoRA SFT · RLVR (GRPO / DAPO) · Qwen3 · Synthetic Data Verifiers · GraphRAG · Knowledge Graphs · Hybrid Retrieval',
    },
    {
      num: '03',
      title: { vi: 'Đánh giá, Bảo mật & MLOps Serving', en: 'Evaluation, Security & MLOps Serving' },
      desc: {
        vi: 'Đo lường định lượng bằng pydantic-evals, hiệu chuẩn LLM Judge, Guardrails Blue/Red Team và phục vụ suy luận tốc độ cao qua ONNX & NVIDIA Triton.',
        en: 'Quantitative evals, judge calibration, Blue/Red-Team guardrails, observability, and low-latency ONNX / NVIDIA Triton inference serving.',
      },
      inline: 'pydantic-evals · CI Gates · Blue/Red Guardrails · HITL · NVIDIA Triton · PyTorch → ONNX · TensorRT · Docker · FastAPI',
    },
    {
      num: '04',
      title: { vi: 'Sản phẩm Full-Stack & Vision / NLP', en: 'Full-Stack AI & Vision / NLP' },
      desc: {
        vi: 'Biến năng lực AI thành sản phẩm web tương tác hoàn chỉnh với TypeScript/React, AI SDLC và các mô hình Diffusion / Computer Vision.',
        en: 'Turning AI systems into polished interactive web applications with TypeScript/React, disciplined AI SDLC, and Diffusion / Vision pipelines.',
      },
      inline: 'TypeScript · React 19 · Vite · TailwindCSS · Express · Gemini API · WebGL 3D · CatVTON · YOLOv8 · DeBERTa',
    },
  ],

  timeline: [
    {
      period: { vi: '11 — 12/2026', en: 'Nov — Dec 2026' },
      title: {
        vi: 'AI20K Track 3 Intensive · VinUniversity (AICB-P1)',
        en: 'AI20K Track 3 Intensive · VinUniversity (AICB-P1)',
      },
      desc: {
        vi: 'Hoàn thành 19+ hệ thống AI thực chiến: ReAct Agent, GraphRAG, Guardrails Blue/Red Team, AI SDLC 3D Game, Observability, LoRA SFT (Qwen3-0.6B), RLVR (GRPO/DAPO), Self-Improving Agents, Multi-Agent MCP + AI Gateway và Vietnamese Voice Agent.',
        en: 'Built 19+ hands-on systems: ReAct loops, GraphRAG, Blue/Red-Team guardrails, 4-phase AI SDLC 3D game, containerized observability, LoRA SFT, RLVR (GRPO/DAPO), self-improving agents, Multi-Agent MCP + AI Gateway, and Pipecat Voice AI.',
      },
    },
    {
      period: { vi: '08 — 09/2026', en: 'Aug — Sep 2026' },
      title: {
        vi: 'Phát hành EnergySync — Full-Stack AI Productivity Engine',
        en: 'Shipped EnergySync — Full-Stack AI Productivity Engine',
      },
      desc: {
        vi: 'Thiết kế và triển khai live ứng dụng điều phối công việc theo năng lượng sinh học với React 19, TypeScript, Express và Google Gemini 2.5 Flash.',
        en: 'Architected and deployed an energy-aware cognitive productivity app using React 19, TypeScript, Express, and Google Gemini 2.5 Flash.',
      },
    },
    {
      period: { vi: '02/2026', en: 'Feb 2026' },
      title: {
        vi: 'Tiki E-commerce Vietnamese Hybrid RAG Chatbot',
        en: 'Tiki E-commerce Vietnamese Hybrid RAG Chatbot',
      },
      desc: {
        vi: 'Xây dựng trợ lý mua sắm tiếng Việt kết hợp truy xuất lai và LLM để tìm kiếm, so sánh sản phẩm và trả lời chính sách có dẫn chứng.',
        en: 'Engineered a Vietnamese e-commerce RAG assistant combining hybrid retrieval and instruction-tuned LLMs for grounded product search and comparisons.',
      },
    },
    {
      period: { vi: '02 — 07/2025', en: 'Feb — Jul 2025' },
      title: {
        vi: 'MLOps Serving, Generative Diffusion & Computer Vision',
        en: 'MLOps Serving, Generative Diffusion & Computer Vision',
      },
      desc: {
        vi: 'Triển khai chuỗi PyTorch → ONNX → NVIDIA Triton Inference Server, CatVTON Virtual Try-On, YOLOv8 20-class detection, Face Tracking và DeBERTa Emotion NLP.',
        en: 'Built PyTorch → ONNX → NVIDIA Triton serving pipelines, CatVTON Diffusion try-on, 20-class YOLOv8 detection, face tracking, and DeBERTa NLP.',
      },
    },
  ],

  fallbackLiveRepos: [
    { name: 'Day26-VoiceAgent', html_url: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day26-DoHoangPhuc-2A202603652-VoiceAgent' },
    { name: 'Day24-MCP-A2A-AI-Gateway', html_url: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day24-DoHoangPhuc-2A202603652-MCP-A2A-AI-Gateway' },
    { name: 'Day23-Self-Improving-Agents', html_url: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day23-DoHoangPhuc-2A202603652-Self-Improving-Agents' },
    { name: 'Day22-PostTrainingRL', html_url: 'https://github.com/Codeforlife-MagicWed/K5-L3A-Track3-Day22-DoHoangPhuc-2A202603652-PostTrainingRL' },
    { name: 'EnergySync', html_url: 'https://github.com/Codeforlife-MagicWed/EnergySync' },
  ],
};
