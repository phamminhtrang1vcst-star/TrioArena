# TrioArena Combat 4.8

Chạm chọn 3 tướng theo thứ tự ra trận. Chạm lại để bỏ chọn. Tướng thắng giữ máu, đội mất cả 3 tướng sẽ thua. Đồng hồ tính thời gian từng hiệp, không giới hạn.

## V48 • Phòng đấu qua Internet

Mỗi người mở cùng bản HTML trên Chrome. Mỗi người chọn đủ đội rồi bấm Đấu cùng bạn. Cả hai bấm Đấu cùng bạn. P1 bấm Tạo phòng rồi gửi mã 6 chữ số. P2 chọn Vào phòng, nhập mã và bấm mũi tên hoặc Enter. Hai máy có thể ở hai mạng khác nhau. Cả hai giữ game ở tiền cảnh. Khi hết trận cả hai bấm Đấu lại. Bấm Rời phòng để đổi tướng.

Bản HTML cần Internet để tải PeerJS từ jsDelivr và dùng dịch vụ ghép nối PeerJS. Người chơi kết nối trực tiếp qua WebRTC. Chỉ đưa mã cho người quen vì kết nối có thể tiết lộ địa chỉ IP. Nếu VPN, tường lửa hoặc mạng di động chặn kết nối, chuyển mạng hoặc dùng bản máy chủ dưới đây. Không có TURN riêng. Không dùng cho thi đấu xếp hạng.

### Máy chủ chuyển tiếp tùy chọn
Chạy một tiến trình Python 3.12 trên máy chủ Internet hỗ trợ WebSocket, cài bằng python -m pip install -r requirements.txt và chạy python server.py. Biến PORT mặc định 8089. Dùng HTTPS với reverse proxy hỗ trợ WebSocket trên /battle/ và chuyển các yêu cầu còn lại đến cùng tiến trình. Hai máy mở cùng địa chỉ HTTPS của máy chủ. Trang tự chọn chế độ relay, chủ phòng gửi mã 6 số. Không chia sẻ mã công khai. Chỉ dùng cho nhóm thử nhỏ, chưa có tài khoản, chống gian lận hay khôi phục trận mất kết nối.

Để kiểm thử máy chủ cục bộ, cài npm install với Node 24, chạy máy chủ với PORT=8093 rồi chạy node duel.cjs.
Chạy python -m http.server 8080 trong thư mục này và mở http://localhost:8080
Di chuyển bằng phím mũi tên hoặc cần ảo. A đánh thường, 1–3 dùng kỹ năng, R tuyệt kỹ, F Thế Thân, Shift trái lướt, Space nhảy, Escape tạm dừng. Dùng menu tạm dừng để chọn lại đội hoặc chuyển sang bia tập.
Sân có chiều sâu liên tục. Ba vạch là mốc định hướng. Né khỏi vùng đỏ trước khi đối thủ tung chiêu.
Chạy npm install rồi npm test để kiểm tra. Bản này hỗ trợ đấu máy và bia tập.

## Bản 2.4
Giữ sprite hiện tại. Chỉ giải mã ảnh sân và cặp đấu đang chọn. HTML độc lập vẫn chứa dữ liệu nén của toàn bộ ảnh.
Có thể bấm lướt hoặc kỹ năng 1–3 sớm tối đa 4 nhịp để nối sau cú đánh thường trúng. Cửa sổ 10 nhịp cuối động tác vẫn hoạt động riêng.
Ba lần nối đầu khi mục tiêu bị hất có hỗ trợ nâng. Đòn thứ 6 trên không (trừ tuyệt kỹ) hoặc hit thứ 13 của chuỗi gây ngã có bảo hộ. Tự thoát sau 180 nhịp bị khóa tích lũy trong chuỗi.

## 2.5 • Đo hiệu năng
Chạm thanh FPS ở dưới sân để mở hoặc thu bảng đo. Chạm dòng Hiệu ứng để đổi Tự động → Nhẹ → Đầy đủ. Tự động giảm sau hai cửa sổ đo chậm và phục hồi sau bốn cửa sổ chạy ổn định.
Thanh dưới hiển thị FPS, thời gian trung bình xử lý và gửi lệnh vẽ, số khung ước tính bị lỡ so với 60 FPS. Bảng đo ghi khoảng cách lớn nhất giữa hai lần vẽ và đếm khoảng cách từ 50 ms trở lên. Chạm → vẽ lấy lần chạm điều khiển đầu tiên trong khung đến khi kết thúc gọi vẽ, gồm cả lệnh không hợp lệ. Không đo độ trễ phần cứng. Ảnh RGBA là ước lượng theo số pixel, chưa bao gồm bản sao GPU hay dữ liệu tệp HTML. Các chỉ số đặt lại đầu hiệp.

## 2.6 • Ngũ Quả Sư Phụ
Mở game vào trận Ngũ Quả gặp Ma Bá. A2 và A4 đảo dạng, A5 đặt lại bộ đếm. D1 dùng S1 bắn cầu, trúng thì bấm lại để tóm, đập hai lần và quăng. D1 dùng S2 phóng ba kiếm, bấm lại để dịch chuyển đến kiếm gần đối thủ. D2 dùng S1 đẩy hai phía, S2 đấm lao, trúng thì bấm lại để khóa và liên quyền. R dùng Galaxy Impact khi đủ nộ. S3 tạm giữ bản cũ.
Ảnh WebP 1152 × 864, ô 288 × 288. assets/34–44 tương ứng sheet 01–11, 45–51 tương ứng 13–19, 52–53 là hai sheet VFX. Giữ 04 và 05 cho S3 và giao diện cũ. Dùng phiên bản đủ ô khi trùng sheet. Sheet 16 chứa sẵn hình nộm tím thay đối thủ trong động tác tóm. Sát thương, phạm vi, thời gian hồi và cửa sổ bấm lại là thông số thử nghiệm.

## 2.7 • Ngũ Quả Sư Phụ
S1 và S2 có hồi chiêu riêng theo dạng. Khi đổi dạng, hồi chiêu và cửa sổ bấm lại của dạng còn lại vẫn đếm xuống. S3 và nộ dùng chung. Song Chấn kéo dài 84 nhịp, Liên Hoàn Quyền 72 nhịp chưa tính dừng va chạm. Trận đấu kéo dài đến khi có tướng hết máu. HUD giữ tỷ số.

## V28 — Nhịp chiến đấu
Giữ A hoặc bấm trước tối đa 7 tick. Vạch xanh trên nút A báo có thể nối đòn sau khi đánh trúng. Đánh hụt và đòn cuối vẫn phải thu chiêu. Ngũ Quả A1 nối từ tick 12/18.
Mốc tham khảo lấy từ trung vị tỷ lệ thời điểm cho nối đòn trên thời điểm kết thúc trong các clip có đủ hai sự kiện ở APK V1.33. A1 đến A5 lần lượt là 66,7%, 67,1%, 72,9%, 75%, 78,5% (55, 52, 50, 39, 12 mẫu). Chỉ áp dụng nếu còn đòn tiếp theo. Chưa đo độ trễ trên máy thật.
Lướt giảm tốc dần, giữ tầm 390. Chuẩn hóa di chuyển chéo, chỉnh quỹ đạo hất tung và phản ứng của bot với đạn.

## V29 — Rung khi gây sát thương
Đánh thường 5 tick, kỹ năng 9 tick, chiêu cuối 14 tick. Chỉnh biên độ tại hitShake trong game.js. HUD đứng yên.

## V30 — Chuối Pháp Sư
A1–A4 bước nhẹ theo hướng nhìn. A5 đâm xuyên. C1 phóng hai kiếm khí lớn gấp ba, đánh một lần trên hai làn, giảm 50% hồi C2 còn lại khi trúng. Ở giữa, hướng lên chọn làn trên, mặc định chọn làn dưới. Ulti trúng giữ hai bên đến hết tick 180, tạm dừng trận trong đoạn khóa.
Quýt Kiếm Sĩ • Giữ A hoặc bấm nối 5 nhịp. Chuỗi thường 1 + 1 + 2 + 2 + 6 hit. Khi cường hóa vẫn dùng chuỗi nhanh và phóng kiếm khí cũ.
3.2 • Quýt tiến theo đòn đầu, xuyên sau hất tung, chém hai chiều, bật cao và bổ xuống. Thế thân vẫn ngắt được chuỗi.

## V33 • Phản hồi chiến đấu
Mã chạy nằm trong game.js. Dùng npm install rồi npm test để chạy bộ kiểm tra.
- resolve → contact lưu điểm chạm trước đẩy lùi. step gọi simulationTick và chuẩn hóa hitstop ở 60 Hz. Đòn nhẹ 2 tick, đòn nặng 3. Ulti Chuối chỉ dừng ở đầu và cuối. hitShake và shakeWorld chỉ tác động lên sân.
- launchHeight dùng z = (1-u)(z0+4Hu). u là phần thời gian đã bay. H điều chỉnh theo thời lượng và độ cao lúc trúng. simulationTick chuyển sang floorHit khi hết thời gian bay tự do. Ngã thường 24 tick, đòn cuối Quýt 40 tick. Đòn bắt giữ và nảy riêng giữ logic cũ.
- fighterPose và citrus xử lý lấy đà, lao, thu thế. Bóng mờ chỉ dùng cho Quýt khi không ở chế độ nhẹ. Không thay hitbox theo biến dạng hình vẽ.
- paint dùng ground và shadowScale cho bóng. spark vẽ sau các đấu sĩ. punchText vẽ số sát thương và bộ đếm trong combatHUD.
- juice.cjs kiểm tra hitstop, trục cao, bóng và ngã. citrus.cjs kiểm tra chuỗi 12 hit. banana.cjs kiểm tra hồi chiêu theo tick logic và khóa ulti. matches.cjs tăng cửa sổ quan sát cho chuỗi nhiều hit.

## V34 • Nảy đất và âm thanh
Trong APK Pixel V1.33 được cung cấp, các clip 弹地, 躺地 và 起身 thường dài 0,5 / 1 / 0,4 giây. Trạng thái thực trong trận có thể chuyển sớm hơn. Các ngưỡng sau là thiết kế thử nghiệm cho TrioArena.
- game.js dùng tier, resolve, simulationTick và recover34. Cộng sát thương gốc khi trúng trên không hoặc nằm đất, loại trừ bắt giữ và tuyệt kỹ. 1.200 / 2.400 giảm 10% / 30%, giảm hất tung và bỏ nảy. 3.600 hoặc 540 tick khống chế kích hoạt bảo hộ 60 tick ngoài bắt giữ và ulti. Thế thân vẫn dùng riêng.
- Khi chưa tích đủ 1.200, rơi tự do nảy 30 tick. Nối A khi đang nảy. Khi nằm dùng C1 hoặc C2 nếu vùng đánh chạm và chiêu có thể đánh tới đất, tối đa một lần quét mỗi chuỗi. Đứng dậy thường bảo hộ 24 tick.
- sounds.js chứa 28 mẫu MP3 mono từ APK người dùng cung cấp. soundIDs trong game.js lần lượt là vung, trúng nhẹ 1 và 2, mạnh, lướt, thi triển và ulti. Hàng cuối là thế kiếm nhẹ của Đế Hoàng Hiệp. Mẫu 1221 dùng khi tiếp đất. Web Audio dùng bộ nén và giới hạn 10 âm, âm tổng hợp dự phòng khi chưa giải mã. Kiểm tra quyền sử dụng âm thanh trước khi phát hành.

## V35 • Dừa Song Kiếm
Mở đầu bằng Dừa vs Quýt. Có 56 cặp, đổi qua menu tạm dừng.
- A gồm 5 nhịp 8 hit. S1 Yến Phản Kiếm hất lên rồi chém X. S2 Bạt Kiếm Thuật xuyên qua và chém ngược nếu đã trúng. S3 Bát Quái Kiếm Trận phản đòn trong nhịp 2–20, trừ tuyệt kỹ. R Độc Cô Cửu Kiếm cần 100 nộ, trúng nhát mở mới tung tiếp.
- Trong nhịp 13–29 của S1/S2, bấm chiêu kia để cường hóa hoặc bấm A để đâm, có thể dùng cần dọc đổi độ sâu.
- assets/54.png là sheet 16 tư thế nền trong, dùng duRects để đọc đúng từng ô. assets/55.png gồm 9 hiệu ứng trên nền đen, dùng duLight ở chế độ lighter. Đổi biên độ và thời điểm ở duEffects. Sử dụng nhóm âm song kiếm có sẵn.

## V36 • Căn góc hiệu ứng Dừa
C1 và C2 dùng duPoint để căn tâm theo va chạm đã xác nhận. Khi hụt, hiệu ứng giữ hướng vung kiếm. Vòng C3 xoay trong mặt phẳng sân. Ulti dùng vị trí trên không lúc kết liễu và tọa độ sàn khi nổ. Chạy node angles.cjs để kiểm tra bốn chiêu ở cả hai hướng.

## Táo Thiện Xạ
- Giữ A để nối 5 nhịp bắn. Mỗi lần gây sát thương ngoài ulti tích 6 nhiệt. Từ 50 nhiệt, tốc độ đánh tăng 20%. Đủ 100 nhiệt sẽ cường hóa lần dùng S1, S2 hoặc S3 tiếp theo.
- S1 bắn 6 tên lửa. Bấm A ngay khi khởi động để rải ra ba làn. Cường hóa tăng lên 12 quả.
- S2 oanh tạc 12 quả. Dùng cần di chuyển ngay khi kích hoạt để chỉnh tâm ngắm trước khi khóa. Cường hóa tăng lên 18 quả và mở rộng vùng nổ.
- S3 lao tới có giáp. Bấm A ngay sau khi va trúng để bật lên bắn tiếp.
- R khi đủ 100 nộ để bắn đại pháo tối đa 15 hit.

## Thơm Giác Đấu
- Giữ A khi trúng để nối 6 nhịp, tổng 11 hit. A5 hất tung, A6 lướt xuyên.
- S1 (9 giây) lao chém. S2 (12 giây) bật lùi chém đôi. Bấm lại cùng nút khi vòng vàng sáng (nhịp 16–24 ở 60 Hz) để tăng sức mạnh và tích 1 Kiếm Ý. Có thể bấm sớm hoặc muộn trong khoảng nhịp 10–35 để dùng lần hai thường.
- Đoạn lao trở lại của S2 có thể né và phản kích từ sau lưng nếu bị đánh trước khi chém, trừ ulti.
- Đủ 3 điểm, S1 hoặc S2 kế tiếp giảm 30% hồi chiêu và cường hóa đoạn hai. Vẫn cần bấm lần hai.
- S3 (14 giây) điều hướng bằng cần hoặc phím mũi tên trong lúc xoay.
- R ở 100 nộ. Cú mở trúng mới nối 16 nhát và đòn kết thúc, đối thủ có thể dùng Thế Thân khi sẵn sàng.

Giao diện V42 • Nút lớn có icon riêng từng tướng để đánh thường, ba nút kỹ năng theo vòng cung, ulti phía trên. Nút » để lướt, vòng xoáy để Thế Thân. Bỏ nút nhảy cảm ứng, vẫn dùng Space trên máy tính. Góc trên phải để tạm dừng hoặc rời trận online. Cả hai cần cùng bản V42.

## V42
- Chuối có S1, S2, ulti. Giữ S2 khi đủ năng lượng để vận chiêu. Không có ô S3.
- Dâu dùng lướt và chiêu trên không. Có thể chuyển sang kỹ năng từ nhịp 6 của lướt. S3 lúc bay cho hạ xuống sớm. S1 và S2 khóa điểm ngắm khi bấm, không bám theo mục tiêu. Ulti đánh dọc làn đã ngắm khi tung chiêu.
- Viền xanh sáng báo kỹ năng sẵn sàng. Viền vàng động báo ulti sẵn sàng. Ổ khóa báo thiếu nộ. Bản V42 cần cài ở cả hai máy khi đấu trực tiếp.
