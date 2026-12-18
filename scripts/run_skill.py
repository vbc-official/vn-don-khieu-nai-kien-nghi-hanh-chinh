#!/usr/bin/env python3
"""Python runner and input validator for vn-don-khieu-nai-kien-nghi-hanh-chinh."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
