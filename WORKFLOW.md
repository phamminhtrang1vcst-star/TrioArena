# Trio Arena · V51 · Quy trình và danh sách kiểm tra tướng mới

**[Quy chuẩn bắt buộc khi tạo và sửa tướng V51+](#fighter-rules)** · [Bản gốc Gemini](https://share.gemini.google/40MVLOaYbpn7)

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

Trước khi commit, hoàn thành [kiểm thử tự động và trực quan](#fighter-tests) và lưu bằng chứng.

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

- Không nạp toàn bộ ảnh, dữ liệu Base64 thô hay `reference/audio/part00` đến `part30` vào chat.
- Bàn giao gọn, ghi rõ đường dẫn để dễ tải lên bằng điện thoại.

## 5. Tiến độ ngày 23/12/2026

- [x] Bổ sung quy chuẩn tạo và sửa tướng V51+ cùng điều kiện kiểm thử trước khi commit.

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

<a id="fighter-rules"></a>

# Quy chuẩn thống nhất tạo và sửa tướng · TrioArena V51+

Đọc WORKFLOW.md trước khi thực hiện. Tướng mới có mã `m = N`. Giữ nguyên các ID từ 0 đến N−1. Dùng Mận Ninja làm mốc so sánh trong trận. Các tiêu chí dưới đây áp dụng cho công việc mới, không xác nhận các tướng cũ đã đạt chuẩn.

## 1. Năm nhóm ảnh đầu vào

Lưu trong `assets/`, ưu tiên WebP nhẹ cho điện thoại. Thay `<key>` bằng tên kỹ thuật của tướng.

| Tệp | Kích thước và nền | Yêu cầu |
|---|---|---|
| `<key>_splash.webp` | 16:9, nền đấu trường kín, ví dụ 1344×756 hoặc 1280×720 | Dùng cho ô chọn, ba vị trí đội hình, tải trận và HUD. Đọc naturalWidth × naturalHeight của ảnh thật và xác định tâm mặt (cx, cy) trực tiếp trên ảnh. |
| `<key>_sprite.webp` | 16–20 khung, hai sheet 4×2 hoặc một sheet 4×4 / 5×4. Mỗi ô khoảng 300–350 px, vuông hoặc dọc đồng đều | Nền trong suốt hoàn toàn, mục tiêu ít nhất 60% diện tích trong suốt. Dọn cả vùng kín. Mọi tư thế quay phải, chừa lề rộng. Khai báo `foot[]` theo từng khung để chân bám sàn. Chiều cao thân thực tế khoảng 182 px, ngang Mận và Dâu. Tách sét, hào quang, vệt chém khỏi thân. |
| `<key>_eff.webp` | Lưới 2×2 hoặc 4×2, alpha phát sáng | Mỗi hiệu ứng một ô. Lõi trắng, viền năng lượng mang màu riêng. Dùng screen hoặc lighter. Loại viền đen đục và quầng xám. |
| `<key>_icons.webp` | Một hàng 4 ô 256×256, kín khung | Từ trái qua phải là đánh thường, S1, S2, tuyệt kỹ. Cắt vùng `(k*256+12, 12, 232, 232)`. |
| `<key>_avt.webp` | 512×512, nền trong suốt | Chỉ dùng dự phòng. Ô chọn và HUD lấy cận cảnh từ splash. |

### Số khung tối thiểu

| Trạng thái | Khung và chuyển động |
|---|---|
| Đứng thở | 2–3, kết hợp `1 + 0.014 * sin(frame * 0.11)` |
| Chạy hoặc đi | 3–4, phân biệt rõ nhịp chân |
| Đánh thường | 4–5, khớp số nhịp `lastNormal` |
| S1, S2, lướt | Ít nhất 2 khung cho mỗi động tác, từ lấy đà đến bung đòn |
| Tuyệt kỹ | 2–3, từ tụ lực đến nổ hoặc chém kết liễu |
| Bị đánh và ngã | Ít nhất 2, gồm bật lùi và nằm đất |

### Tách nền

Quét từ mép ngoài và quét cả các vùng nền bị khép kín giữa tay, vũ khí, cánh, vai và chân. Có thể dùng nền xanh lá hoặc tím tương phản rồi tẩy viền 1 px. Xuất ảnh thử trên nền xanh đậm hoặc đen, soi từng khung và xử lý hết các mảng trắng, xám còn sót trước khi đưa vào kho.

## 2. Kích thước và lực của hiệu ứng

Dùng chiều cao chuẩn H ≈ 182 px. Giữ kích thước hiệu ứng độc lập khi thu nhỏ nhân vật.

| Đòn | Kích thước tham chiếu | Cách thể hiện |
|---|---|---|
| Thường | 180–270 px (1–1,5 H) | Vệt chém hoặc quật cong rõ, tia lửa hay sét tại điểm chạm |
| S1 / S2 | 290–470 px (1,6–2,6 H) | Lướt có 2–3 tàn ảnh với globalAlpha 0.2 / 0.4. Chiêu diện rộng hoặc sét có cột sáng lõi trắng và vòng chấn động mặt đất |
| Tuyệt kỹ | 450–730 px (2,5–4 H) | Tối nền nhẹ bằng `#19073466` hoặc `#00000055`. Bung nhanh theo `scale = 0.75 + 0.45 * u`, có sóng xung kích tròn và tàn tia |

Khi đòn nặng, đòn cuối chuỗi, kỹ năng hoặc tuyệt kỹ đánh trúng, kích hoạt `freeze` 2–3 tick, `hitShake` và số sát thương rõ nét. Vẽ thân trước rồi vẽ `<key>FX(a)` bên trên. Dùng `globalCompositeOperation` bằng `screen` hoặc `lighter`. Giảm alpha theo `(1 - u) * 1.35`, giới hạn trong [0, 1].

## 3. Cắt ảnh theo ba khung

Đo tâm mặt trên splash thật, giữ tỷ lệ nguồn và kiểm tra vùng cắt nằm trong ảnh. Không đoán tâm theo canvas.

| Vị trí | Vùng cắt và tiêu chí |
|---|---|
| Ô chọn bên phải 133×133, `crop44(..., false)`, HUD `makeBadge` khi i=0 | Cận đầu và vai, đầu chiếm 75–85% khung như Mận và Măng Cụt. Không lấy toàn thân hoặc kéo méo. |
| Đội hình trái, `drawDraft` vị trí 1–2–3, `crop44(..., true)` | 475×696, `sw = Math.round(sh * 475 / 696)`. Căn theo mặt, giữ đủ đầu, vai và thân trên như Măng Cụt. |
| Tải trận 3v3, `card43` | Vùng riêng 235×427, `sw = Math.round(sh * 235 / 427)`. Tâm mặt ở giữa chiều ngang và khoảng 1/3 từ trên xuống. |

## 4. Thông số game

- HP mặc định 12.000. Kiểm chứng bằng `check.cjs`.
- Dùng tick (`t`, `frame`) cho thời gian và hồi chiêu. Không nhập số giây như 0.06 hay 6.0.
- Sát thương tham chiếu cho mỗi đòn thường 60–150, kỹ năng 100–250, tuyệt kỹ 400–900.
- Mã `n` gồm 0 đánh thường, 1 S1, 2 S2, 3 S3 (ẩn nếu không dùng), 4 tuyệt kỹ, 8 lướt hoặc né.

## 5. Danh sách 11 điểm tích hợp cho m === N

1. [ ] `index.html` — Nạp tệp đăng ký và tệp xử lý sau tướng cuối. Giữ thứ tự các thẻ script cũ.
2. [ ] `js/fighters/<key>-registration.js` — Lấy `const base = sources.length` trước khi thêm nguồn. Đưa các chỉ số từ base vào `atlasIds`, bổ sung `names`, `skills`, `pairs`. Tạo trước `new Image()` dự phòng cho pick, spr, fx và avt. Đặt base trong phạm vi riêng để tránh trùng biến toàn cục.
3. [ ] `js/fighters/<key>.js` — Đủ `<key>Act(a,n)`, `<key>Tick(a)`, `<key>Step(a)`, `<key>Draw(a)`, `<key>FX(a)`. Nếu có liên kết chiêu, thêm `<key>Link(a,i)`. Dự phòng bằng spr/fx tải trực tiếp. Kiểm tra `if (!im || !im.naturalWidth) return`. Loại NaN ở tọa độ, transform, globalAlpha, height(a) và chỉ số khung.
4. [ ] `js/teams.js` — Nối `crop44`, hai vùng trong `drawDraft` và `card43` theo mục 3.
5. [ ] `js/hud.js` — Cập nhật `showButton41`, `usable41`, `makeBadge`. Dùng pick cho i=0 và icons cho nút chiêu.
6. [ ] `js/actions.js` — Thêm phần tử N vào `lastNormal`. Trong `perform(a,n)`, nối `if (a.m === N) return <key>Act(a,n)`.
7. [ ] `js/simulation.js` — Nối Tick và Step. Thêm tick nổ tuyệt kỹ vào mảng thời điểm để đủ N+1 phần tử. Nếu lướt xuyên người, thêm ngoại lệ trong `separation`.
8. [ ] `js/combat.js` — Trong `defense(a)`, dùng mã 4 cho khoảng bất tử nếu có. Trong `profile(a,b,n)`, thêm phần tử N vào mảng tính `last` và kiểm tra `grab`, `sweep`, `finish`, `ground`, `force`.
9. [ ] `js/paint.js` — Loại trừ tư thế prone mặc định khi tự vẽ ngã. Gọi Draw rồi FX. Hiện vòng vàng hồi chiêu liên kết nếu có và gợi ý combo khi `mode !== 'play'`.
10. [ ] `js/cpu.js` — Thêm nhánh AI cho tướng mới để bot không dùng nhầm hành vi Ma Bá.
11. [ ] `js/audio.js` và [VOICE.md](VOICE.md) — Mở rộng `soundIDs`, `weaponStyle`, `dialogIDs`, `dialogRates` theo ID. Giữ `land = 1221`. Ghi lại mã giọng.

<a id="fighter-tests"></a>

## 6. Kiểm thử bắt buộc trước khi commit thay đổi tướng

### A. Tự động bằng node check.cjs

- [ ] Mỗi kịch bản 180 tick, HP 12.000, hai hướng −1 và 1, đủ đối thủ từ 0 đến N−1.
- [ ] Kiểm tra chuỗi đánh thường đủ `lastNormal`, S1, S2, liên kết chiêu, tuyệt kỹ và đánh trượt. Khi trượt, `b.hp === 12000`.
- [ ] Chọn bằng `choose43(...)`, xác nhận `picks` bằng `[N]`, chạy `lineup(...)`. Kiểm tra `a.x`, `b.x`, `b.hp` bằng `Number.isFinite` cho từng giá trị.

### B. Trực quan trên trình duyệt thật

Kết quả Node riêng lẻ chưa đủ để báo hoàn thành. Chạy game trong trình duyệt và lưu ảnh hoặc video làm bằng chứng.

- [ ] Mọi ảnh của tướng trả HTTP 200, `naturalWidth > 0`.
- [ ] Ảnh 1 — Ô chọn có đầu chiếm 75–85% khung.
- [ ] Ảnh 2 — Đội hình sau khi chọn hiện đủ mặt, vai và thân trên.
- [ ] Ảnh 3 — Tải trận 3v3 có mặt giữa ngang và ở 1/3 phía trên.
- [ ] Ảnh 4 — Đứng cạnh Mận Ninja, cao khoảng 182 px, chân sát đất, sạch nền cả ở kẽ tay và vũ khí.
- [ ] Kiểm tra tám trạng thái gồm đứng, chạy, đánh thường, S1, S2, lướt, tuyệt kỹ và phản ứng bị đánh/ngã. Kiểm tra cả S3 nếu có. So sánh với Mận về độ mượt, tàn ảnh, lõi sáng, kích thước hiệu ứng, rung và khựng khi trúng đòn.
- [ ] Console sạch, không có lỗi vẽ.

### C. Giới hạn phạm vi và bàn giao

Khi vá hiển thị hoặc VFX, giữ nguyên sát thương, hồi chiêu, logic chiêu, PvP, âm thanh, giao diện chung và các tướng cũ. Chỉ sửa chỗ thiếu chỉ số liên quan như `lastNormal[N]`. Sau khi có ảnh hoặc video xác nhận trên trình duyệt, commit lên `main` và cập nhật tiến độ trong WORKFLOW.md. Ghi rõ hạng mục chưa kiểm tra nếu còn thiếu bằng chứng.
