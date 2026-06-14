// 1. TÓM LẤY CÁC PHẦN TỬ TRÊN GIAO DIỆN
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

// 2. KHAI BÁO CÁC BIẾN LƯU TRỮ TRẠNG THÁI (STATE)
let startTime = 0;      // Thời điểm bắt đầu bấm nút (tính bằng mili-giây)
let elapsedTime = 0;    // Tổng thời gian đã trôi qua
let timerInterval;      // Biến dùng để chứa cái "đồng hồ chạy ngầm" (setInterval)
let lapCounter = 1;     // Bộ đếm số vòng (Lap 1, Lap 2...)

// 3. HÀM CHUYỂN ĐỔI SỐ THÔ THÀNH CHỮ (FORMAT THỜI GIAN)
// Máy tính tính bằng mili-giây (VD: 65432ms), mình phải dịch nó ra dạng 01:05:43
function timeToString(time) {
    // 1 giờ = 3,600,000 ms | 1 phút = 60,000 ms | 1 giây = 1000 ms
    
    // Tính phút: Chia cho 60000 và làm tròn xuống
    let m = Math.floor(time / 60000);
    // Tính giây: Lấy phần dư của phút, chia cho 1000 và làm tròn xuống
    let s = Math.floor((time % 60000) / 1000);
    // Tính mili-giây: Lấy phần dư của giây, chia cho 10 để ra 2 chữ số
    let ms = Math.floor((time % 1000) / 10);

    // Chèn thêm số '0' đằng trước nếu số chỉ có 1 chữ số (VD: '5' thành '05')
    let formattedM = m.toString().padStart(2, '0');
    let formattedS = s.toString().padStart(2, '0');
    let formattedMS = ms.toString().padStart(2, '0');

    // Cập nhật trực tiếp lên giao diện HTML
    minutesDisplay.textContent = formattedM;
    secondsDisplay.textContent = formattedS;
    millisecondsDisplay.textContent = formattedMS;
    
    // Trả về chuỗi thời gian hoàn chỉnh để dùng cho chức năng Lap (Lưu mốc)
    return `${formattedM}:${formattedS}:${formattedMS}`;
}

// 4. HÀM BẮT ĐẦU CHẠY ĐỒNG HỒ
function startTimer() {
    // Lưu lại thời điểm bắt đầu (trừ đi thời gian đã trôi qua nếu đang tạm dừng)
    startTime = Date.now() - elapsedTime;
    
    // Khóa lệnh: Cứ đúng 10 mili-giây thì chạy hàm update này 1 lần
    timerInterval = setInterval(function() {
        // Thời gian trôi qua = Thời gian hiện tại - Thời điểm bắt đầu
        elapsedTime = Date.now() - startTime;
        // Gọi hàm dịch số thành chữ để in lên màn hình
        timeToString(elapsedTime);
    }, 10); // 10ms = 1/100 giây

    // Đổi trạng thái các nút (Vô hiệu hóa nút Start, bật các nút khác)
    startBtn.disabled = true;
    startBtn.style.opacity = '0.5';
}

// 5. HÀM TẠM DỪNG ĐỒNG HỒ
function stopTimer() {
    // Tuyệt chiêu dừng thời gian: Hủy bỏ cái vòng lặp chạy ngầm
    clearInterval(timerInterval);
    
    // Bật lại nút Start
    startBtn.disabled = false;
    startBtn.style.opacity = '1';
}

// 6. HÀM ĐẶT LẠI (RESET) TỪ ĐẦU
function resetTimer() {
    // Dừng đồng hồ trước
    clearInterval(timerInterval);
    
    // Trả tất cả biến về số 0
    startTime = 0;
    elapsedTime = 0;
    lapCounter = 1;
    
    // In số 00:00:00 lên màn hình
    timeToString(0);
    
    // Xóa sạch danh sách các mốc thời gian (Laps)
    lapsList.innerHTML = '';

    // Bật lại nút Start
    startBtn.disabled = false;
    startBtn.style.opacity = '1';
}

// 7. HÀM LƯU MỐC THỜI GIAN (LAP)
function recordLap() {
    // Chỉ cho phép lưu mốc khi đồng hồ đang có thời gian (khác 0)
    if (elapsedTime > 0) {
        // Đúc thẻ li mới
        const li = document.createElement('li');
        li.className = 'lap-item';
        
        // Lấy chuỗi thời gian hiện tại từ hàm timeToString
        const currentTime = timeToString(elapsedTime);
        
        li.innerHTML = `
            <span class="lap-number">Lap ${lapCounter}</span>
            <span class="lap-time">${currentTime}</span>
        `;
        
        // Nhét thẻ li vào danh sách trên cùng (prepend thay vì appendChild)
        lapsList.prepend(li);
        
        lapCounter++; // Tăng số vòng lên 1
    }
}

// 8. LẮNG NGHE SỰ KIỆN CỦA CÁC NÚT BẤM
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', recordLap);
