# Trio Arena · V51 · Quy trình và danh sách kiểm tra tướng mới

[Hướng dẫn V51 trên Gemini](https://share.gemini.google/A3vdPRDBL7ND) · [Nhánh main](https://github.com/phamminhtrang1vcst-star/TrioArena/tree/main) · Đối kháng 2.5D 3v3, 14 đấu sĩ (ID 0–13). Dự án cá nhân phi thương mại để chơi cùng bạn bè dịp Tết.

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

## 2. Bốn bước tạo tướng mới

Áp dụng ở mỗi phiên khi nhận ảnh nhân vật và nguồn mô tả bộ chiêu.

### Bước 1 · Lập trình tướng và hiệu ứng

- [ ] Tạo `js/fighters/<ten>.js` và `js/fighters/<ten>-registration.js` theo mẫu Táo hoặc Mận.
- [ ] Thêm thẻ `<script>` vào `index.html`, giữ thứ tự nạp cũ và ID đã cấp.
- [ ] Đồng bộ hiệu ứng với động tác, thời điểm va chạm và phong cách chiến đấu của Trio Arena.

### Bước 2 · Đối chiếu bộ chiêu

- [ ] Đọc nguồn người dùng gửi. Đối chiếu đủ 100% các chiêu về cơ chế, nhịp ra đòn và hiệu ứng.
- [ ] Ghi rõ từng khác biệt và lý do nếu phải chỉnh cho phù hợp với vật lý hoặc sát thương trong game.

### Bước 3 · Chuẩn bị đủ năm nhóm ảnh trong `assets/`

- [ ] Sprite sheet chuyển động trong trận.
- [ ] Hiệu ứng chiêu thức.
- [ ] Biểu tượng đánh thường và từng kỹ năng, kể cả tuyệt kỹ.
- [ ] Ảnh nền nhân vật khi chọn tướng.
- [ ] Ảnh đại diện.

### Bước 4 · Tra cứu và gán âm thanh

- [ ] Xác định vũ khí, bộ chiêu, giới tính và tính cách nhân vật.
- [ ] Lọc [2.581 mẫu](reference/audio/catalog.csv) rồi [nghe thử](reference/audio/README.md). Đối chiếu [39 đoạn giọng](VOICE.md) với mã trong `js/audio.js` và `audio/dialog.js`.
- [ ] Chọn tiếng kiếm, đao, quyền hoặc phép phù hợp. Kiểm tra `swing`, hai tiếng `hit`, `heavy`, `dash`, `cast`, `ult`. Giữ mã `1221` cho `land`.
- [ ] Với `m >= 13`, thêm đúng hàng theo ID trong `soundIDs` và cập nhật `weaponStyle` ở `js/audio.js`. Kiểm tra vị trí ID 12 vì Măng Cụt dùng chung hàng âm thanh với Dừa.
- [ ] Chọn giọng phù hợp cho combo, kỹ năng và tuyệt kỹ. Cập nhật `dialogIDs`, `dialogRates` và `VOICE.md`. Thử phát trong trận.

## 3. Phân luồng kỹ năng theo công việc

1. **brainstorming** — Chốt vai trò, chiêu thức, điểm mạnh yếu và lối chơi trước khi viết tướng mới.
2. **writing-plans** — Với thay đổi nhiều tệp, ghi tệp cần sửa, giao diện hàm, ID và cách kiểm tra từng bước.
3. **context-engineering** — Bắt đầu từ 2–3 tệp trong bảng, mở thêm khi có phụ thuộc.
4. **incremental-implementation** và **ponytail (full)** — Chia thay đổi nhỏ để dễ kiểm tra và hoàn tác. Giữ phạm vi đã chọn.
5. **debugging-and-error-recovery** — Tái hiện lỗi, khoanh vùng, thu nhỏ tình huống, sửa nguyên nhân và thử lại.
6. Cuối buổi cập nhật mục 5, ghi kết quả kiểm tra và đồng bộ GitHub hoặc Gemini Notebook theo phạm vi được giao.

Sáu tên trên là quy trình đã ghi nhận trong Gemini. Công cụ tiếp nhận có thể thực hiện theo mô tả nếu chưa cài các tiện ích đó.

## 4. Quy tắc

- Giữ thứ tự script trong index.html vì chúng chia sẻ phạm vi toàn cục.
- Tạo tệp riêng dạng *-registration.js theo mẫu Táo hoặc Mận. Giữ ID tướng cũ.
- Không đưa toàn bộ assets/, audio/ hay reference/audio/ vào ngữ cảnh chat. Tra mã trước rồi mở từng mẫu.

- Không nạp cả 69 ảnh, dữ liệu Base64 thô hay `reference/audio/part00` đến `part30` vào chat.
- Bàn giao gọn, ghi rõ đường dẫn để dễ tải lên bằng điện thoại.

## 5. Tiến độ ngày 23/12/2026

- [x] V50 · Lập bản đồ mã nguồn, thống nhất quy trình và ghi nhận sáu kỹ năng trong Gemini. Theo bảng gốc, kho đã chuyển công khai.
- [x] Chốt quy trình bốn bước cho tướng mới và ghi lại sáu kỹ năng ở mục 3.
- [x] [V51 · 3fc75a7](https://github.com/phamminhtrang1vcst-star/TrioArena/commit/3fc75a7d236a3cc2f3e614f8fc4558e1eb741303) · Gán 39 giọng cho 13 đấu sĩ. Tách kho tham khảo khỏi dữ liệu tải trong trận.
- [x] Chạy node check.cjs (Node.js 22 theo bảng gốc). 216 tình huống Măng Cụt dùng canvas giả lập. Bài này không kiểm tra hình ảnh, âm thanh hay mạng.
- [x] Căn Mận Ninja cao ngang Dâu khi đứng cùng làn (khoảng 182 px). Giữ nguyên tầm đánh và hiệu ứng.
- [ ] Nghe thử trên điện thoại, kiểm tra đòn thứ ba, kỹ năng và ưu tiên tuyệt kỹ khi hai người cùng ra chiêu.
- [ ] Thử PvP trên hai thiết bị cùng V51, đối chiếu giọng với hành động của cả hai người.

Nho Tia Chớp (ID 13) đã có trong game. Đã sửa vùng cắt avatar, đội hình, tải trận và tọa độ vẽ trong trận. Đã kiểm tra ảnh Canvas và 12 trạng thái vẽ. Cần thử lại trên điện thoại. Để bắt đầu, gửi ảnh nhân vật và nguồn bộ chiêu.

## 6. Câu mở đầu và kết thúc mỗi ngày

Mở chat mới

> Tiếp tục dự án TrioArena. Hôm nay làm: [việc cần làm].

Cuối buổi

> Cập nhật tiến độ TrioArena.
