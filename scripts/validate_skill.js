#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
