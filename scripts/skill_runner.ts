import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "507",
  "slug": "vn-don-khieu-nai-kien-nghi-hanh-chinh",
  "title": "Soạn thảo Đơn Kiến nghị, Phản ánh và Khiếu nại Hành chính Đúng Trình tự Luật Khiếu nại",
  "description": "Hướng dẫn lập Đơn kiến nghị, phản ánh hoặc Đơn khiếu nại quyết định hành chính, hành vi hành chính đúng thẩm quyền, thời hiệu và thể thức văn bản Nhà nước.",
  "category": "Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Đối tượng bị khiếu nại/kiến nghị",
      "detail": "Số, ngày quyết định hành chính hoặc mô tả hành vi hành chính."
    },
    {
      "field": "Thời điểm nhận thông báo",
      "detail": "Ngày nhận được quyết định để tính thời hiệu 90 ngày."
    },
    {
      "field": "Yêu cầu cụ thể & Chứng cứ",
      "detail": "Đề nghị hủy bỏ/sửa đổi quyết định hoặc giải quyết quyền lợi hợp pháp."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra thời hiệu và thẩm quyền giải quyết",
      "actions": [
        "Kiểm tra thời hiệu khiếu nại lần đầu (90 ngày kể từ ngày nhận quyết định/biết hành vi).",
        "Xác định đúng người có thẩm quyền giải quyết lần đầu hoặc lần hai."
      ]
    },
    {
      "stepTitle": "Soạn Đơn chuẩn thể thức và lập luận pháp lý",
      "actions": [
        "Trình bày khổ A4, lề chuẩn NĐ 30/2020, Times New Roman 13-14 chữ đen, đánh số trang ẩn trang 1.",
        "Nêu rõ thông tin người khiếu nại, tóm tắt diễn biến, căn cứ pháp lý chứng minh và kiến nghị cụ thể."
      ]
    }
  ],
  "rules": [
    "Thời hiệu khiếu nại lần đầu: 90 ngày; lần hai: 30 ngày kể từ ngày hết hạn hoặc nhận quyết định giải quyết lần đầu.",
    "Đơn phải có chữ ký trực tiếp (hoặc chữ ký số hợp pháp) và bản sao quyết định bị khiếu nại."
  ],
  "pitfalls": [
    "Gửi vượt cấp sai thẩm quyền làm kéo dài thời gian xử lý.",
    "Nộp quá thời hiệu 90 ngày mà không chứng minh được lý do bất khả kháng."
  ],
  "checklist": [
    "Đơn kiến nghị/khiếu nại chuẩn thể thức và đủ yếu tố thụ lý",
    "Hồ sơ tài liệu chứng cứ kèm theo đánh số thứ tự"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
