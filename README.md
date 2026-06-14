# 📜 Giải thích logic Auto-Play/Pause khi cuộn trang

Trong dự án này, tính năng tự động phát (Play) và dừng (Pause) video khi người dùng cuộn trang được xử lý thông qua **Intersection Observer API**. 

## Cách thức hoạt động:

1. **Khởi tạo Observer (`VideoFeed.tsx`):**
   - Một `IntersectionObserver` được tạo ra để theo dõi vị trí của tất cả các thẻ `<video>` nằm trong danh sách cuộn.
   - Thuộc tính `threshold: 0.7` được thiết lập. Điều này có nghĩa là một video chỉ được xác định là "đang nằm trong tầm nhìn" (isIntersecting) khi nó xuất hiện ít nhất 70% diện tích trên màn hình.

2. **Xử lý logic Play/Pause:**
   - Trong callback của Observer, hệ thống sẽ kiểm tra từng thẻ video:
     - Nếu `entry.isIntersecting === true`: Cuộn tới đúng video -> Tự động gọi hàm `videoElement.play()`.
     - Nếu `entry.isIntersecting === false`: Video bị cuộn qua -> Tự động gọi hàm `videoElement.pause()`.
   - Một khối `catch()` được thêm vào hàm `play()` để chặn lỗi văng ra trong trường hợp trình duyệt có chính sách khắt khe về việc tự động phát video có tiếng (Auto-play policy).

3. **Đồng bộ với React State (`VideoPlayer.tsx`):**
   - Vì Intersection Observer can thiệp trực tiếp vào DOM (thẻ video), state `isPlaying` của React ban đầu sẽ không nhận biết được sự thay đổi này.
   - Để đồng bộ UI (ví dụ: ẩn/hiện nút Play ở giữa màn hình), các sự kiện `onPlay={() => setIsPlaying(true)}` và `onPause={() => setIsPlaying(false)}` đã được gắn trực tiếp vào thẻ `<video>`. Điều này đảm bảo State của React luôn nhất quán với trạng thái thực tế của DOM.