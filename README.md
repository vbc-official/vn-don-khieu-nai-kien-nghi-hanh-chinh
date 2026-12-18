# Soạn thảo Đơn Kiến nghị, Phản ánh và Khiếu nại Hành chính Đúng Trình tự Luật Khiếu nại

> **Nhóm chuyên môn:** Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính | **Kho độc lập:** `vbc-official/vn-don-khieu-nai-kien-nghi-hanh-chinh` | **Giấy phép:** MIT

Hướng dẫn lập Đơn kiến nghị, phản ánh hoặc Đơn khiếu nại quyết định hành chính, hành vi hành chính đúng thẩm quyền, thời hiệu và thể thức văn bản Nhà nước.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn thảo Đơn Kiến nghị, Phản ánh và Khiếu nại Hành chính Đúng Trình tự Luật Khiếu nại** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 3 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 2 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 2 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp hoặc cá nhân cần kiến nghị tháo gỡ vướng mắc thủ tục hoặc khiếu nại quyết định xử phạt/hành vi hành chính chưa đúng.
- Cần đảm bảo đơn đáp ứng điều kiện thụ lý theo Luật Khiếu nại.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `vn-don-khieu-nai-kien-nghi-hanh-chinh` để thực hiện: Soạn thảo Đơn Kiến nghị, Phản ánh và Khiếu nại Hành chính Đúng Trình tự Luật Khiếu nại."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn thảo Đơn Kiến nghị, Phản ánh và Khiếu nại Hành chính Đúng Trình tự Luật Khiếu nại."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn thảo Đơn Kiến nghị, Phản ánh và Khiếu nại Hành chính Đúng Trình tự Luật Khiếu nại."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Khiếu nại số 02/2011/QH13 và Nghị định 124/2020/NĐ-CP.
- Nghị định 30/2020/NĐ-CP về kỹ thuật trình bày văn bản.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Đối tượng bị khiếu nại/kiến nghị** | Số, ngày quyết định hành chính hoặc mô tả hành vi hành chính. |
| **Thời điểm nhận thông báo** | Ngày nhận được quyết định để tính thời hiệu 90 ngày. |
| **Yêu cầu cụ thể & Chứng cứ** | Đề nghị hủy bỏ/sửa đổi quyết định hoặc giải quyết quyền lợi hợp pháp. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Đối tượng bị khiếu nại/kiến nghị": "<Số, ngày quyết định hành chính hoặc mô tả hành v>",
  "Thời điểm nhận thông báo": "<Ngày nhận được quyết định để tính thời hiệu 90 n>",
  "Yêu cầu cụ thể & Chứng cứ": "<Đề nghị hủy bỏ/sửa đổi quyết định hoặc giải quyế>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra thời hiệu và thẩm quyền giải quyết
  - Kiểm tra thời hiệu khiếu nại lần đầu (90 ngày kể từ ngày nhận quyết định/biết hành vi).
  - Xác định đúng người có thẩm quyền giải quyết lần đầu hoặc lần hai.

### Bước 2: Soạn Đơn chuẩn thể thức và lập luận pháp lý
  - Trình bày khổ A4, lề chuẩn NĐ 30/2020, Times New Roman 13-14 chữ đen, đánh số trang ẩn trang 1.
  - Nêu rõ thông tin người khiếu nại, tóm tắt diễn biến, căn cứ pháp lý chứng minh và kiến nghị cụ thể.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Thời hiệu khiếu nại lần đầu: 90 ngày; lần hai: 30 ngày kể từ ngày hết hạn hoặc nhận quyết định giải quyết lần đầu.
- Đơn phải có chữ ký trực tiếp (hoặc chữ ký số hợp pháp) và bản sao quyết định bị khiếu nại.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Gửi vượt cấp sai thẩm quyền làm kéo dài thời gian xử lý.
- [!] Nộp quá thời hiệu 90 ngày mà không chứng minh được lý do bất khả kháng.

### Checklist đầu ra bắt buộc
- [ ] Đơn kiến nghị/khiếu nại chuẩn thể thức và đủ yếu tố thụ lý
- [ ] Hồ sơ tài liệu chứng cứ kèm theo đánh số thứ tự

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/vn-don-khieu-nai-kien-nghi-hanh-chinh.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\vn-don-khieu-nai-kien-nghi-hanh-chinh` (Windows) hoặc `~/.gemini/config/plugins/vn-don-khieu-nai-kien-nghi-hanh-chinh` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/vn-don-khieu-nai-kien-nghi-hanh-chinh/` vào `.agents/skills/vn-don-khieu-nai-kien-nghi-hanh-chinh` hoặc `.claude/skills/vn-don-khieu-nai-kien-nghi-hanh-chinh`.

### Cấu trúc tệp trong Repository
```text
vn-don-khieu-nai-kien-nghi-hanh-chinh/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/vn-don-khieu-nai-kien-nghi-hanh-chinh/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
