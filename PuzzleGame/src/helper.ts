export function formatTime(seconds: number): string {
  let tmp = seconds;
  const hours = Math.floor(tmp / 3600);
  tmp %= 3600;
  const mins = Math.floor(tmp / 60);
  const secs = tmp % 60;
  let res = "";
  if (hours > 0) res += hours + ":";
  res += ("0" + mins).slice(-2) + ":";
  res += ("0" + secs).slice(-2);
  return res;
}

export function shuffle(board: number[], movesCount: number): number[] {
  // Quy ước lưới 4 cột x 3 hàng = 12 ô
  const COLS = 4;
  const ROWS = 3;
  const MAIN_TILE = 11; // Khối chính dùng để di chuyển (hoặc đổi thành 0 tùy quy ước của bạn)
  // Tạo bản sao để không làm biến đổi mảng gốc (chuẩn React)
  const newBoard = [...board];
  let currentIndex = newBoard.indexOf(MAIN_TILE);
  let previousIndex = -1;

  for (let i = 0; i < movesCount; i++) {
    const row = Math.floor(currentIndex / COLS);
    const col = currentIndex % COLS;
    const validNeighbors: number[] = [];

    // Tìm các vị trí hợp lệ xung quanh khối chính (Trên, Dưới, Trái, Phải)
    if (row > 0) validNeighbors.push(currentIndex - COLS); // Lên
    if (row < ROWS - 1) validNeighbors.push(currentIndex + COLS); // Xuống
    if (col > 0) validNeighbors.push(currentIndex - 1); // Trái
    if (col < COLS - 1) validNeighbors.push(currentIndex + 1); // Phải

    // Loại bỏ bước vừa đi lùi lại ngay trước đó để trộn hiệu quả hơn
    const candidates = validNeighbors.filter((idx) => idx !== previousIndex);

    // Chọn ngẫu nhiên 1 hướng hợp lệ
    const nextIndex = candidates[Math.floor(Math.random() * candidates.length)];

    // Hoán đổi vị trí
    [newBoard[currentIndex], newBoard[nextIndex]] = [
      newBoard[nextIndex],
      newBoard[currentIndex],
    ];

    // Cập nhật lại vị trí hiện tại và vị trí cũ
    previousIndex = currentIndex;
    currentIndex = nextIndex;
  }

  return newBoard;
}
