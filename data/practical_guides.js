// Cẩm nang Thực hành, Giải 14 Bài tập Excel & Lời giải chi tiết 4 Đề thi mẫu (Tài liệu CNTT Cơ bản Bách Khoa 2025)
window.PRACTICAL_DATA = {
  mockExams: [
    {
      id: "de-1",
      excelFile: "excel_mau/De1.xlsx",
      title: "Đề thi mẫu số 1",
      time: "100 phút (Windows & PP: 30p | Word: 30p | Excel: 40p)",
      topic: "Thống kê Tài khoản Định danh Điện tử (VNeID)",
      pages: [75, 76, 77],
      answerTable: {
        note: "Bảng đáp số mẫu Phần III Excel – Đề 1 (để bạn tự dò kết quả sau khi gõ công thức, tính theo năm 2026) • Tổng Bảng 2: Công an phường = 4 | Công an quận = 2 | Tổ dân phố = 2",
        headers: ["Dòng", "Mã ĐK (B)", "Nơi tiếp nhận (C)", "Tên CV (D)", "Ngày ĐK (E)", "Ngày trả KQ (F)", "Thứ (G)"],
        rows: [
          ["4", "TT2408TDP", "Tổ dân phố", "Tổ chức tiệc", "24/08/2026", "25/08/2026", "Thứ 3"],
          ["5", "MT2108CAP", "Công an phường", "Mất trộm", "21/08/2026", "28/08/2026", "Thứ 6"],
          ["6", "TT2608CAP", "Công an phường", "Tổ chức tiệc", "26/08/2026", "27/08/2026", "Thứ 5"],
          ["7", "HS2708CAQ", "Công an quận", "Làm hồ sơ", "27/08/2026", "30/08/2026", "Chủ nhật"],
          ["8", "HS2608CAP", "Công an phường", "Làm hồ sơ", "26/08/2026", "29/08/2026", "Thứ 7"],
          ["9", "TT2007TDP", "Tổ dân phố", "Tổ chức tiệc", "20/07/2026", "21/07/2026", "Thứ 3"],
          ["10", "HS1708CAP", "Công an phường", "Làm hồ sơ", "17/08/2026", "20/08/2026", "Thứ 5"],
          ["11", "MT2608CAQ", "Công an quận", "Mất trộm", "26/08/2026", "02/09/2026", "Thứ 4"]
        ]
      },
      images: [
        { src: "assets/exams/de1_p1.webp", caption: "Trang 75: Phần I - Windows & PowerPoint" },
        { src: "assets/exams/de1_p2.webp", caption: "Trang 76: Phần II - Microsoft Word" },
        { src: "assets/exams/de1_p3.webp", caption: "Trang 77: Phần III - Microsoft Excel" }
      ],
      sections: [
        {
          part: "Phần I: Windows & PowerPoint (30 phút - 10 điểm)",
          items: [
            {
              title: "Câu 1: Hệ điều hành Windows (4 điểm)",
              steps: [
                "**1.1. Tạo cây thư mục:** Mở ổ đĩa làm bài, tạo thư mục gốc `SBD-HoTenThiSinh` (ví dụ `01-NguyenVanA`). Bên trong tạo 3 thư mục con: `CCCD`, `CCCD gan chip`, `CMND`. Mở `CCCD gan chip` tạo `Dinh danh dien tu`, vào tiếp bên trong tạo `Muc 1` và `Muc 2`.",
                "**1.2. Tìm kiếm tập tin `.txt` dưới 100KB:** Mở This PC → chọn ổ `C:` → gõ vào ô Search góc trên bên phải cú pháp chuẩn: `*.txt size:<100KB` rồi nhấn `Enter`. Chọn 1 file `.txt` bất kỳ tìm được → `Ctrl + C` → dán (`Ctrl + V`) vào thư mục `CCCD`.",
                "**1.3. Nén thư mục thành file `.zip`:** Nhấn chuột phải vào thư mục `CCCD gan chip` → chọn **Send to → Compressed (zipped) folder** (hoặc dùng 7-Zip/WinRAR chọn định dạng **ZIP**). Đổi tên thành `Cau1.3.zip`, sau đó cắt (`Ctrl + X`) và dán vào trong thư mục `CCCD`.",
                "**1.4. Tạo Shortcut khởi động Notepad:** Mở thư mục `CCCD` → Nhấn chuột phải vào vùng trống → **New → Shortcut** → Tại ô *Type the location of the item*, gõ `notepad.exe` → **Next** → Đặt tên `Cau1.4` → **Finish**."
              ]
            },
            {
              title: "Câu 2: Microsoft PowerPoint (6 điểm)",
              steps: [
                "**2.1. Thiết lập Theme & Khổ Slide (4đ):** Mở PowerPoint → thẻ **Design** → chọn mẫu **Savon** (nếu máy không có tên Savon, chọn mẫu khung viền hoa lá tương tự). Vẫn ở thẻ **Design → Slide Size → Standard (4:3)**. Lưu ngay file vào thư mục `SBD-HoTenThiSinh` với tên là `SBD.pptx`.",
                "**Soạn 2 Slide:** Slide 1 nhập ngày `27/08/2023` và tiêu đề `THỐNG KÊ TÀI KHOẢN ĐỊNH DANH ĐIỆN TỬ`. Slide 2 vào **Insert → Chart → Column → Clustered Column**, nhập bảng Excel gồm 1 dòng thể loại và 2 cột dữ liệu: `Đã tiếp nhận` (`30.4`) và `Đã kích hoạt` (`10.7`). Bấm dấu `+` cạnh biểu đồ → tích **Axis Titles** (gõ `Triệu` cho trục dọc) và **Data Labels** (hiện số 30.4, 10.7 trên đầu cột). Tô cột 1 màu vàng, cột 2 màu xanh lá.",
                "**2.2. Hiệu ứng chuyển trang Slide 1 (1đ):** Chọn Slide 1 → thẻ **Transitions** → chọn **Wipe** → bấm **Effect Options** chọn **From Top** (từ trên xuống).",
                "**2.3. Hiệu ứng tự động xuất hiện từng thành phần biểu đồ ở Slide 2 (1đ):** Chọn biểu đồ ở Slide 2 → thẻ **Animations** → chọn một hiệu ứng màu xanh lá (ví dụ **Appear** hoặc **Wipe**) → bấm **Effect Options** → chọn **By Series** (hoặc *By Category*). Mở **Animation Pane**, chọn tất cả hiệu ứng của biểu đồ và chỉnh mục **Start** trên thanh Ribbon thành **After Previous** để biểu đồ tự chạy nối tiếp."
              ]
            }
          ]
        },
        {
          part: "Phần II: Microsoft Word (30 phút - 10 điểm)",
          items: [
            {
              title: "Thiết lập trang giấy & Trình bày văn bản mẫu",
              steps: [
                "**Bước 1 – Khổ giấy & Lề (1đ):** Vào thẻ **Layout (Page Layout)** → **Size: A4**, **Orientation: Portrait** (thẳng đứng), **Margins: Narrow** (1.27 cm mỗi cạnh). Lưu file vào `SBD-HoTenThiSinh` với tên `SBD.docx`. *Mẹo: Nhập hết văn bản thô trước rồi mới định dạng để không bị nhảy cột!*",
                "**Bước 2 – Tiêu đề nghệ thuật:** Vào **Insert → Shapes → 5-Point Star** vẽ ngôi sao bên trái (tô màu vàng, viền xanh đen). Vào **Insert → WordArt** gõ `Tài khoản định danh điện tử`, vào **Shape Format → Text Effects → Reflection** chọn kiểu phản chiếu bóng đổ xuống dưới.",
                "**Bước 3 – Danh sách Bullets:** Gõ `Là tập hợp gồm:` (`Ctrl + U` gạch chân). Hai dòng tiếp theo vào **Home → Bullets** chọn dấu mũi tên `➢`, in nghiêng (`Ctrl + I`).",
                "**Bước 4 – Chia 3 cột + Drop Cap + Khung viền:** Bôi đen phần nội dung giữa (chừa lại dòng trống cuối trang trước khi bôi đen!) → **Layout → Columns → More Columns → Three**, tích **Line between** để có đường kẻ dọc. Đầu cột 1 vào **Insert → Drop Cap → Dropped** (chữ `T` rơi 3 hoặc 2 dòng). Cột giữa chèn hình điện thoại VNeID (chỉnh **Wrap Text: In Line with Text** hoặc **Square**). Cột 3 bôi đen văn bản vào **Home → Borders → Outside Borders** tạo khung chữ nhật bao quanh.",
                "**Bước 5 – Bảng (Table) kết hợp Tab chấm chấm & SmartArt:** Chia khu vực cuối hoặc dùng Table/Shape đặt cạnh nhau:\n  • **Bảng bên trái:** Tạo bảng 2 dòng × 1 cột (hoặc 3 dòng). Dòng 1 gõ `THỜI HẠN SỬ DỤNG` tô nền vàng. Dòng dưới đặt **Right Tab** sát lề phải của ô có **Leader kiểu 2 (`......`)**; trong bảng nhớ nhấn **`Ctrl + Tab`** để nhảy Tab! Ký hiệu `➔` chèn từ **Insert → Symbol → Font Wingdings** (mã 232).\n  • **SmartArt bên phải:** Vào **Insert → SmartArt → Relationship → Nested Target** (hoặc **Basic Pie** kết hợp bảng), nhập 3 mục `Thời hạn`, `Mức độ`, `Lý do` và đổi bộ màu **Change Colors** sang vàng - xanh lá - xanh dương."
              ]
            }
          ]
        },
        {
          part: "Phần III: Microsoft Excel (40 phút - 10 điểm)",
          items: [
            {
              title: "Công thức giải chi tiết từng câu (Giả sử dữ liệu Bảng 1 từ dòng 4 đến dòng 11)",
              steps: [
                "**Giả định tọa độ chuẩn:** Bảng (1) có tiêu đề ở dòng 3, dữ liệu từ dòng `4` đến `11` (`A4`: STT, `B4`: Mã ĐK như `TT2408TDP`, `C4`: Nơi tiếp nhận, `D4`: Tên CV, `E4`: Ngày đăng ký, `F4`: Ngày trả KQ, `G4`: Thứ). Bảng (2) *DS Nơi tiếp nhận* đặt tại `$A$14:$C$17` (dữ liệu từ dòng 15–17: cột A là Mã, cột B là Nơi tiếp nhận, cột C là Tổng số hồ sơ). Bảng (3) *DS công việc* đặt tại `$E$14:$H$16` (dòng 15 là Tên CV `F15:H15`, dòng 16 là Ngày giải quyết `F16:H16`).",
                "**Câu 2a – Nơi tiếp nhận (1.5đ):** Lấy 3 ký tự cuối của Mã ĐK (`RIGHT(B4,3)`) dò dọc trong Bảng (2):\n` =VLOOKUP(RIGHT(B4,3), $A$15:$B$17, 2, 0) `",
                "**Câu 2b – Tên CV (1đ):** Xét 2 ký tự đầu của Mã ĐK (`LEFT(B4,2)`):\n` =IF(LEFT(B4,2)=\"MT\", \"Mất trộm\", IF(LEFT(B4,2)=\"HS\", \"Làm hồ sơ\", \"Tổ chức tiệc\")) `",
                "**Câu 2c – Ngày đăng ký (1.5đ):** Ghép thành kiểu ngày chuẩn bằng hàm `DATE(năm, tháng, ngày)` với năm hiện tại là `YEAR(TODAY())`, tháng là ký tự 5–6, ngày là ký tự 3–4:\n` =DATE(YEAR(TODAY()), MID(B4,5,2), MID(B4,3,2)) `\n*(Sau đó chọn cột Ngày đăng ký → `Ctrl + 1` → Custom → gõ `dd/mm/yyyy`)*.",
                "**Câu 2d – Ngày trả KQ (1đ):** Cộng Ngày đăng ký với Ngày giải quyết (tra **ngang** bằng `HLOOKUP` trên Bảng 3 theo Tên CV ở `D4`):\n` =E4 + HLOOKUP(D4, $F$15:$H$16, 2, 0) `",
                "**Câu 2e – Thứ (1đ):** Dùng hàm `WEEKDAY(ngày, 1)` trả về `1` (Chủ nhật) đến `7` (Thứ 7):\n` =IF(WEEKDAY(F4)=1, \"Chủ nhật\", \"Thứ \" & WEEKDAY(F4)) `\n*(Lưu ý: Đề ghi 'dựa vào Ngày giải quyết' do gõ nhầm tên cột 'Ngày trả KQ' F4 — vì số 7, 3, 1 ngày không phải là một mốc ngày trong lịch để tìm Thứ. Bạn tham chiếu vào ô Ngày trả KQ `F4` là hợp lý nhất!)*",
                "**Câu 2f – Tổng số lượng hồ sơ tại Bảng 2 (1đ):** Tại ô `C15` (cạnh chữ `Công an phường` ở `B15`), đếm số lần xuất hiện trên cột Nơi tiếp nhận của Bảng (1):\n` =COUNTIF($C$4:$C$11, B15) `",
                "**Câu 3 – Sắp xếp bảng 1 (0.5đ):** Quét chọn bảng (1) từ dòng tiêu đề `A3:G11` → thẻ **Data → Sort**:\n  • Dòng 1: Sort by **Nơi tiếp nhận**, Order **A to Z**.\n  • Bấm **Add Level** → Then by **Ngày đăng ký**, Order **Newest to Oldest** (từ mới → cũ).",
                "**Câu 4 – Vẽ biểu đồ ngang Bar (0.5đ):** Quét chọn 2 cột `Nơi tiếp nhận` và `Tổng số lượng hồ sơ` trong Bảng (2) (`B14:C17`) → thẻ **Insert → Recommended Charts / Bar → 2-D Clustered Bar** → đặt tiêu đề biểu đồ rõ ràng."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "de-2",
      excelFile: "excel_mau/De2.xlsx",
      title: "Đề thi mẫu số 2",
      time: "100 phút (Windows & PP: 30p | Word: 30p | Excel: 30p)",
      topic: "Các giai đoạn giãn cách / Back to School & Danh sách học sinh",
      pages: [78, 79, 80],
      answerTable: {
        note: "Bảng đáp số mẫu Phần III Excel – Đề 2 (tính theo năm 2026) • Thống kê Bảng 2: Yếu = 1 | Trung bình = 3 | Khá = 2 | Giỏi = 2",
        headers: ["Dòng", "Mã HS (B)", "Khối (C)", "Lớp (D)", "Ngày sinh (E)", "Tuổi (F)", "Giới tính (G)", "Điểm (H)", "Học lực (I)", "Ghi chú (J)"],
        rows: [
          ["4", "D2M0326", "2", "Lớp 2D", "26/03/2018", "7", "Nam", "6.5", "Trung bình", ""],
          ["5", "B1M1001", "1", "Lớp 1B", "01/10/2019", "6", "Nam", "9.7", "Giỏi", "X"],
          ["6", "B2F1229", "2", "Lớp 2B", "29/12/2018", "7", "Nữ", "5.7", "Trung bình", ""],
          ["7", "E3M0618", "3", "Lớp 3E", "18/06/2017", "8", "Nam", "4.6", "Yếu", ""],
          ["8", "A1F0510", "1", "Lớp 1A", "10/05/2019", "6", "Nữ", "8.8", "Khá", ""],
          ["9", "C3F0708", "3", "Lớp 3C", "08/07/2017", "8", "Nữ", "6.3", "Trung bình", ""],
          ["10", "E2F0416", "2", "Lớp 2E", "16/04/2018", "7", "Nữ", "8.9", "Khá", ""],
          ["11", "B2M0110", "2", "Lớp 2B", "10/01/2018", "7", "Nam", "9.2", "Giỏi", "X"]
        ]
      },
      images: [
        { src: "assets/exams/de2_p1.webp", caption: "Trang 78: Phần I - Windows & PowerPoint" },
        { src: "assets/exams/de2_p2.webp", caption: "Trang 79: Phần II - Microsoft Word" },
        { src: "assets/exams/de2_p3.webp", caption: "Trang 80: Phần III - Microsoft Excel" }
      ],
      sections: [
        {
          part: "Phần I: Windows & PowerPoint (30 phút - 10 điểm)",
          items: [
            {
              title: "Câu 1: Hệ điều hành Windows (4 điểm)",
              steps: [
                "**1.1. Tạo cây thư mục trên ổ D:** Tạo `SBD-HoTenThiSinh`, bên trong gồm `THCS`, `THPT`, `Tieu hoc`. Trong `Tieu hoc` tạo `Lop thuong` và `Lop tieng anh`. Trong `Lop tieng anh` tạo `Chuyen de` và `Tang cuong`.",
                "**1.2. Chụp ảnh màn hình Desktop lưu thành `Cau1.2.jpg`:** Thu nhỏ các cửa sổ để thấy màn hình Desktop (`Windows + D`), nhấn phím `Print Screen` (hoặc mở **Snipping Tool** chọn *Full-screen Snip*), mở **Paint** nhấn `Ctrl + V` → **File → Save As → JPEG picture** → lưu vào thư mục `THCS` với tên `Cau1.2.jpg`.",
                "**1.3. Tìm tập tin `.ICO`:** Mở ổ `C:` trên File Explorer, gõ vào ô tìm kiếm: `*.ico` → sao chép 1 file tìm được dán vào thư mục `THCS`.",
                "**1.4. Di chuyển thư mục:** Vào `Tieu hoc`, chọn thư mục `Lop thuong` → nhấn **`Ctrl + X`** (Cut) → mở thư mục `THCS` nhấn **`Ctrl + V`** (Paste)."
              ]
            },
            {
              title: "Câu 2: Microsoft PowerPoint (6 điểm)",
              steps: [
                "**2.1. Chọn Theme Gallery & tạo 2 Slide (4đ):** Vào **Design** chọn mẫu **Gallery** (nền sàn gỗ/tường sáng). Vào **Insert → Header & Footer** tích **Slide number** và **Footer** gõ `SBD-Họ tên thí sinh` → **Apply to All**.\n  • **Slide 1:** Dùng **WordArt** gõ `CÁC GIAI ĐOẠN GIÃN CÁCH TẠI TPHCM` → vào **Shape Format → Text Effects → Transform → Circle** để uốn chữ thành vòng tròn hoàn chỉnh; vẽ ngôi sao 5 cánh màu vàng ở tâm vòng tròn.\n  • **Slide 2:** Vào **Insert → SmartArt → List → Vertical Chevron List** (hoặc *Grouped List*), nhập 3 mốc `1`, `2`, `3` cùng thời gian tương ứng. Lưu file tên `SBD.pptx` vào `SBD-HoTenThiSinh`.",
                "**2.2. Hiệu ứng chuyển trang 5 giây (1đ):** Chọn cả 2 slide → thẻ **Transitions** → chọn **Push** → tại ô **Duration** nhập `05.00` (5 giây).",
                "**2.3. Hiệu ứng xuất hiện & tự biến mất sau 5 giây cho SmartArt (1đ):** Tại Slide 2, chọn khung SmartArt:\n  1) Thẻ **Animations** → chọn 1 hiệu ứng **Entrance** (màu xanh lá, ví dụ *Fade* hoặc *Fly In*).\n  2) Nhấn nút **`Add Animation`** (TUYỆT ĐỐI không chọn đè ở khung ngoài!) → chọn tiếp 1 hiệu ứng **Exit** (màu đỏ, ví dụ *Disappear* hoặc *Fade*).\n  3) Mở **Animation Pane**, bấm vào dòng hiệu ứng màu đỏ (Exit) → chỉnh **Start: After Previous** và **Delay: `05.00`** (tự động biến mất sau 5 giây)."
              ]
            }
          ]
        },
        {
          part: "Phần II: Microsoft Word (30 phút - 10 điểm)",
          items: [
            {
              title: "Trình bày trang Back to School & Biểu đồ tròn",
              steps: [
                "**Khổ giấy & Lề (1đ):** **Layout → Size: A4**, **Orientation: Portrait**, **Margins: Narrow**. Lưu file tên `SBD.docx`.",
                "**Phần đầu (2 cột không đều hoặc Bảng ẩn viền / Text Box):** Bên trái dùng **WordArt** 2 dòng `BACK` và `TO SCHOOL` màu cam viền nổi. Bên phải tạo đoạn văn tô nền xám xanh (**Home → Shading**), kẻ viền trên & dưới đậm (**Borders and Shading**).",
                "**Phần giữa:** Chia cột hoặc dùng khung Shape góc bo tròn (**Rounded Rectangle**) ở bên phải:\n  • Bên trái: Đoạn văn có chữ **`T`** làm **Drop Cap** rơi 3 dòng, hình ảnh *Ready for School* chọn **Wrap Text: Square** nằm bên phải đoạn văn, bên dưới có 2 dòng Bullet `➢` in đậm + gạch chân cụm đầu.\n  • Bên phải: Vẽ **Rounded Rectangle** nền xám nhạt, trên cùng gõ dãy ký hiệu quyển sách mở `` & điện thoại `` từ font **Wingdings**; bên trong chèn bảng 1 ô viền đôi màu đỏ (**Borders → Double line**, màu đỏ), tiêu đề tô nền vàng, các dòng quận dùng **Right Tab có dấu chấm `....`** (`Ctrl + Tab` trong bảng).",
                "**Phần cuối – Biểu đồ tròn (Pie Chart):** Vào **Insert → Chart → Pie → 2-D Pie**. Nhập bảng số liệu Excel gồm 3 dòng: `Nhiễm` (`72%`), `Nặng` (`27%`), `Tử vong` (`1%`). Đặt tiêu đề `Covid-19 tại Việt Nam`. Bấm dấu `+` → tích **Data Labels → More Options** → tích cả **Category Name** và **Percentage** + chọn **Callout** để hiển thị khung chú thích giống hệt đề mẫu!"
              ]
            }
          ]
        },
        {
          part: "Phần III: Microsoft Excel (30 phút - 10 điểm)",
          items: [
            {
              title: "Công thức giải chi tiết Đề 2 (Giả sử Bảng 1 dữ liệu từ dòng 4 đến 11, Bảng 2 ngang tại $C$14:$G$17)",
              steps: [
                "**Cấu trúc Mã HS (ví dụ `D2M0326`):** Ký tự 1 (`D`) + Ký tự 2 là Khối (`2`) + Ký tự 3 là Giới tính (`M`/`F`) + Ký tự 4-5 là Tháng sinh (`03`) + 2 ký tự cuối là Ngày sinh (`26`). *Bảng xếp loại (2)* xếp **theo hàng ngang**: Dòng 15 là Điểm mốc (`0 | 5 | 7 | 9` tại `D15:G15`), Dòng 16 là Xếp loại (`Yếu | Trung bình | Khá | Giỏi` tại `D16:G16`), Dòng 17 là `Số lượng HS` (`D17:G17`).",
                "**2a) Khối (1đ):** Lấy ký tự thứ 2 và **nhân 1 (hoặc dùng `VALUE`) để chuyển thành kiểu số** (để câu c cộng được và chuẩn dữ liệu số):\n` =VALUE(MID(B4, 2, 1)) `",
                "**2b) Lớp (1đ):** Ghép chuỗi `Khối + Ký tự đầu của Mã HS` (ví dụ `D2M0326` → `2D`):\n` =C4 & LEFT(B4, 1) `",
                "**2c) Tuổi (0.5đ):** `= 5 + C4` (tức `5 + Khối`).",
                "**2d) Ngày sinh (1đ):** Năm = `Năm hiện tại - 1 - Tuổi`, Tháng = ký tự 4–5, Ngày = 2 ký tự cuối:\n` =DATE(YEAR(TODAY()) - 1 - F4, MID(B4,4,2), RIGHT(B4,2)) `\n*(Định dạng cột Ngày sinh dạng `dd/mm/yyyy`)*. ",
                "**2e) Giới tính (1đ):** Ký tự thứ 3 là `M` thì `Nam`, ngược lại `Nữ`:\n` =IF(MID(B4,3,1)=\"M\", \"Nam\", \"Nữ\") `",
                "**2f) Học lực (1đ):** Dựa vào Điểm HK I (ô `H4`) tra **ngang gần đúng (tham số cuối là `1`)** trong Bảng (2):\n` =HLOOKUP(H4, $D$15:$G$16, 2, 1) `\n*(Giải thích cực quan trọng: Vì điểm là số lẻ như `6.5`, `8.8` dò vào các mốc `0, 5, 7, 9` đã xếp tăng dần nên bắt buộc dùng cách dò `1` / `TRUE`!)*",
                "**2g) Ghi chú (0.5đ):** Ghi dấu `\"X\"` với học sinh đạt loại Giỏi, ngược lại để trống:\n` =IF(I4=\"Giỏi\", \"X\", \"\") `",
                "**2h) Số lượng HS tại Bảng 2 (1đ):** Tại ô `D17` (dưới chữ `Yếu` ở `D16`), kéo ngang sang `G17`:\n` =COUNTIF($I$4:$I$11, D16) `",
                "**Câu 3 – Sắp xếp (0.5đ):** Quét Bảng (1) → **Data → Sort**: Level 1 chọn **Giới tính** (`A to Z`), Add Level chọn **Điểm HK I** (`Largest to Smallest` - từ Lớn → bé).",
                "**Câu 4 – Định dạng cột Lớp có chữ \"Lớp \" phía trước (0.5đ):** Bôi đen vùng dữ liệu cột Lớp (`D4:D11`) → nhấn `Ctrl + 1` (Format Cells) → **Custom** → tại ô Type gõ: `\"Lớp \"@` → OK (vừa hiện `Lớp 2D` vừa giữ nguyên giá trị gốc).",
                "**Câu 5 – Biểu đồ tròn Pie (0.5đ):** Quét dòng `Xếp loại` và dòng `Số lượng HS` của Bảng (2) (`C16:G17`) → **Insert → Pie → 2-D Pie**."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "de-3",
      excelFile: "excel_mau/De3.xlsx",
      title: "Đề thi mẫu số 3",
      time: "100 phút (Windows & PP: 30p | Word: 30p | Excel: 40p)",
      topic: "Tình hình Doanh thu / Hiện tượng Bom hàng & Thực phẩm nhập khẩu",
      pages: [81, 82, 83],
      answerTable: {
        note: "Bảng đáp số mẫu Phần III Excel – Đề 3 • Thống kê Bảng 3: Bánh quy bơ = 30 | Kẹo Chocolate = 20 | Rượu vang = 22",
        headers: ["Mã số (A)", "Tên hàng (B)", "Tên nước (C)", "SL (D)", "Đơn giá (E)", "Trị giá (F)", "Giảm giá (G)", "Ngày (H)", "Khuyến mãi (I)"],
        rows: [
          ["1BCGER10", "Bánh Chocolate", "Đức", "10", "8", "1,960,000", "0", "14", ""],
          ["2BQMLA20", "Bánh quy bơ", "Malaysia", "20", "9", "1,800,000", "0", "21", ""],
          ["2RVFRA5", "Rượu vang", "Pháp", "5", "12", "1,470,000", "0", "5", ""],
          ["1NKUSA15", "Nho khô", "Mỹ", "15", "5", "1,537,500", "0", "11", "Tặng trà Lipton"],
          ["1KCUSA20", "Kẹo Chocolate", "Mỹ", "20", "6", "2,460,000", "0", "30", ""],
          ["2BCFRA30", "Bánh Chocolate", "Pháp", "30", "10", "7,350,000", "0", "28", ""],
          ["1NKFRA10", "Nho khô", "Pháp", "10", "5", "1,225,000", "0", "10", ""],
          ["1RVFRA12", "Rượu vang", "Pháp", "12", "14", "4,116,000", "205,800", "5", ""],
          ["1BQMLA10", "Bánh quy bơ", "Malaysia", "10", "7", "700,000", "0", "24", ""],
          ["2RVGER5", "Rượu vang", "Đức", "5", "12", "1,470,000", "0", "27", ""]
        ]
      },
      images: [
        { src: "assets/exams/de3_p1.webp", caption: "Trang 81: Phần I - Windows & PowerPoint" },
        { src: "assets/exams/de3_p2.webp", caption: "Trang 82: Phần II - Microsoft Word" },
        { src: "assets/exams/de3_p3.webp", caption: "Trang 83: Phần III - Microsoft Excel" }
      ],
      sections: [
        {
          part: "Phần I: Windows & PowerPoint (30 phút - 10 điểm)",
          items: [
            {
              title: "Câu 1: Hệ điều hành Windows (4 điểm)",
              steps: [
                "**1.1. Tạo cây thư mục trên ổ D:** `SBD-HoTenThiSinh` → `kinh doanh` → gồm 2 nhánh: `Online` (`Lazada`, `Sendo`, `Shopee`) và `Truyen thong` (`Dien may xanh`, `TGDD`).",
                "**1.2. Tạo Shortcut Snipping Tool tên `Cau1.2`:** Mở thư mục `kinh doanh` → Chuột phải → **New → Shortcut** → gõ `snippingtool.exe` → Next → đặt tên `Cau1.2` → Finish.",
                "**1.3. Tìm file `.txt` kích thước `< 5KB`:** Trên ổ `C:`, gõ vào ô tìm kiếm: `*.txt size:<5KB` → copy 1 file tìm được vào thư mục `kinh doanh`.",
                "**1.4. Chụp cửa sổ tìm kiếm lưu `Cau1.4.png`:** Bấm chuột vào cửa sổ File Explorer đang hiện kết quả tìm kiếm câu 1.3 → nhấn **`Alt + Print Screen`** (chỉ chụp đúng cửa sổ hiện hành!) → mở **Paint** nhấn `Ctrl + V` → **Save As → PNG picture** → lưu vào `kinh doanh` với tên `Cau1.4.png`."
              ]
            },
            {
              title: "Câu 2: Microsoft PowerPoint (6 điểm)",
              steps: [
                "**2.1. Mẫu Retrospect & 2 Slide (4đ):** Thẻ **Design** chọn Theme **Retrospect** (thanh cam dưới đáy).\n  • **Slide 1:** Tiêu đề `TÌNH HÌNH DOANH THU TRONG NĂM`, phụ đề `SBD – HỌ TÊN THÍ SINH`, chèn hình trăng khuyết (**Insert → Shapes → Moon**) màu vàng cam.\n  • **Slide 2:** Chèn biểu đồ cột (**Clustered Column**) chỉ có 1 chuỗi dữ liệu: `Quý I` (`2356`), `Quý II` (`1258`), `Quý III` (`2017`), `Quý IV` (`2579`). Bật **Data Labels** để hiện số trên đỉnh cột, xóa Legend không cần thiết.",
                "**2.2. Hiệu ứng chuyển slide Push hướng khác nhau (1đ):** Slide 1 vào **Transitions → Push → Effect Options: From Bottom**; Slide 2 chọn **Push → Effect Options: From Left** (hoặc *From Right*).",
                "**2.3. Hiệu ứng nhấn mạnh (Emphasis) cho từng cột biểu đồ (1đ):** Tại Slide 2 chọn biểu đồ → thẻ **Animations** → chọn một hiệu ứng nhóm **Emphasis (màu vàng)** như *Pulse*, *Grow/Shrink* hoặc *Teeter* → vào **Effect Options** chọn **By Category** để từng cột Quý I, II, III, IV lần lượt nhấn mạnh."
              ]
            }
          ]
        },
        {
          part: "Phần II: Microsoft Word (30 phút - 10 điểm)",
          items: [
            {
              title: "Trình bày trang A4 Nằm ngang (Landscape) - Chủ đề Bom hàng",
              steps: [
                "**Khổ giấy & Lề (1đ):** **Layout → Size: A4**, **Orientation: Landscape (nằm ngang)**, **Margins: Narrow**. Lưu file tên `SBD.docx`.",
                "**Dải tiêu đề dọc bên trái:** Dùng **Text Box** (hoặc cột đầu của Table) tô nền xanh xám nhạt, gõ `SBD – HỌ TÊN THÍ SINH`, vào **Shape Format → Text Direction → Rotate all text 270°** để chữ xoay dọc từ dưới lên.",
                "**Khối nội dung trên:** Bên trái gồm khung **Rounded Rectangle** nền vàng viền đứt nét (**Shape Outline → Dashes**) và đoạn văn có chữ **WordArt** `BOM HÀNG` xoay dọc 270° đặt cạnh đoạn chữ (hoặc chia 2 ô bảng ẩn viền).",
                "**Khối giữa:** Bên trái gõ danh sách `1) 2) 3)` kèm hình quả bom (**Wrap Text: Square**) và tiêu đề có ký hiệu `✪` (Wingdings). Bên phải chèn **SmartArt** dạng tiến trình/danh sách (hoặc vẽ 4 hình chữ nhật đứng nối với các vòng tròn bằng đường thẳng) gồm 4 bước khắc phục bom hàng.",
                "**Khối bên phải / dưới cùng:** Bảng hoặc khung có thanh tiêu đề nền vàng `Các tin cùng chuyên mục | Ngày đăng` kèm ký hiệu kéo cắt `✂` (Wingdings mã 34), bên dưới là 4 dòng Bullet `✓` sử dụng **Right Tab có Leader dấu chấm `.....`** nối sang cột ngày tháng."
              ]
            }
          ]
        },
        {
          part: "Phần III: Microsoft Excel (40 phút - 10 điểm)",
          items: [
            {
              title: "Công thức giải chi tiết Đề 3 (Đề có câu Đơn giá 1 / Đơn giá 2 rất hay ra thi!)",
              steps: [
                "**Phân tích Mã số (ví dụ `1BCGER10` tại ô `A3`):** Ký tự 1 (`1` hoặc `2`) là Loại hàng; Ký tự 2–3 (`BC`) là Mã hàng; Ký tự 4–6 (`GER`) là Mã nước; Từ ký tự 7 trở về sau (`10`) là Số lượng.\n*Giả sử:* Dữ liệu chính từ dòng `3` đến `12` (`A3`: Mã số, `B3`: Tên hàng, `C3`: Tên nước, `D3`: Số lượng, `E3`: Đơn giá, `F3`: Trị giá, `G3`: Giảm giá, `H3`: Ngày bán - đề nhập số `14, 21, 5, 11...` hoặc ngày tháng 1, `I3`: Khuyến mãi). **Bảng 1** ngang tại `$B$15:$F$18` (Dòng 15: Mã hàng, Dòng 16: Sản phẩm, Dòng 17: Đơn giá 1, Dòng 18: Đơn giá 2). **Bảng 2** dọc tại `$A$21:$C$24`. **Bảng 3** thống kê tại `$H$16:$I$18`.",
                "**2. Tên hàng (1đ):** Tra **ngang** 2 ký tự `MID(A3,2,2)` trong Bảng 1, lấy dòng 2:\n` =HLOOKUP(MID(A3,2,2), $B$15:$F$18, 2, 0) `",
                "**3. Tên nước (1đ):** Tra **dọc** 3 ký tự `MID(A3,4,3)` trong Bảng 2, lấy cột 2:\n` =VLOOKUP(MID(A3,4,3), $A$21:$C$24, 2, 0) `",
                "**4. Số lượng (1đ):** Lấy từ ký tự thứ 7 trở đi (dùng độ dài `LEN(A3)-6` hoặc số lớn như `10`) và bọc **`VALUE(...)`** để đổi chuỗi thành số:\n` =VALUE(MID(A3, 7, LEN(A3)-6)) `",
                "**5. Đơn giá (1.5đ) – Mẹo ăn điểm tuyệt đối:** Ký tự đầu là `\"1\"` thì lấy dòng 3 (Đơn giá 1), ngược lại lấy dòng 4 (Đơn giá 2) trong hàm `HLOOKUP`:\n` =HLOOKUP(MID(A3,2,2), $B$15:$F$18, IF(LEFT(A3,1)=\"1\", 3, 4), 0) `",
                "**6. Trị giá (1đ):** `Số lượng * Đơn giá * Tỷ giá` (Tỷ giá tra cột 3 của Bảng 2):\n` =D3 * E3 * VLOOKUP(MID(A3,4,3), $A$21:$C$24, 3, 0) `",
                "**7. Giảm giá (1đ):** Nếu sản phẩm là `\"Rượu vang\"` **VÀ** Số lượng `>= 10` thì giảm `5% * Trị giá`, ngược lại bằng `0`:\n` =IF(AND(B3=\"Rượu vang\", D3>=10), 5% * F3, 0) `",
                "**8. Khuyến mãi (1đ):** Nếu sản phẩm là `\"Nho khô\"` và bán trong ngày 11/01 (cột Ngày bán `H3=11`, hoặc `DAY(H3)=11` nếu bạn nhập kiểu Date `11/01/2023`) thì ghi `\"Tặng trà Lipton\"`, ngược lại để trống:\n` =IF(AND(B3=\"Nho khô\", H3=11), \"Tặng trà Lipton\", \"\") `",
                "**9. Lập Bảng 3 – Tổng số lượng từng mặt hàng (0.5đ):** Tại ô `I16` (cạnh chữ `Bánh quy bơ` ở `H16`), dùng **`SUMIF`** tính tổng cột Số lượng theo cột Tên hàng:\n` =SUMIF($B$3:$B$12, H16, $D$3:$D$12) `",
                "**10. Biểu đồ cột Column (0.5đ):** Quét Bảng 3 (`H15:I18`) → **Insert → Column → 2-D Clustered Column**."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "de-4",
      excelFile: "excel_mau/De4.xlsx",
      title: "Đề thi mẫu số 4",
      time: "120 phút (Windows & PP: 30p | Word: 40p | Excel: 40p)",
      topic: "Mức độ ăn vặt giới trẻ / Tiêu dùng trách nhiệm & Chấm công Quý 1",
      pages: [84, 85, 86],
      answerTable: {
        note: "Bảng gợi ý hệ số & đơn giá Phần III Excel – Đề 4 (Số ngày làm việc phụ thuộc ngày máy tính =TODAY() khi bạn mở file)",
        headers: ["Dòng", "Mã NV (B)", "Phòng ban (C)", "Ngày bắt đầu (D)", "Công 1 ngày ($)", "Hệ số thưởng", "Công thức Thành tiền"],
        rows: [
          ["4", "KH125", "Kế hoạch", "18/02/2024", "28.8", "0.05 (loại 1)", "28.8 * Số_ngày * 1.05"],
          ["5", "NS128", "Nhân sự", "11/01/2024", "19.3", "0.05 (loại 1)", "19.3 * Số_ngày * 1.05"],
          ["6", "NS246", "Nhân sự", "10/02/2024", "19.3", "0 (loại 2)", "19.3 * Số_ngày * 1.00"],
          ["7", "DA267", "Dự án", "10/02/2024", "35.2", "0 (loại 2)", "35.2 * Số_ngày * 1.00"],
          ["8", "KH143", "Kế hoạch", "24/01/2024", "28.8", "0.05 (loại 1)", "28.8 * Số_ngày * 1.05"],
          ["9", "DA121", "Dự án", "07/03/2024", "35.2", "0.05 (loại 1)", "35.2 * Số_ngày * 1.05"],
          ["10", "NS221", "Nhân sự", "10/01/2024", "19.3", "0 (loại 2)", "19.3 * Số_ngày * 1.00"],
          ["11", "DA123", "Dự án", "01/03/2024", "35.2", "0.05 (loại 1)", "35.2 * Số_ngày * 1.05"]
        ]
      },
      images: [
        { src: "assets/exams/de4_p1.webp", caption: "Trang 84: Phần I - Windows & PowerPoint" },
        { src: "assets/exams/de4_p2.webp", caption: "Trang 85: Phần II - Microsoft Word" },
        { src: "assets/exams/de4_p3.webp", caption: "Trang 86: Phần III - Microsoft Excel" }
      ],
      sections: [
        {
          part: "Phần I: Windows & PowerPoint (30 phút - 10 điểm)",
          items: [
            {
              title: "Câu 1: Hệ điều hành Windows (4 điểm)",
              steps: [
                "**1.1. Tạo cây thư mục:** `SBD-HoTenThiSinh` → gồm `Chinh tri`, `Kinh te`, `Ton giao`. Trong `Kinh te` tạo `Chi tieu` và `Thu nhap`. Trong `Thu nhap` tạo `Chinh` và `Ngoai gio`.",
                "**1.2. Tìm file `.txt` dưới `5KB`:** Vào ổ `C:`, gõ vào khung tìm kiếm: `*.txt size:<5KB` → copy 1 file tìm được dán vào thư mục `Kinh te`.",
                "**1.3. Chụp màn hình tìm kiếm lưu `Cau1.2.jpg`:** Nhấn `Alt + Print Screen` chụp cửa sổ tìm kiếm → dán vào **Paint** → **Save As → JPEG** vào thư mục `Kinh te` với tên `Cau1.2.jpg`.",
                "**1.4. Tạo Shortcut mở thư mục `Ngoai gio`:** Cách nhanh nhất: Vào `Thu nhap`, nhấn chuột phải lên thư mục `Ngoai gio` chọn **Copy**, sau đó quay ra thư mục `Kinh te`, nhấn chuột phải vào vùng trống chọn **`Paste shortcut`**!"
              ]
            },
            {
              title: "Câu 2: Microsoft PowerPoint (6 điểm)",
              steps: [
                "**2.1. Mẫu Parallax & 2 Slide (4đ):** Chọn Theme **Parallax** (dải xéo xanh - đen bên trái). Điều chỉnh **Design → Slide Size → Standard (4:3)** (hoặc Widescreen theo mẫu). Lưu file vào `SBD-HoTenThiSinh` với tên `SBD.pptx`.\n  • **Slide 1:** Tiêu đề `MỨC ĐỘ THƯỜNG XUYÊN ĂN VẶT CỦA GIỚI TRẺ`, phụ đề `SBD_HỌTÊNTHÍSINH`.\n  • **Slide 2:** Chèn biểu đồ cột (**Clustered Column**) gồm 2 nhóm trục ngang (`NAM`, `NỮ`) và 5 chuỗi dữ liệu (Series): `1-3 lần/tháng`, `1 lần/tuần`, `2-3 lần/tuần`, `4-5 lần/tuần`, `Mỗi ngày` với các số liệu phần trăm như hình; bật **Data Labels**.",
                "**2.2. Slide 1 tự động chuyển qua Slide 2 sau 5 giây (1đ):** Chọn Slide 1 → thẻ **Transitions** → tại nhóm *Timing* bên phải, tích vào ô **`After`** và nhập **`00:05.00`**.",
                "**2.3. Biểu đồ ở Slide 2 có đủ 3 hiệu ứng Xuất hiện, Nhấn mạnh và Biến mất (1đ):** Chọn biểu đồ ở Slide 2 → thẻ **Animations**:\n  1) Chọn 1 hiệu ứng **Entrance** (xanh lá).\n  2) Bấm **`Add Animation`** → chọn 1 hiệu ứng **Emphasis** (vàng).\n  3) Bấm **`Add Animation`** lần nữa → chọn 1 hiệu ứng **Exit** (đỏ).\n  *(Chỉnh **Start: After Previous** trong Animation Pane để 3 hiệu ứng chạy mượt nối tiếp nhau)*."
              ]
            }
          ]
        },
        {
          part: "Phần II: Microsoft Word (40 phút - 10 điểm)",
          items: [
            {
              title: "Trình bày trang A4 Nằm ngang - Tiêu dùng trách nhiệm",
              steps: [
                "**Khổ giấy & Lề:** **Layout → Size: A4**, **Orientation: Landscape (nằm ngang)**, **Margins: Narrow**. Lưu file tên `SBD.docx`.",
                "**Bố cục tổng thể (Mẹo chia bảng 3 cột ẩn viền cực chuẩn):** Đề này trình bày trên trang ngang gồm 3 phần: Khối trái (Khung viền + Cuộn giấy màu vàng), Khối giữa (Dòng chữ **WordArt** `TIÊU DÙNG TRÁCH NHIỆM` xoay dọc), Khối phải (Đoạn văn Drop Cap + Hình ảnh *secondhand clipart* + SmartArt 4 nhánh).",
                "**Chi tiết kỹ thuật ăn điểm:**\n  • **Khối trái trên:** Khung viền đậm (**Outside Borders**), 3 dòng Bullet `➢` kết hợp **Right Tab có dấu chấm `.....`**.\n  • **Khối trái dưới:** Vẽ hình cuộn thư **Insert → Shapes → Horizontal Scroll** (trong nhóm Stars and Banners), tô màu vàng tươi, chuột phải chọn **Add Text** để gõ đoạn văn vào trong cuộn thư.\n  • **Khối giữa:** **Insert → WordArt** kiểu chữ rỗng viền cam (`Outline`), xoay dọc chữ.\n  • **Khối phải trên:** Đoạn văn có chữ **`N`** làm **Drop Cap** rơi 3 dòng, chèn ảnh *secondhand* bên dưới.\n  • **Khối phải dưới:** Chèn **SmartArt** (hoặc vẽ 4 vòng tròn nối với 4 hình chữ nhật màu vàng nhạt, xanh lá, xanh ngọc, xanh dương) trình bày 4 ý lối sống xanh."
              ]
            }
          ]
        },
        {
          part: "Phần III: Microsoft Excel (40 phút - 10 điểm)",
          items: [
            {
              title: "Công thức giải chi tiết Đề 4 (Giả sử Ngày lập bảng tại ô F2, dữ liệu Bảng 1 từ dòng 4 đến 11, Bảng 2 tại $B$14:$E$17)",
              steps: [
                "**Tọa độ chuẩn:** Ô `F2` (cạnh chữ *Ngày lập bảng*) chứa ngày hiện tại; Bảng (1) từ dòng `4` đến `11` (`A4`: TT, `B4`: Mã NV như `KH125`, `C4`: Phòng ban, `D4`: Ngày bắt đầu, `E4`: Số ngày làm việc, `F4`: Thành tiền). Bảng (2) *DS Phòng ban* từ dòng `15` đến `17` (`B15:B17` là Mã PB `DA, KH, NS`; `C15:C17` là Phòng ban; `D15:D17` là Công 1 ngày ($); `E15:E17` là Tổng thành tiền).",
                "**2a) Ngày lập bảng tại ô `F2` (0.5đ):**\n` =TODAY() `",
                "**2b) Phòng ban tại ô `C4` (1.5đ):** Lấy 2 ký tự đầu của Mã NV tra dọc trong Bảng (2):\n` =VLOOKUP(LEFT(B4,2), $B$15:$D$17, 2, 0) `",
                "**2c) Số ngày làm việc tại ô `E4` (1đ):** Ngày hiện tại trừ Ngày bắt đầu (nhớ cố định `$F$2` hoặc dùng `TODAY()` và định dạng cột E kiểu **General / Number** nếu Excel tự nhảy sang kiểu Date!):\n` =$F$2 - D4 `",
                "**2d) Thành tiền tại ô `F4` (2đ):** `= Công 1 ngày * Số ngày làm việc * (1 + hệ số)`. Lưu ý ký tự thứ 3 của `Mã NV` là chuỗi `\"1\"` nên phải để trong ngoặc kép `MID(B4,3,1)=\"1\"`:\n` =VLOOKUP(LEFT(B4,2), $B$15:$D$17, 3, 0) * E4 * (1 + IF(MID(B4,3,1)=\"1\", 0.05, 0)) `",
                "**2e) Tổng thành tiền tại Bảng 2 - ô `E15` (1đ):** Tính tổng cột Thành tiền theo từng Phòng ban bằng **`SUMIF`**:\n` =SUMIF($C$4:$C$11, C15, $F$4:$F$11) `",
                "**Câu 3 – Sắp xếp Bảng 1 (1đ):** Quét `A3:F11` → **Data → Sort**: Level 1 chọn **Phòng ban** (`A to Z`), Add Level chọn **Ngày bắt đầu** (`Oldest to Newest` - từ cũ → mới).",
                "**Câu 4 – Định dạng cột Thành tiền 3 số lẻ và ký hiệu `$` phía sau (1đ):** Quét `F4:F11` (và cả `E15:E17`) → nhấn `Ctrl + 1` → **Custom** → tại ô Type gõ: `#,##0.000\" $\"` (hoặc `0.000\" $\"`) → OK.",
                "**Câu 5 – Biểu đồ cột Column (0.5đ):** Quét chọn cột `Phòng ban` và cột `Tổng thành tiền` tại Bảng (2) *(giữ phím `Ctrl` để quét 2 cột rời nhau `C14:C17` và `E14:E17`!)* → **Insert → Column → 2-D Clustered Column**."
              ]
            }
          ]
        }
      ]
    }
  ],

  excelExercises: [
    { id: 1, title: "Bài 1 & 2: Phép tính cơ bản & AutoFill STT", summary: "Gõ 1, 2 vào 2 ô đầu rồi kéo Fill Handle để điền STT. Thành tiền = `=C2*D2`; Điểm TB = `=(C2+D2)/2` hoặc `=AVERAGE(C2:D2)`." },
    { id: 3, title: "Bài 3 & 4: Địa chỉ tuyệt đối ($) & Hỗn hợp ($A1, A$1)", summary: "Bài 3: Nhân với ô tỷ giá cố định `=A5*$B$2` (nhấn `F4`). Bài 4 (Bảng cửu chương 9×9): Ô đầu tiên gõ `=$A3*B$2` (cố định cột A cho thừa số dọc, cố định dòng 2 cho thừa số ngang) rồi kéo cho cả bảng 81 ô bằng 1 công thức duy nhất!" },
    { id: 5, title: "Bài 5: Cắt chuỗi MSSV (LEFT, MID, RIGHT)", summary: "Với `A2 = 101056MCKK08`: Mã khoa `=MID(A2,8,2)`; Lớp `=RIGHT(A2,3)`; Giới tính `=MID(A2,7,1)`; Năm vào trường `=\"20\"&LEFT(A2,2)` (hoặc `=2000+VALUE(LEFT(A2,2))`); Mã số dự thi `=MID(A2,3,4)`; Mã Lớp `=LEFT(A2,2)&RIGHT(A2,2)`." },
    { id: 6, title: "Bài 6: Hàm IF kết hợp cắt chuỗi số lượng", summary: "Số lượng từ ký tự thứ 3: `SL = VALUE(MID(A2,3,10))`. Tên hàng: `=IF(LEFT(A2,2)=\"BA\",\"Bắp\",\"Ngô\")`. ĐVT: `=IF(B2=\"Bắp\",\"Kg\",\"Bao\")`. Ghi chú: `=IF(VALUE(MID(A2,3,10))>20,\"X\",\"\")`. Thành tiền giảm 10% nếu SL > 20: `=VALUE(MID(A2,3,10))*D2*IF(VALUE(MID(A2,3,10))>20, 0.9, 1)`." },
    { id: 7, title: "Bài 7: IF lồng nhau xếp loại học tập", summary: "ĐTB `=AVERAGE(C2:E2)`. Xếp loại: `=IF(F2>=9,\"Giỏi\",IF(F2>=7,\"Khá\",IF(F2>=5,\"Trung bình\",\"Yếu\")))`. Kết quả: `=IF(F2>=5,\"lên lớp\",\"thi lại\")`." },
    { id: 8, title: "Bài 8: Ghép chuỗi IF + Cộng ngày thi + COUNTIF/SUM", summary: "Tên lớp (`VP2S3`): `=IF(LEFT(A3,3)=\"VP1\",\"WORD\",\"EXCEL\") & \" - \" & IF(MID(A3,4,1)=\"S\",\"Sáng\",\"Chiều\")`. Ngày thi: `=IF(MID(A3,4,1)=\"C\", $E$1+2, $E$1)`. Đếm số GVLT/GVTH cần mời: `=COUNTIF(D3:D10,\"X\")`. Tổng HS: `=SUM(B3:B10)`." },
    { id: 9, title: "Bài 9: Chia lấy nguyên INT và lấy dư MOD", summary: "Số chai `=VALUE(MID(A2,3,10))`. Số thùng (20 chai/thùng): `=INT(VALUE(MID(A2,3,10))/20)`. Số chai lẻ: `=MOD(VALUE(MID(A2,3,10)), 20)`. Khuyến mãi (SL >= 500 giảm 10%): `=IF(VALUE(MID(A2,3,10))>=500, 10%*E2, 0)`. Tổng cộng (loại M giảm 5% đơn giá): `=(VALUE(MID(A2,3,10))*D2*IF(LEFT(A2,1)=\"M\",0.95,1)) - F2`." },
    { id: 10, title: "Bài 10: Tính thời gian cuộc gọi (HOUR, MINUTE)", summary: "Thời gian (phút) từ `B2` đến `C2`: `=(HOUR(C2)-HOUR(B2))*60 + (MINUTE(C2)-MINUTE(B2))` (hoặc `=ROUND((C2-B2)*1440, 0)`). Số cuộc gọi: `=INT(D2/3)` (Custom format: `0\" cuộc\"`). Số phút dư: `=MOD(D2,3)`. Thành tiền (dư > 0 tính thêm 1 cuộc): `=(E2 + IF(F2>0,1,0))*800`. Số khách hàng: `=COUNTA(A2:A11)`." },
    { id: 11, title: "Bài 11: Kết hợp cả VLOOKUP và HLOOKUP", summary: "Tên hàng: `=VLOOKUP(A2,$A$9:$D$12,2,0)`. Đơn giá: `=VLOOKUP(A2,$A$9:$D$12,4,0)`. ĐVT (Bảng 1B ngang): `=HLOOKUP(A2,$B$15:$E$18,3,0)`. Thành tiền (SL > 20 giảm 20%): `=D2*E2*IF(D2>20, 0.8, 1)`." },
    { id: 12, title: "Bài 12: Dò tìm gần đúng (Approximate Match - tham số cuối = 1)", summary: "Khi bảng dò là các **mốc ngày báo giá** hoặc **mốc điểm (0, 5, 7, 9)** đã sắp xếp tăng dần, phải dùng tham số cuối là **`1`** (hoặc `TRUE`): Đơn giá `=VLOOKUP(A2,$D$3:$E$8,2,1)`; Xếp loại `=VLOOKUP(C12,$F$12:$G$15,2,1)`." },
    { id: 13, title: "Bài 13 & 14: VLOOKUP cắt 2 ký tự đầu & Biểu đồ kết hợp (Combo Chart)", summary: "Bài 13: Dò bằng `LEFT(A2,2)` + giảm giá 2 tầng: `=D2*E2*IF(D2>40, 0.7, IF(D2>20, 0.8, 1))`. Bài 14 (2 loại biểu đồ trên 1 biểu đồ): Quét bảng USD & VND → **Insert → Combo Chart** → USD chọn `Clustered Column`, VND chọn `Line` và tích **Secondary Axis** (trục phụ bên phải vì VND hàng chục nghìn còn USD hàng chục!)." }
  ],

  topicExercises: [
    {
      part: "Phần 1: Giải 10 Bài tập Hệ điều hành Windows (Trang 3–5 PDF)",
      items: [
        "**Bài 1 – 4 (Desktop, Màn hình, Hệ thống, Taskbar):** Chuột phải ngoài Desktop → `View → Show desktop icons` (ẩn/hiện icon), `Sort by` (sắp xếp), bỏ tích `Auto arrange icons` để xếp icon thành hình tròn. Mở `Control Panel → Region → Additional settings → Date`: chỉnh Short date `yyyy/MM/dd`, First day of week `Monday`.",
        "**Bài 5 – 7 (Cửa sổ, Recycle Bin, Cây thư mục):** Khôi phục 1 mục trong Recycle Bin: Chuột phải chọn `Restore`; xóa hẳn khỏi thùng rác: chọn `Delete`. Phím tắt tạo thư mục mới cực nhanh khi dựng cây thư mục lớn: **`Ctrl + Shift + N`**.",
        "**Bài 8 – 9 (Tìm kiếm nâng cao & Đổi Icon Shortcut):** Trên ô Search của ổ `C:`: tìm ký tự thứ 2 là `s` gõ `name:~\"?s*\"` (hoặc `?s*.*`); tìm file `.dll` nhỏ hơn 50KB gõ `*.dll size:<50KB`. Tạo Shortcut cho Paint (`mspaint.exe`), WordPad (`wordpad.exe`), Calculator (`calc.exe`); đổi biểu tượng bằng `Chuột phải vào Shortcut → Properties → Change Icon → Browse` tới file `.ico`.",
        "**Bài 10 (Soạn văn bản tiếng Việt trong Notepad):** Khi bấm `File → Save As`, bắt buộc chọn **Encoding: `UTF-8`** trước khi bấm Save để không bị mất dấu tiếng Việt."
      ]
    },
    {
      part: "Phần 2: Giải 13 Bài tập Microsoft Word (Trang 6–14 PDF)",
      items: [
        "**Bài 1 – 3 (Đổi thước sang Inch & Cài Font mặc định):** Vào `File → Options → Advanced → Display → Show measurements in units of: Inches`. Cài font mặc định `Arial 12`: nhấn `Ctrl + D` mở hộp thoại Font → chọn Arial, Size 12 → bấm **`Set As Default`**.",
        "**Bài 4 – 7 (Text Effects, Drop Cap, Chia cột có đường kẻ giữa):** Hiệu ứng chữ `Outline, Shadow, Reflection, Glow` nằm ở nút chữ `A` phát sáng trên thẻ `Home`. Chia cột báo: bôi đen đoạn văn (chừa lại dòng Enter cuối cùng!) → `Layout → Columns → More Columns → Two → tích Line between`. Chữ rơi: `Insert → Drop Cap → Dropped`.",
        "**Bài 8 – 10 (Đơn xác nhận, Mục lục Tab chấm chấm & Bảng phức tạp):** Mở hộp thoại `Paragraph → Tabs`: đặt vị trí dừng Tab, chọn `Right` và `Leader: 2 (....)` → `Set → OK`. Khi đang ở bên trong ô của Table, nhấn **`Ctrl + Tab`** để nhảy Tab chấm chấm! Xoay chữ dọc 90°/270° trong ô bảng bằng `Table Layout → Text Direction`.",
        "**Bài 11 – 13 (Trái tim chen giữa 2 cột, SmartArt & Chart):** Ở Bài 11, chia đoạn văn thành 2 cột trước, sau đó vẽ hình Trái tim (`Insert → Shapes → Heart`) đặt đè vào đường ranh giới giữa 2 cột và chỉnh **`Wrap Text: Tight`** — chữ ở cả 2 cột sẽ tự uốn cong ôm theo hình trái tim! Ở Bài 13 dùng `SmartArt → Cycle → Block Cycle` (vòng đời muỗi) và `Pyramid → Basic Pyramid` (tháp dinh dưỡng)."
      ]
    },
    {
      part: "Phần 4: Giải 4 Bài tập Microsoft PowerPoint (Trang 22–24 PDF)",
      items: [
        "**Bài 1 & 2 (Theme, Footer trừ trang đầu & Hiệu ứng nối tiếp):** Vào `Insert → Header & Footer`: tích `Date and time`, `Slide number`, `Footer` và tích **`Don't show on title slide`** để không chèn vào Slide đầu tiên. Kèm âm thanh khi chuyển trang tại `Transitions → Sound`. Để hiệu ứng các đối tượng tự chạy nối tiếp nhau: mở `Animation Pane` → chọn `Start: After Previous`.",
        "**Bài 3 (Menu Hyperlink tương tác & Hiệu ứng lặp vô hạn):** Tạo liên kết đến Slide khác trong cùng bài: Chuột phải vào nút → `Link (Hyperlink) → Place in This Document → chọn Slide 2, 3, 4`. Để hiệu ứng lặp liên tục cho đến khi qua Slide khác: nhấp đúp vào hiệu ứng trong `Animation Pane` → thẻ `Timing` → mục **`Repeat`** chọn **`Until End of Slide`**.",
        "**Bài 4 (Chèn nhạc tình yêu phát xuyên suốt bài & ẩn biểu tượng loa):** Vào `Insert → Audio → Audio on My PC` → chọn biểu tượng chiếc loa → mở thẻ **`Playback`**: chọn `Start: Play Across Slides` (hoặc bấm `Play in Background`), tích **`Loop until Stopped`** và tích **`Hide During Show`**."
      ]
    }
  ],

  cheatSheets: [
    {
      category: "Hệ điều hành Windows",
      icon: "🪟",
      items: [
        { key: "Cú pháp Search nâng cao", desc: "`*.ico` (đuôi .ico) | `?s*.*` (ký tự thứ 2 là s) | `*.dll size:<50KB` (đuôi .dll nhỏ hơn 50KB) | `*.txt size:<5KB`." },
        { key: "Shift + Delete", desc: "Xóa vĩnh viễn tập tin/thư mục, KHÔNG đưa vào Recycle Bin." },
        { key: "Print Screen vs Alt + PrtScn", desc: "`Print Screen`: chụp toàn màn hình | `Alt + Print Screen`: chỉ chụp hộp thoại/cửa sổ đang mở hiện hành." },
        { key: "Chọn nhiều tập tin", desc: "Giữ `Shift` + Click: chọn liên tục | Giữ `Ctrl` + Click: chọn rời rạc không liền nhau." },
        { key: "Phím tắt hệ thống hay thi", desc: "`F2`: Đổi tên file/thư mục | `Alt + Tab`: Chuyển cửa sổ | `Alt + F4`: Đóng ứng dụng | `Ctrl + X / C / V`: Cắt / Sao chép / Dán." },
        { key: "Lưu tiếng Việt trong Notepad", desc: "Khi Save As trong Notepad, tại ô **Encoding** phải chọn **UTF-8** (không để ANSI) để không bị lỗi dấu chấm hỏi." }
      ]
    },
    {
      category: "Microsoft Word",
      icon: "📝",
      items: [
        { key: "Di chuyển & Chọn nhanh", desc: "`Home` (đầu dòng) | `Ctrl + Home` (đầu tài liệu) | `Ctrl + End` (cuối tài liệu) | Nhấp đúp (chọn 1 từ) | `Ctrl + Click` (chọn 1 câu)." },
        { key: "Ngắt dòng / trang / cột", desc: "`Enter` (kết thúc đoạn) | `Shift + Enter` (xuống dòng cùng đoạn) | `Ctrl + Enter` (ngắt sang trang mới) | `Page Layout → Breaks → Column` (ngắt cột)." },
        { key: "Tab trong bảng (Table)", desc: "`Tab` (qua ô kế) | `Shift + Tab` (lùi ô trước) | **`Ctrl + Tab`** (thực hiện điểm dừng Tab chấm chấm `...` bên trong ô của bảng!)." },
        { key: "Ký hiệu Tab trên thước (Ruler)", desc: "`L` (Left Tab - canh trái) | `⊥` (Center Tab - canh giữa) | `⅃` (Right Tab - canh phải) | `⊥.` (Decimal Tab - canh dấu thập phân)." },
        { key: "Thước đo & Thiết lập", desc: "Bật thước: `View → Ruler`. Đổi đơn vị sang Inch/Cm: `File → Options → Advanced → Display → Show measurements in units of` (*Không hỗ trợ đơn vị Pixel!*)." },
        { key: "Gạch chân đỏ - xanh khi gõ", desc: "Gạch **màu đỏ**: lỗi chính tả (Spelling) | Gạch **màu xanh**: lỗi ngữ pháp (Grammar)." }
      ]
    },
    {
      category: "Microsoft Excel",
      icon: "📊",
      items: [
        { key: "Căn lề mặc định khi nhập", desc: "**Trái**: Chuỗi/ký tự (Text) | **Phải**: Số (Number), Ngày tháng (Date), Thời gian (Time) | **Giữa**: Logic (`TRUE`/`FALSE`) và Lỗi (`#N/A`...)." },
        { key: "Các thông báo lỗi kinh điển", desc: "`#####` (cột quá hẹp) | `#NAME?` (gõ sai tên hàm) | `#VALUE!` (sai kiểu dữ liệu toán hạng, vd `MAX(\"A\",13)`) | `#DIV/0!` (chia cho 0) | `#REF!` (sai vùng tham chiếu) | `#N/A` (không dò thấy giá trị)." },
        { key: "Hàm xử lý chuỗi & chuyển số", desc: "`LEFT(s, n)`, `RIGHT(s, n)`, `MID(s, vt, n)`, `LEN(s)`, `LOWER`, `UPPER`, `PROPER`. Nhớ bọc `VALUE(...)` khi cắt số từ chuỗi để tính toán/so sánh!" },
        { key: "VLOOKUP & HLOOKUP", desc: "`VLOOKUP(giá_trị_dò, bảng_dò_F4, cột_trả_về, cách_dò)`: `0` là dò chính xác (mã hàng, mã NV), `1` là dò gần đúng (bảng mốc điểm, mốc ngày tăng dần)." },
        { key: "ROUND làm tròn tiền nghìn đồng", desc: "`=ROUND(số, -3)` làm tròn đến hàng nghìn (vd lương); `=ROUND(số, 2)` lấy 2 chữ số thập phân." },
        { key: "COUNT vs COUNTA vs COUNTIF", desc: "`COUNT`: chỉ đếm ô chứa **số** | `COUNTA`: đếm mọi ô **không rỗng** (cả chữ và số) | `COUNTIF(vùng, đk)`: đếm có điều kiện | `SUMIF(vùng_đk, đk, vùng_tổng)`." }
      ]
    },
    {
      category: "Microsoft PowerPoint",
      icon: "📽️",
      items: [
        { key: "4 nhóm hiệu ứng Animation", desc: "**Entrance** (Xanh lá - Xuất hiện) | **Emphasis** (Vàng - Nhấn mạnh) | **Exit** (Đỏ - Biến mất) | **Motion Paths** (Đường dẫn - Di chuyển)." },
        { key: "Chức năng KHÔNG có ở PowerPoint", desc: "**Drop Cap** (chữ cái lớn đầu đoạn) và **Wrap Text** (chỉ có trong Word, không có trong PowerPoint!). Ngược lại **Columns** có ở cả hai." },
        { key: "Header & Footer trên Slide", desc: "Slide **KHÔNG có vùng Header** (`Slide Header Area` là đáp án không tồn tại; chỉ có Header khi in Handouts/Notes). `Don't show on title slide` ẩn Footer ở mọi slide mang layout **Title Slide**." },
        { key: "Âm thanh chạy xuyên suốt các Slide", desc: "Chọn biểu tượng loa → thẻ **Playback** → tại mục **Start** chọn **`Play Across Slides`**, tích `Loop until Stopped` và `Hide During Show`." },
        { key: "Chế độ hiển thị (Views)", desc: "`Normal` (thiết kế chính & chuyển cảnh) | `Slide Sorter` (sắp xếp thứ tự các slide dễ dàng) | `Reading View` (tương đương *Browsed by an individual window*) | `Slide Master` (`View → Slide Master`, định dạng chung toàn bài)." },
        { key: "Thông số Timing & Định dạng lưu", desc: "Timing gồm: `Start`, `Delay`, `Duration`, `Repeat` (*không có mục tên `Time`*). PowerPoint lưu được `.pptx`, `.pdf`, `.wmv` nhưng **không hỗ trợ lưu `.txt`**." }
      ]
    }
  ]
};
