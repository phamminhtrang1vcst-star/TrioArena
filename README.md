# Trio Arena V51

[Bảng công việc và bàn giao](WORKFLOW.md) · [Kho 2.581 mẫu âm thanh](reference/audio/README.md) · [39 giọng đã gán](VOICE.md)

Game đối kháng 2.5D, 13 đấu sĩ, mỗi đội chọn 3 tướng.

## Chạy thử

Mở index.html cùng thư mục tài nguyên hoặc chạy `python -m http.server 8000` ở thư mục gốc rồi mở http://localhost:8000. PvP cần Internet và hai máy dùng cùng phiên bản.

## Đọc và sửa code

Chỉ cần mở các tệp liên quan. Tránh đưa toàn bộ assets và audio vào ngữ cảnh của công cụ AI.

| Việc cần sửa | Tệp |
|---|---|
| Măng Cụt Đao Vương | js/fighters/mangosteen.js |
| Dưa Hấu và Mận | js/fighters/melon.js, js/fighters/plum.js |
| Sát thương, bảo hộ, phản đòn, rung | js/combat.js |
| Điều khiển, nối đòn và vật lý | js/actions.js, js/simulation.js |
| Chọn đội và tải trận | js/teams.js |
| Giao diện trận | js/hud.js, js/paint.js |
| Phòng đấu và đồng bộ | js/pvp.js |
| Bot | js/cpu.js |
| Phát và gán âm thanh | js/audio.js |

Các script dùng chung phạm vi toàn cục. Giữ thứ tự nạp trong index.html. Đăng ký Táo và Mận ở các tệp registration để giữ nguyên thứ tự ID. Một số hàm vẽ của các tướng đời đầu nằm trong js/render.js. Ảnh nằm trong assets. Mỗi mẫu âm thanh trong audio là một đoạn dữ liệu Base64 để chạy trực tiếp từ tệp.

## Kiểm tra

Chạy `node check.cjs` với Node.js 22 để mô phỏng 216 tình huống của Măng Cụt. Bài kiểm tra dùng canvas giả lập, không đánh giá hình ảnh, âm thanh hay kết nối giữa hai máy.
