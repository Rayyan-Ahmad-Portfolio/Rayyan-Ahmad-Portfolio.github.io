// All site copy and data lives here. Edit this file to update the page.

export const site = {
  name: "Rayyan Ahmad",
  role: "AI & Full-Stack Software Engineer",
  location: "Pakistan",
  // TODO: replace with your real contact details before publishing.
  email: "rayyanworkmail@gmail.com",
  github: "https://github.com/Rayyan-Ahmad-Portfolio",
  linkedin: "https://www.linkedin.com/in/your-handle",
  status: "Available for software & AI engineering roles",
};

export type Domain = "ai" | "backend" | "vision" | "automation";

export const domains: { id: Domain | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & LLMs" },
  { id: "backend", label: "Backend & APIs" },
  { id: "vision", label: "Computer vision" },
  { id: "automation", label: "Automation" },
];

export const stack: {
  id: Domain;
  title: string;
  summary: string;
  tools: string[];
}[] = [
  {
    id: "ai",
    title: "AI, LLMs & structured extraction",
    summary:
      "Turning messy documents and conversations into typed, validated data a system can trust.",
    tools: ["Google Gemini API", "LangChain", "Docling", "Pydantic", "Retell AI"],
  },
  {
    id: "backend",
    title: "Backend & cloud",
    summary: "Services that receive, validate and route data reliably.",
    tools: ["Python", "FastAPI", "Node.js", "PostgreSQL", "GCP", "ngrok"],
  },
  {
    id: "vision",
    title: "Computer vision & deep learning",
    summary: "Training and fine-tuning models on large medical imaging sets.",
    tools: [
      "PyTorch",
      "timm · Swin V2",
      "OpenCV",
      "Albumentations",
      "pydicom",
      "scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "automation",
    title: "RPA & workflow automation",
    summary: "Bots that do the repetitive clicking inside systems with no API.",
    tools: ["Robocorp", "Selenium", "Google Cloud Storage"],
  },
];

// How the tools connect in one production path (shown in the AI tile).
export const pipeline = [
  { tool: "Docling", does: "parses the PDF" },
  { tool: "Gemini Flash", does: "classifies & reads it" },
  { tool: "Pydantic", does: "validates the fields" },
  { tool: "FastAPI", does: "serves the result" },
  { tool: "PostgreSQL", does: "stores the record" },
];

export type Project = {
  slug: string;
  title: string;
  short: string;
  domains: Domain[];
  tags: string[];
  highlight: { value: string; label: string };
  problem: string;
  approach: string[];
  outcome: string;
  flow: string[];
};

export const projects: Project[] = [
  {
    slug: "medical-extraction",
    title: "HIPAA-aware medical document & demographic extraction engine",
    short:
      "Classifies clinical documents and pulls patient demographics into validated, structured records.",
    domains: ["ai", "backend"],
    tags: ["Gemini Flash", "Docling", "Pydantic", "Python"],
    highlight: { value: "Schema-validated", label: "every extracted field" },
    problem:
      "Clinical teams receive referrals, lab reports and intake forms as unstructured PDFs and scans. Typing patient details into systems by hand is slow, and mistakes follow the patient.",
    approach: [
      "Docling converts each document into clean, layout-aware text before any model sees it.",
      "Gemini Flash classifies the document type, then extracts demographics against a strict Pydantic schema.",
      "Anything that fails validation is flagged instead of silently stored, and the pipeline is built around handling protected health information carefully.",
    ],
    outcome:
      "Documents arrive as files and leave as typed patient records that downstream systems can use directly.",
    flow: ["PDF / scan", "Docling", "Gemini Flash", "Pydantic schema", "Structured record"],
  },
  {
    slug: "emr-referral-bot",
    title: "Automated EMR referral & file orchestration bot",
    short:
      "A Robocorp bot that pulls referral files from cloud storage and attaches them to the right patient in an EMR.",
    domains: ["automation", "backend"],
    tags: ["Robocorp", "Selenium", "Google Cloud Storage"],
    highlight: { value: "End to end", label: "from bucket to patient chart" },
    problem:
      "The EMR has no API for attaching documents, so staff were downloading referral files and uploading them to each patient record one by one.",
    approach: [
      "The bot reads new referral files from a Google Cloud Storage bucket.",
      "Selenium drives the EMR web interface: it finds the patient, opens the record and attaches the file.",
      "Each run logs what was attached and where, so failures can be retried without duplicating uploads.",
    ],
    outcome:
      "Referral filing runs without anyone clicking through the EMR, and every attachment is traceable.",
    flow: ["GCS bucket", "Robocorp task", "Selenium", "EMR patient record"],
  },
  {
    slug: "voice-webhook",
    title: "Real-time voice AI webhook & payload pipeline",
    short:
      "A FastAPI service that captures, parses and routes post-call payloads from Retell AI voice agents.",
    domains: ["ai", "backend"],
    tags: ["FastAPI", "Retell AI", "Pydantic", "ngrok"],
    highlight: { value: "Live", label: "post-call payload routing" },
    problem:
      "After every call, the voice agent sends a large payload with the transcript and call data. Without a reliable receiver, that information never reaches the systems that need it.",
    approach: [
      "A FastAPI webhook endpoint receives Retell AI post-call events.",
      "Pydantic models parse and validate each payload, so malformed events are caught at the edge.",
      "Parsed results are routed to the right downstream handler; ngrok exposed the service for live testing during development.",
    ],
    outcome:
      "Every completed call produces clean, structured data that is ready for follow-up actions.",
    flow: ["Retell AI call", "Webhook", "FastAPI", "Pydantic parse", "Downstream routing"],
  },
  {
    slug: "medical-imaging",
    title: "High-scale computer vision & medical imaging models",
    short:
      "Fine-tuned a Swin Transformer V2 on 127,000+ images and built an intracranial hemorrhage detection pipeline.",
    domains: ["vision"],
    tags: ["PyTorch", "timm · Swin V2", "pydicom", "Albumentations"],
    highlight: { value: "127,000+", label: "training images" },
    problem:
      "Medical images come as DICOM files with scanner-specific metadata and intensity ranges, and models need large, consistent datasets to generalise.",
    approach: [
      "pydicom reads the scans and applies intensity windowing so the model sees the relevant tissue range.",
      "Albumentations adds augmentation to make training robust to real-world variation.",
      "A Swin Transformer V2 from timm is fine-tuned in PyTorch on the 127,000+ image dataset.",
    ],
    outcome:
      "A complete path from raw DICOM files to a trained hemorrhage detection model.",
    flow: ["DICOM", "pydicom windowing", "Albumentations", "Swin V2 (PyTorch)", "Prediction"],
  },
];

export const workflow = [
  {
    title: "Understand the data",
    body: "Read the real documents, payloads or scans first. Find the edge cases before writing a model call.",
  },
  {
    title: "Prove it with a narrow prototype",
    body: "One document type, one endpoint, one model. Measure where it breaks before widening scope.",
  },
  {
    title: "Harden it into a service",
    body: "Typed schemas, validation at the boundary, retries and logs. The model is one step in a pipeline, not the pipeline.",
  },
  {
    title: "Ship it and watch it",
    body: "Deploy on GCP, monitor failures and feed what breaks back into the next iteration.",
  },
];
