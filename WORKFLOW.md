# Trio Arena · Bàn giao V51

[Quy trình gốc V50 trên Gemini](https://share.gemini.google/85bQo0c4kkxr) · [Nhánh main](https://github.com/phamminhtrang1vcst-star/TrioArena/tree/main) · Đối kháng 2.5D 3v3, 13 đấu sĩ.

## 1. Bản đồ tệp

| Công việc | Mở trước |
|---|---|
| Thêm tướng | js/fighters/plum.js, js/fighters/plum-registration.js, các thẻ script trong index.html |
| Sửa tướng | js/fighters/ theo tên tướng, js/render.js cho hình vẽ đời đầu |
| Sát thương, khiên, phản đòn, rung | js/combat.js |
| Điều khiển, nối đòn, vật lý | js/actions.js, js/simulation.js |
| Chọn đội và tải trận | js/teams.js |
| Giao diện trận | js/hud.js, js/paint.js |
| Phòng đấu và đồng bộ | js/pvp.js |
| Bot | js/cpu.js |
| Gán tiếng | [Bảng giọng](VOICE.md), js/audio.js, js/simulation.js |
| Tra âm thanh | [Kho tham khảo](reference/audio/README.md) |

## 2. Quy trình theo công việc

1. **brainstorming** — Chốt vai trò, chiêu thức, điểm mạnh yếu và lối chơi trước khi viết tướng mới.
2. **writing-plans** — Với thay đổi nhiều tệp, ghi tệp cần sửa, giao diện hàm, ID và cách kiểm tra từng bước.
3. **context-engineering** — Bắt đầu từ 2–3 tệp trong bảng, mở thêm khi có phụ thuộc.
4. **incremental-implementation** và **ponytail (full)** — Chia thay đổi nhỏ để dễ kiểm tra và hoàn tác. Giữ phạm vi đã chọn.
5. **debugging-and-error-recovery** — Tái hiện lỗi, khoanh vùng, thu nhỏ tình huống, sửa nguyên nhân và thử lại.
6. Cuối buổi cập nhật mục 4, ghi kết quả kiểm tra và đồng bộ GitHub hoặc Gemini Notebook theo phạm vi được giao.

Sáu tên trên là quy trình đã ghi nhận trong Gemini. Công cụ tiếp nhận có thể thực hiện theo mô tả nếu chưa cài các tiện ích đó.

## 3. Quy tắc

- Giữ thứ tự script trong index.html vì chúng chia sẻ phạm vi toàn cục.
- Tạo tệp riêng dạng *-registration.js theo mẫu Táo hoặc Mận. Giữ ID tướng cũ.
- Không đưa toàn bộ assets/, audio/ hay reference/audio/ vào ngữ cảnh chat. Tra mã trước rồi mở từng mẫu.

## 4. Tiến độ ngày 23/12/2026

- [x] V50 · Lập bản đồ mã nguồn, thống nhất quy trình và ghi nhận sáu kỹ năng trong Gemini. Theo bảng gốc, kho đã chuyển công khai.
- [x] V51 · Gán 39 giọng cho 13 đấu sĩ. Tách kho tham khảo khỏi dữ liệu tải trong trận.
- [x] Chạy node check.cjs (Node.js 22 theo bảng gốc). 216 tình huống Măng Cụt dùng canvas giả lập. Bài này không kiểm tra hình ảnh, âm thanh hay mạng.
- [ ] Nghe thử trên điện thoại, kiểm tra đòn thứ ba, kỹ năng và ưu tiên tuyệt kỹ khi hai người cùng ra chiêu.
- [ ] Thử PvP trên hai thiết bị cùng V51, đối chiếu giọng với hành động của cả hai người.
- [ ] Chọn tướng, tính năng hoặc lỗi tiếp theo. Chưa chốt tướng mới.
