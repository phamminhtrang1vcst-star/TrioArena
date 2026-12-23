# Kho tham khảo · 2.581 mục

[Danh mục CSV](catalog.csv) · [Giọng đã gán](../../VOICE.md)

Tải toàn bộ mã nguồn, giải nén và mở terminal ở thư mục gốc. Trên Windows chạy `py reference/audio/unpack.py`, trên macOS hoặc Linux chạy `python3 reference/audio/unpack.py`. Cần Python 3.8 trở lên. Lệnh ghép 31 phần, kiểm tra SHA-256 và giải nén vào reference/audio/library/. Mở index.html trong thư mục đó để nghe, lọc theo nhóm, đánh dấu sao và lưu danh sách JSON. Game chỉ tải các mẫu trong audio/ ở thư mục gốc.

Tìm theo mã TA hoặc cột group, sec, tag. Nhóm được suy từ tên và thời lượng, có thể sai hoặc trùng âm. Nguồn là APK Fighter Pixel V1.33. Kiểm tra quyền sử dụng trước khi phát hành lại.

Để nhập thử hiệu ứng từ thư mục gốc, chạy `node reference/audio/library/import.cjs . TA0176`. Công cụ in mã dùng trong soundIDs của js/audio.js. Với giọng V51, xem dialogIDs và quy ước riêng trong VOICE.md. Kiểm tra diff rồi chạy `node check.cjs` và nghe thử trong trận.
