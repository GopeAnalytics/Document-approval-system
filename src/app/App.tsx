import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Upload,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  PenLine,
  MessageSquare,
  LogOut,
  Bell,
  Search,
  Filter,
  Download,
  Eye,
  Send,
  Paperclip,
  Shield,
  Building2,
  Users,
  Microscope,
  Truck,
  Lock,
  FlaskConical,
  X,
  ChevronLeft,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────

type Role = "employee" | "dept_director" | "managing_director";

type Department =
  | "seed"
  | "finance"
  | "hr"
  | "laboratory"
  | "security"
  | "transport";

type DocStatus = "pending" | "signed" | "rejected" | "awaiting_mgmt";

interface DocRecord {
  id: string;
  title: string;
  department: Department;
  subUnit?: string;
  uploadedBy: string;
  uploadedAt: string;
  status: DocStatus;
  pages: number;
  size: string;
  rejectionReason?: string;
  deptDirectorSigned?: boolean;
  mdSigned?: boolean;
}

interface Message {
  id: string;
  from: string;
  department: string;
  subject: string;
  body: string;
  timestamp: string;
  isManagement: boolean;
  replies: { from: string; body: string; timestamp: string }[];
}

// ── Mock Data ──────────────────────────────────────────────────────────────

const MOCK_DOCS: DocRecord[] = [
  {
    id: "DOC-2024-0041",
    title: "Seed Registration Application — Maize Hybrid MH-7",
    department: "seed",
    subUnit: "Registration",
    uploadedBy: "A. Mwangi",
    uploadedAt: "2024-06-14",
    status: "awaiting_mgmt",
    pages: 12,
    size: "2.4 MB",
    deptDirectorSigned: true,
    mdSigned: false,
  },
  {
    id: "DOC-2024-0040",
    title: "Plant Variety Protection Certificate Request — Sunflower SV-3",
    department: "seed",
    subUnit: "Plant Variety Protection",
    uploadedBy: "B. Odhiambo",
    uploadedAt: "2024-06-13",
    status: "signed",
    pages: 8,
    size: "1.8 MB",
    deptDirectorSigned: true,
    mdSigned: true,
  },
  {
    id: "DOC-2024-0039",
    title: "Phytosanitary Inspection Report — Batch #PH-2024-119",
    department: "seed",
    subUnit: "Phyto & Sanitary",
    uploadedBy: "C. Kamau",
    uploadedAt: "2024-06-12",
    status: "rejected",
    pages: 5,
    size: "890 KB",
    rejectionReason:
      "Incomplete field data in Section 3. Please resubmit with all mandatory fields populated.",
    deptDirectorSigned: false,
    mdSigned: false,
  },
  {
    id: "DOC-2024-0038",
    title: "Sampling Protocol Amendment — Q2 2024",
    department: "seed",
    subUnit: "Sampling",
    uploadedBy: "D. Njoroge",
    uploadedAt: "2024-06-11",
    status: "pending",
    pages: 3,
    size: "450 KB",
    deptDirectorSigned: false,
    mdSigned: false,
  },
  {
    id: "DOC-2024-0037",
    title: "Budget Variance Report — May 2024",
    department: "finance",
    uploadedBy: "E. Wanjiku",
    uploadedAt: "2024-06-10",
    status: "awaiting_mgmt",
    pages: 18,
    size: "3.1 MB",
    deptDirectorSigned: true,
    mdSigned: false,
  },
  {
    id: "DOC-2024-0036",
    title: "Staff Recruitment Approval — Lab Technician (3 Posts)",
    department: "hr",
    uploadedBy: "F. Otieno",
    uploadedAt: "2024-06-09",
    status: "signed",
    pages: 6,
    size: "1.1 MB",
    deptDirectorSigned: true,
    mdSigned: true,
  },
  {
    id: "DOC-2024-0035",
    title: "Laboratory Equipment Calibration Report — June 2024",
    department: "laboratory",
    uploadedBy: "G. Mutua",
    uploadedAt: "2024-06-08",
    status: "pending",
    pages: 22,
    size: "5.7 MB",
    deptDirectorSigned: false,
    mdSigned: false,
  },
  {
    id: "DOC-2024-0034",
    title: "Security Incident Report — Gate 2 CCTV Fault",
    department: "security",
    uploadedBy: "H. Kipchoge",
    uploadedAt: "2024-06-07",
    status: "signed",
    pages: 4,
    size: "780 KB",
    deptDirectorSigned: true,
    mdSigned: true,
  },
  {
    id: "DOC-2024-0033",
    title: "Fleet Maintenance Schedule — Q3 2024",
    department: "transport",
    uploadedBy: "I. Chebet",
    uploadedAt: "2024-06-06",
    status: "pending",
    pages: 9,
    size: "1.4 MB",
    deptDirectorSigned: false,
    mdSigned: false,
  },
];

const MOCK_MESSAGES: Message[] = [
  {
    id: "MSG-001",
    from: "A. Mwangi",
    department: "Seed — Registration",
    subject: "Query: Timeline for DOC-2024-0041 approval",
    body: "Good morning. I would like to inquire about the expected timeline for the approval of document DOC-2024-0041. The registration deadline for the maize hybrid is 30 June 2024 and we need the signed copy at least one week in advance.",
    timestamp: "2024-06-14 09:32",
    isManagement: false,
    replies: [
      {
        from: "Dept. Director — Seed",
        body: "Thank you for flagging this. I have forwarded the document to the MD's office. Please expect a turnaround of 3–5 working days.",
        timestamp: "2024-06-14 11:15",
      },
    ],
  },
  {
    id: "MSG-002",
    from: "E. Wanjiku",
    department: "Finance",
    subject: "Clarification required: Budget Variance Report format",
    body: "The budget variance report for May has been uploaded (DOC-2024-0037). However we are unsure whether management requires the supplementary cashflow annex. Please advise so we can include or exclude accordingly before final sign-off.",
    timestamp: "2024-06-10 14:05",
    isManagement: false,
    replies: [],
  },
  {
    id: "MSG-003",
    from: "Managing Director",
    department: "Management",
    subject: "Reminder: All Q2 documents due by 17 June 2024",
    body: "All departments are reminded that Q2 closing documents must be uploaded and routed through the approval workflow no later than COB Monday 17 June 2024. Documents received after this date will be processed in the Q3 cycle.",
    timestamp: "2024-06-13 08:00",
    isManagement: true,
    replies: [],
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────

const DEPT_META: Record<
  Department,
  { label: string; icon: React.ReactNode; subUnits?: string[] }
> = {
  seed: {
    label: "Seed Department",
    icon: <FlaskConical size={15} />,
    subUnits: ["Sampling", "Registration", "Plant Variety Protection", "Phyto & Sanitary"],
  },
  finance: { label: "Finance & Accounts", icon: <Building2 size={15} /> },
  hr: { label: "HR Department", icon: <Users size={15} /> },
  laboratory: { label: "Laboratory", icon: <Microscope size={15} /> },
  security: { label: "Security Dept.", icon: <Shield size={15} /> },
  transport: { label: "Transport Dept.", icon: <Truck size={15} /> },
};

const STATUS_CONFIG: Record<
  DocStatus,
  { label: string; color: string; icon: React.ReactNode }
> = {
  pending: {
    label: "Pending Review",
    color: "text-amber-600 bg-amber-50 border-amber-200",
    icon: <Clock size={11} />,
  },
  awaiting_mgmt: {
    label: "Awaiting MD Sign-off",
    color: "text-blue-700 bg-blue-50 border-blue-200",
    icon: <AlertCircle size={11} />,
  },
  signed: {
    label: "Fully Signed",
    color: "text-emerald-700 bg-emerald-50 border-emerald-200",
    icon: <CheckCircle size={11} />,
  },
  rejected: {
    label: "Rejected",
    color: "text-red-700 bg-red-50 border-red-200",
    icon: <XCircle size={11} />,
  },
};

function StatusBadge({ status }: { status: DocStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium font-mono border rounded ${cfg.color}`}
    >
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

// ── Upload Modal ───────────────────────────────────────────────────────────

function UploadModal({
  onClose,
  department,
}: {
  onClose: () => void;
  department: Department;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [file, setFile] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [subUnit, setSubUnit] = useState("");
  const [canSign, setCanSign] = useState<"yes" | "no">("yes");
  const [reason, setReason] = useState("");
  const meta = DEPT_META[department];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded shadow-2xl border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-primary">
          <div>
            <p className="text-[11px] font-mono text-primary-foreground/60 uppercase tracking-widest">
              Upload Document
            </p>
            <h3 className="text-base font-semibold text-primary-foreground">
              {meta.label}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex border-b border-border">
          {["Document File", "Details & Submit"].map((s, i) => (
            <div
              key={s}
              className={`flex-1 px-6 py-3 text-xs font-mono font-medium border-b-2 transition-colors ${
                step === i + 1
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              {i + 1}. {s}
            </div>
          ))}
        </div>

        <div className="p-6 space-y-5">
          {step === 1 && (
            <>
              {/* Drop zone */}
              <div
                className={`border-2 border-dashed rounded flex flex-col items-center justify-center py-12 cursor-pointer transition-colors ${
                  file
                    ? "border-primary/40 bg-secondary"
                    : "border-border hover:border-primary/30 bg-muted"
                }`}
                onClick={() => setFile("Sample_Document.pdf")}
              >
                {file ? (
                  <>
                    <FileText size={32} className="text-primary mb-2" />
                    <p className="text-sm font-medium text-foreground">{file}</p>
                    <p className="text-xs text-muted-foreground mt-1 font-mono">
                      PDF • 2.4 MB • Scanned
                    </p>
                  </>
                ) : (
                  <>
                    <Upload size={28} className="text-muted-foreground mb-3" />
                    <p className="text-sm font-medium text-foreground">
                      Click to select or drag & drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, TIFF, JPEG — max 25 MB
                    </p>
                  </>
                )}
              </div>

              <button
                disabled={!file}
                onClick={() => setStep(2)}
                className="w-full py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded transition-opacity disabled:opacity-40 hover:opacity-90"
              >
                Continue →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label className="block text-xs font-mono text-muted-foreground mb-1 uppercase tracking-wider">
                  Document Title *
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Seed Registration Application — Maize Hybrid"
                  className="w-full px-3 py-2.5 bg-input-background border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>

              {meta.subUnits && (
                <div>
                  <label className="block text-xs font-mono text-muted-foreground mb-1 uppercase tracking-wider">
                    Sub-Unit
                  </label>
                  <select
                    value={subUnit}
                    onChange={(e) => setSubUnit(e.target.value)}
                    className="w-full px-3 py-2.5 bg-input-background border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                  >
                    <option value="">— Select sub-unit —</option>
                    {meta.subUnits.map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-mono text-muted-foreground mb-1 uppercase tracking-wider">
                  Can this document be signed?
                </label>
                <div className="flex gap-3">
                  {(["yes", "no"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setCanSign(v)}
                      className={`flex-1 py-2 text-sm font-medium border rounded transition-colors ${
                        canSign === v
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-white text-foreground border-border hover:border-primary/40"
                      }`}
                    >
                      {v === "yes" ? "Yes — proceed" : "No — explain below"}
                    </button>
                  ))}
                </div>
              </div>

              {canSign === "no" && (
                <div>
                  <label className="block text-xs font-mono text-muted-foreground mb-1 uppercase tracking-wider">
                    Reason it cannot be signed *
                  </label>
                  <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={4}
                    placeholder="Explain why this document cannot be signed at this time..."
                    className="w-full px-3 py-2.5 bg-input-background border border-border rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
              )}

              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 border border-border rounded text-sm text-foreground hover:bg-muted transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:opacity-90 transition-opacity"
                >
                  Submit Document
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Document Detail Modal ──────────────────────────────────────────────────

function DocDetailModal({
  doc,
  role,
  onClose,
}: {
  doc: DocRecord;
  role: Role;
  onClose: () => void;
}) {
  const [signed, setSigned] = useState(false);
  const [sigInput, setSigInput] = useState("");
  const [showSigField, setShowSigField] = useState(false);

  const canManagementSign =
    (role === "dept_director" || role === "managing_director") &&
    doc.status !== "rejected" &&
    doc.status !== "signed";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded shadow-2xl border border-border">
        {/* Header */}
        <div className="sticky top-0 bg-primary px-6 py-4 flex items-start justify-between">
          <div className="flex-1 pr-4">
            <p className="text-[10px] font-mono text-primary-foreground/50 uppercase tracking-widest mb-0.5">
              {doc.id}
            </p>
            <h3 className="text-sm font-semibold text-primary-foreground leading-snug">
              {doc.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-primary-foreground/60 hover:text-primary-foreground mt-0.5"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {[
              ["Department", DEPT_META[doc.department].label],
              ["Sub-Unit", doc.subUnit || "—"],
              ["Uploaded By", doc.uploadedBy],
              ["Upload Date", doc.uploadedAt],
              ["Pages", String(doc.pages)],
              ["File Size", doc.size],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                  {k}
                </p>
                <p className="text-sm text-foreground font-medium mt-0.5">{v}</p>
              </div>
            ))}
          </div>

          {/* Status */}
          <div className="flex items-center gap-3 p-3 bg-muted rounded border border-border">
            <StatusBadge status={doc.status} />
            <span className="text-xs text-muted-foreground font-mono">
              Current workflow status
            </span>
          </div>

          {/* Rejection reason */}
          {doc.status === "rejected" && doc.rejectionReason && (
            <div className="p-4 bg-red-50 border border-red-200 rounded">
              <p className="text-xs font-mono text-red-700 uppercase tracking-wider mb-1">
                Rejection Reason
              </p>
              <p className="text-sm text-red-800">{doc.rejectionReason}</p>
            </div>
          )}

          {/* Approval chain */}
          <div>
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
              Approval Chain
            </p>
            <div className="space-y-2">
              {[
                {
                  role: "Department Director",
                  signed: doc.deptDirectorSigned,
                  date: doc.deptDirectorSigned ? doc.uploadedAt : null,
                },
                {
                  role: "Managing Director",
                  signed: doc.mdSigned,
                  date: doc.mdSigned ? doc.uploadedAt : null,
                },
              ].map((step) => (
                <div
                  key={step.role}
                  className="flex items-center gap-3 p-3 border border-border rounded"
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      step.signed
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.signed ? (
                      <CheckCircle size={14} />
                    ) : (
                      <Clock size={14} />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-foreground">
                      {step.role}
                    </p>
                    <p className="text-[11px] font-mono text-muted-foreground">
                      {step.signed ? `Signed — ${step.date}` : "Awaiting signature"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Document preview placeholder */}
          <div className="border border-border rounded bg-muted h-40 flex flex-col items-center justify-center gap-2">
            <FileText size={28} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Document preview
            </p>
            <button className="flex items-center gap-1.5 text-xs font-mono text-primary underline underline-offset-2">
              <Download size={12} /> Download PDF
            </button>
          </div>

          {/* Management signing panel */}
          {canManagementSign && (
            <div className="border-2 border-accent rounded p-4 bg-amber-50/40">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">
                {role === "managing_director"
                  ? "Managing Director Sign-off"
                  : "Department Director Sign-off"}
              </p>

              {!showSigField ? (
                <button
                  onClick={() => setShowSigField(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:opacity-90 transition-opacity"
                >
                  <PenLine size={14} />
                  Input Digital Signature
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                        Full Name
                      </label>
                      <input
                        className="w-full px-3 py-2 bg-white border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                        placeholder="Official name"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                        Signature Date
                      </label>
                      <input
                        type="date"
                        defaultValue="2024-06-14"
                        className="w-full px-3 py-2 bg-white border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                      Signature Validity
                    </label>
                    <select className="w-full px-3 py-2 bg-white border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30">
                      <option>1 year</option>
                      <option>2 years</option>
                      <option>3 years</option>
                      <option>4 years</option>
                      <option>5 years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                      Digital Signature (draw or paste token)
                    </label>
                    <div className="h-20 bg-white border-2 border-dashed border-border rounded flex items-center justify-center cursor-text">
                      <input
                        value={sigInput}
                        onChange={(e) => setSigInput(e.target.value)}
                        placeholder="Paste signature token or type initials..."
                        className="w-full h-full px-4 bg-transparent text-center font-mono text-lg focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => setShowSigField(false)}
                      className="px-4 py-2 border border-border rounded text-sm text-foreground hover:bg-muted"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        setSigned(true);
                        setShowSigField(false);
                      }}
                      className="flex items-center gap-2 flex-1 justify-center py-2 bg-emerald-700 text-white text-sm font-medium rounded hover:bg-emerald-800 transition-colors"
                    >
                      <CheckCircle size={14} />
                      Sign Document
                    </button>
                  </div>
                </div>
              )}

              {signed && (
                <div className="mt-3 flex items-center gap-2 text-emerald-700">
                  <CheckCircle size={15} />
                  <span className="text-sm font-medium">
                    Document signed successfully.
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Section A — Department View ────────────────────────────────────────────

function DepartmentView({
  dept,
  role,
}: {
  dept: Department;
  role: Role;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<DocStatus | "all">("all");
  const [showUpload, setShowUpload] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<DocRecord | null>(null);

  const docs = MOCK_DOCS.filter(
    (d) =>
      (role === "employee" || role === "dept_director"
        ? d.department === dept
        : true) &&
      (statusFilter === "all" || d.status === statusFilter) &&
      (search === "" ||
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.id.toLowerCase().includes(search.toLowerCase()))
  ).sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));

  const meta = DEPT_META[dept];

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Toolbar */}
      <div className="flex items-center gap-3 px-8 py-4 border-b border-border bg-white">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="w-full pl-9 pr-4 py-2 bg-input-background border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </div>

        <div className="flex items-center gap-1.5">
          <Filter size={13} className="text-muted-foreground" />
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as DocStatus | "all")
            }
            className="px-3 py-2 bg-input-background border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="awaiting_mgmt">Awaiting MD</option>
            <option value="signed">Signed</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:opacity-90 transition-opacity ml-auto"
        >
          <Upload size={14} />
          Upload Document
        </button>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-4 divide-x divide-border border-b border-border bg-card">
        {(
          [
            { label: "Total Documents", val: docs.length, all: true },
            {
              label: "Pending",
              val: MOCK_DOCS.filter(
                (d) => d.department === dept && d.status === "pending"
              ).length,
            },
            {
              label: "Awaiting Sign-off",
              val: MOCK_DOCS.filter(
                (d) => d.department === dept && d.status === "awaiting_mgmt"
              ).length,
            },
            {
              label: "Fully Signed",
              val: MOCK_DOCS.filter(
                (d) => d.department === dept && d.status === "signed"
              ).length,
            },
          ] as { label: string; val: number; all?: boolean }[]
        ).map((s) => (
          <div key={s.label} className="px-6 py-3">
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              {s.label}
            </p>
            <p className="text-xl font-semibold text-foreground mt-0.5">
              {s.val}
            </p>
          </div>
        ))}
      </div>

      {/* Document table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-muted border-b border-border">
            <tr>
              {[
                "Document ID",
                "Title",
                "Sub-Unit",
                "Uploaded",
                "Uploaded By",
                "Status",
                "",
              ].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left text-[10px] font-mono text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {docs.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-16 text-center text-muted-foreground text-sm"
                >
                  No documents match the current filters.
                </td>
              </tr>
            ) : (
              docs.map((doc) => (
                <tr
                  key={doc.id}
                  className="hover:bg-secondary/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedDoc(doc)}
                >
                  <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {doc.id}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-foreground max-w-xs">
                    <span className="line-clamp-1">{doc.title}</span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted-foreground whitespace-nowrap">
                    {doc.subUnit || "—"}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {doc.uploadedAt}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-foreground whitespace-nowrap">
                    {doc.uploadedBy}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={doc.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showUpload && (
        <UploadModal onClose={() => setShowUpload(false)} department={dept} />
      )}
      {selectedDoc && (
        <DocDetailModal
          doc={selectedDoc}
          role={role}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </div>
  );
}

// ── Section B — Management Sign-Off Queue ──────────────────────────────────

function ManagementView({ role }: { role: Role }) {
  const [selectedDoc, setSelectedDoc] = useState<DocRecord | null>(null);
  const pending = MOCK_DOCS.filter(
    (d) => d.status === "awaiting_mgmt" || d.status === "pending"
  ).sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));

  if (role === "employee") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-12">
        <Lock size={40} className="text-muted-foreground/50" />
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Restricted Access
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs">
            The management sign-off area is only accessible by the Department
            Director and Managing Director.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header */}
      <div className="px-8 py-5 border-b border-border bg-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              {role === "managing_director"
                ? "Managing Director — Sign-off Queue"
                : "Department Director — Sign-off Queue"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5 font-mono">
              {pending.length} document{pending.length !== 1 ? "s" : ""}{" "}
              awaiting signature
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              Signing Authority
            </p>
            <p className="text-sm font-semibold text-primary mt-0.5">
              {role === "managing_director"
                ? "Dr. J. Kamau — Managing Director"
                : "Mrs. R. Atieno — Department Director"}
            </p>
          </div>
        </div>
      </div>

      {/* Signature record card */}
      <div className="mx-8 mt-5 p-4 bg-amber-50/60 border border-amber-200 rounded flex items-start gap-4">
        <PenLine size={18} className="text-accent mt-0.5 flex-shrink-0" />
        <div className="flex-1 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            Digital signature on file.
          </span>{" "}
          Validity: 3 years (expires 2027-01-15). Click any document below and
          use the{" "}
          <span className="font-mono font-medium text-foreground">
            Sign Document
          </span>{" "}
          button to apply your signature.
        </div>
        <button className="text-xs font-mono text-primary underline underline-offset-2 whitespace-nowrap">
          Update Signature
        </button>
      </div>

      {/* Queue table */}
      <div className="flex-1 overflow-y-auto mx-8 mt-5 mb-6 border border-border rounded overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted border-b border-border">
            <tr>
              {[
                "Priority",
                "Document ID",
                "Title",
                "Department",
                "Date",
                "Dept. Dir.",
                "MD",
                "",
              ].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-[10px] font-mono text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-white">
            {pending.map((doc, idx) => (
              <tr
                key={doc.id}
                className="hover:bg-secondary/50 cursor-pointer transition-colors"
                onClick={() => setSelectedDoc(doc)}
              >
                <td className="px-4 py-3.5">
                  <span className="font-mono text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded">
                    #{idx + 1}
                  </span>
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                  {doc.id}
                </td>
                <td className="px-4 py-3.5 font-medium text-foreground max-w-xs">
                  <span className="line-clamp-1">{doc.title}</span>
                </td>
                <td className="px-4 py-3.5 text-xs text-muted-foreground">
                  {DEPT_META[doc.department].label}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                  {doc.uploadedAt}
                </td>
                <td className="px-4 py-3.5">
                  {doc.deptDirectorSigned ? (
                    <CheckCircle size={14} className="text-emerald-600" />
                  ) : (
                    <Clock size={14} className="text-muted-foreground" />
                  )}
                </td>
                <td className="px-4 py-3.5">
                  {doc.mdSigned ? (
                    <CheckCircle size={14} className="text-emerald-600" />
                  ) : (
                    <Clock size={14} className="text-muted-foreground" />
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <button className="flex items-center gap-1 text-xs text-primary font-medium font-mono underline underline-offset-2">
                    <PenLine size={12} /> Sign
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedDoc && (
        <DocDetailModal
          doc={selectedDoc}
          role={role}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </div>
  );
}

// ── Section C — Queries & Messaging ───────────────────────────────────────

function QueriesView({ role }: { role: Role }) {
  const [selected, setSelected] = useState<Message | null>(MOCK_MESSAGES[0]);
  const [reply, setReply] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [composing, setComposing] = useState(false);

  return (
    <div className="flex-1 flex min-h-0 overflow-hidden">
      {/* Message list */}
      <div className="w-80 border-r border-border flex flex-col bg-white flex-shrink-0">
        <div className="px-4 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">
            General Queries
          </h3>
          <button
            onClick={() => setComposing(true)}
            className="text-xs flex items-center gap-1 px-2.5 py-1.5 bg-primary text-primary-foreground rounded font-medium hover:opacity-90"
          >
            <Send size={11} /> New
          </button>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-border">
          {MOCK_MESSAGES.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setSelected(m);
                setComposing(false);
              }}
              className={`w-full text-left px-4 py-3.5 transition-colors ${
                selected?.id === m.id
                  ? "bg-secondary"
                  : "hover:bg-muted"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="text-xs font-medium text-foreground truncate">
                  {m.isManagement ? (
                    <span className="text-primary font-semibold">
                      {m.from}
                    </span>
                  ) : (
                    m.from
                  )}
                </span>
                <span className="text-[10px] font-mono text-muted-foreground whitespace-nowrap">
                  {m.timestamp.split(" ")[0]}
                </span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">
                {m.subject}
              </p>
              {m.replies.length > 0 && (
                <span className="mt-1 inline-block text-[10px] font-mono bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                  {m.replies.length} repl{m.replies.length > 1 ? "ies" : "y"}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Message thread / Compose */}
      <div className="flex-1 flex flex-col min-w-0 bg-card">
        {composing ? (
          <div className="flex-1 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-foreground">
                New Query / Message
              </h3>
              <button
                onClick={() => setComposing(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={16} />
              </button>
            </div>
            <div>
              <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                Subject
              </label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Query regarding DOC-2024-0041"
                className="w-full px-3 py-2.5 bg-white border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
            <div className="flex-1 flex flex-col">
              <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                Message
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Type your query or message here..."
                className="flex-1 min-h-[160px] px-3 py-2.5 bg-white border border-border rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1.5 text-sm text-muted-foreground border border-border px-3 py-2 rounded hover:bg-muted">
                <Paperclip size={13} /> Attach
              </button>
              <button
                onClick={() => setComposing(false)}
                className="flex items-center gap-1.5 ml-auto px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:opacity-90"
              >
                <Send size={13} /> Send Message
              </button>
            </div>
          </div>
        ) : selected ? (
          <div className="flex flex-col flex-1 min-h-0">
            {/* Thread header */}
            <div className="px-6 py-4 border-b border-border bg-white">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-foreground leading-snug">
                    {selected.subject}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                    From: {selected.from} — {selected.department} ·{" "}
                    {selected.timestamp}
                  </p>
                </div>
                {selected.isManagement && (
                  <span className="text-[10px] font-mono bg-primary/10 text-primary px-2 py-1 rounded">
                    Management Notice
                  </span>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {/* Original */}
              <div
                className={`p-4 rounded border ${
                  selected.isManagement
                    ? "bg-primary/5 border-primary/20"
                    : "bg-white border-border"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">
                    {selected.from[0]}
                  </div>
                  <span className="text-xs font-medium text-foreground">
                    {selected.from}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground ml-auto">
                    {selected.timestamp}
                  </span>
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {selected.body}
                </p>
              </div>

              {/* Replies */}
              {selected.replies.map((r, i) => (
                <div key={i} className="ml-6 p-4 bg-secondary rounded border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-[10px] font-bold">
                      {r.from[0]}
                    </div>
                    <span className="text-xs font-medium text-foreground">
                      {r.from}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground ml-auto">
                      {r.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{r.body}</p>
                </div>
              ))}
            </div>

            {/* Reply box */}
            <div className="px-6 py-4 border-t border-border bg-white">
              <div className="flex gap-3 items-end">
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Type a reply..."
                  rows={2}
                  className="flex-1 px-3 py-2.5 bg-input-background border border-border rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
                <button className="flex items-center gap-1.5 px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:opacity-90 transition-opacity whitespace-nowrap">
                  <Send size={13} />
                  Reply
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
            Select a message to view
          </div>
        )}
      </div>
    </div>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────

function Sidebar({
  role,
  activeDept,
  activeSection,
  onDeptChange,
  onSectionChange,
}: {
  role: Role;
  activeDept: Department;
  activeSection: "dept" | "management" | "queries";
  onDeptChange: (d: Department) => void;
  onSectionChange: (s: "dept" | "management" | "queries") => void;
}) {
  const [seedExpanded, setSeedExpanded] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-14" : "w-60"
      } flex-shrink-0 bg-primary flex flex-col transition-all duration-200 overflow-hidden`}
    >
      {/* Logo bar */}
      <div
        className={`flex items-center justify-between px-4 py-4 border-b border-white/10 ${
          collapsed ? "px-2" : ""
        }`}
      >
        {!collapsed && (
          <div>
            <p className="text-[10px] font-mono text-primary-foreground/50 uppercase tracking-widest">
              DocSign Portal
            </p>
            <p className="text-sm font-semibold text-primary-foreground leading-tight">
              National Seeds<br />Authority
            </p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-primary-foreground/50 hover:text-primary-foreground ml-auto"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-0.5">
        {/* Departments group */}
        {!collapsed && (
          <p className="px-4 pt-2 pb-1 text-[9px] font-mono text-primary-foreground/40 uppercase tracking-widest">
            Departments
          </p>
        )}

        {/* Seed — expandable */}
        <div>
          <button
            onClick={() => {
              if (!collapsed) setSeedExpanded(!seedExpanded);
              onDeptChange("seed");
              onSectionChange("dept");
            }}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors ${
              activeDept === "seed" && activeSection === "dept"
                ? "bg-white/10 text-primary-foreground"
                : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/5"
            } ${collapsed ? "justify-center px-0" : ""}`}
          >
            <FlaskConical size={14} className="flex-shrink-0" />
            {!collapsed && (
              <>
                <span className="text-xs font-medium flex-1">Seed Department</span>
                {seedExpanded ? (
                  <ChevronDown size={12} />
                ) : (
                  <ChevronRight size={12} />
                )}
              </>
            )}
          </button>

          {seedExpanded && !collapsed && (
            <div className="ml-9 border-l border-white/10 pl-3 py-1 space-y-0.5">
              {["Sampling", "Registration", "Plant Variety Protection", "Phyto & Sanitary"].map(
                (sub) => (
                  <button
                    key={sub}
                    className="block w-full text-left text-[11px] text-primary-foreground/50 hover:text-primary-foreground/80 py-1 transition-colors truncate"
                  >
                    {sub}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* Other departments */}
        {(
          [
            ["finance", "Finance & Accounts"],
            ["hr", "HR Department"],
            ["laboratory", "Laboratory"],
            ["security", "Security Dept."],
            ["transport", "Transport Dept."],
          ] as [Department, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              onDeptChange(id);
              onSectionChange("dept");
            }}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors ${
              activeDept === id && activeSection === "dept"
                ? "bg-white/10 text-primary-foreground"
                : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/5"
            } ${collapsed ? "justify-center px-0" : ""}`}
          >
            {id === "finance" && <Building2 size={14} className="flex-shrink-0" />}
            {id === "hr" && <Users size={14} className="flex-shrink-0" />}
            {id === "laboratory" && <Microscope size={14} className="flex-shrink-0" />}
            {id === "security" && <Shield size={14} className="flex-shrink-0" />}
            {id === "transport" && <Truck size={14} className="flex-shrink-0" />}
            {!collapsed && (
              <span className="text-xs font-medium">{label}</span>
            )}
          </button>
        ))}

        {/* Divider */}
        <div className="mx-4 my-3 border-t border-white/10" />

        {/* Management */}
        {!collapsed && (
          <p className="px-4 pb-1 text-[9px] font-mono text-primary-foreground/40 uppercase tracking-widest">
            Workflow
          </p>
        )}

        <button
          onClick={() => onSectionChange("management")}
          className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors ${
            activeSection === "management"
              ? "bg-white/10 text-primary-foreground"
              : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/5"
          } ${collapsed ? "justify-center px-0" : ""}`}
        >
          <PenLine size={14} className="flex-shrink-0" />
          {!collapsed && <span className="text-xs font-medium">Management Sign-off</span>}
        </button>

        <button
          onClick={() => onSectionChange("queries")}
          className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors relative ${
            activeSection === "queries"
              ? "bg-white/10 text-primary-foreground"
              : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/5"
          } ${collapsed ? "justify-center px-0" : ""}`}
        >
          <MessageSquare size={14} className="flex-shrink-0" />
          {!collapsed && (
            <>
              <span className="text-xs font-medium">General Queries</span>
              <span className="ml-auto text-[9px] font-mono bg-accent text-accent-foreground px-1.5 py-0.5 rounded font-semibold">
                3
              </span>
            </>
          )}
        </button>
      </nav>

      {/* User info */}
      <div className={`border-t border-white/10 p-4 ${collapsed ? "px-2 py-3" : ""}`}>
        {!collapsed && (
          <div className="mb-2">
            <p className="text-[10px] font-mono text-primary-foreground/40 uppercase tracking-wider">
              Signed in as
            </p>
            <p className="text-xs font-medium text-primary-foreground mt-0.5">
              {role === "managing_director"
                ? "Dr. J. Kamau"
                : role === "dept_director"
                ? "Mrs. R. Atieno"
                : "A. Mwangi"}
            </p>
            <p className="text-[10px] font-mono text-primary-foreground/50">
              {role === "managing_director"
                ? "Managing Director"
                : role === "dept_director"
                ? "Dept. Director — Seed"
                : "Employee — Seed / Registration"}
            </p>
          </div>
        )}
        <button className={`flex items-center gap-2 text-primary-foreground/50 hover:text-primary-foreground text-xs transition-colors ${collapsed ? "justify-center w-full" : ""}`}>
          <LogOut size={13} />
          {!collapsed && "Sign out"}
        </button>
      </div>
    </aside>
  );
}

// ── Root App ───────────────────────────────────────────────────────────────

export default function App() {
  const [role, setRole] = useState<Role>("employee");
  const [activeDept, setActiveDept] = useState<Department>("seed");
  const [activeSection, setActiveSection] = useState<
    "dept" | "management" | "queries"
  >("dept");

  const sectionTitles: Record<typeof activeSection, string> = {
    dept: DEPT_META[activeDept].label,
    management: "Management Sign-off",
    queries: "General Queries & Responses",
  };

  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top bar */}
      <header className="flex-shrink-0 flex items-center justify-between px-6 py-2.5 bg-white border-b border-border z-10">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-primary rounded flex items-center justify-center">
            <FileText size={14} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground leading-none">
              Document Sign-Approval Portal
            </h1>
            <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
              National Seeds Authority — Internal Workflow System
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Role switcher — wireframe convenience */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded border border-border">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              Role:
            </span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="bg-transparent text-xs font-medium text-foreground focus:outline-none cursor-pointer"
            >
              <option value="employee">Employee</option>
              <option value="dept_director">Department Director</option>
              <option value="managing_director">Managing Director</option>
            </select>
          </div>

          <button className="relative text-muted-foreground hover:text-foreground transition-colors">
            <Bell size={17} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          role={role}
          activeDept={activeDept}
          activeSection={activeSection}
          onDeptChange={setActiveDept}
          onSectionChange={setActiveSection}
        />

        {/* Main content */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-background">
          {/* Section breadcrumb */}
          <div className="flex-shrink-0 flex items-center gap-2 px-8 py-3 bg-muted/60 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground">
              Portal
            </span>
            <ChevronRight size={11} className="text-muted-foreground" />
            <span className="text-[10px] font-mono text-muted-foreground">
              {activeSection === "dept"
                ? "Departments"
                : activeSection === "management"
                ? "Workflow"
                : "Communication"}
            </span>
            <ChevronRight size={11} className="text-muted-foreground" />
            <span className="text-[10px] font-mono font-medium text-foreground">
              {sectionTitles[activeSection]}
            </span>

            {activeSection === "dept" && (
              <div className="ml-auto flex gap-1">
                {(Object.keys(DEPT_META) as Department[]).map((d) => (
                  <button
                    key={d}
                    onClick={() => setActiveDept(d)}
                    className={`px-2.5 py-1 text-[10px] font-mono rounded transition-colors ${
                      activeDept === d
                        ? "bg-primary text-primary-foreground"
                        : "bg-white border border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {DEPT_META[d].label.split(" ")[0]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Section content */}
          {activeSection === "dept" && (
            <DepartmentView dept={activeDept} role={role} />
          )}
          {activeSection === "management" && <ManagementView role={role} />}
          {activeSection === "queries" && <QueriesView role={role} />}
        </main>
      </div>
    </div>
  );
}
