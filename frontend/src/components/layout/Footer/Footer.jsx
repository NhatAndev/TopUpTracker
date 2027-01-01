export default function Footer() {
    return (
        <>
            <footer className="mt-4">
                <div className="footer-container">
                    <div className="footer-content p-3">
                        <div className="footer-link text-white ms-2">
                            <h3
                                className="pb-1 pt-2 mb-0"
                                style={{ color: "#5d98df", fontWeight: "bold" }}
                            >
                                LIÊN KẾT
                            </h3>
                            <p className="line"></p>
                            <a
                                className="link"
                                href="https://www.facebook.com/ngchimto"
                                target="_blank"
                            >
                                Link FB chính
                            </a>
                            <br />
                            <a
                                className="link"
                                href="https://www.facebook.com/profile.php?id=61595535009977"
                                target="_blank"
                            >
                                Link FB phụ
                            </a>
                        </div>
                        <div className="footer-introduce text-white me-5 ms-2">
                            <h3
                                className="pb-1 pt-2 mb-0"
                                style={{ color: "#5d98df", fontWeight: "bold" }}
                            >
                                VỀ TOPUPTRACKER
                            </h3>
                            <p className="line"></p>
                            <p className="mb-2">
                                Nền tảng hỗ trợ theo dõi và quản lý lịch sử nạp
                                game một cách rõ ràng, dễ nhìn. Bạn có thể lưu
                                lại toàn bộ các gói nạp đã thực hiện, xem lại
                                từng giao dịch theo thời gian và theo dõi mức
                                chi tiêu của mình thay vì phải lục lại tin nhắn
                                ngân hàng hay nhớ mơ hồ mỗi tháng đã nạp bao
                                nhiêu.
                            </p>
                            <p className="mb-2">
                                Tất cả thông tin được ghi nhận lại để bạn dễ
                                dàng kiểm soát, biết mình đang đầu tư bao nhiêu
                                vào game và tránh việc nạp quá tay mà không hay.
                                Giao diện đơn giản, tập trung vào những thứ cần
                                thiết nhất thay vì làm phức tạp.
                            </p>
                            <p className="mb-0">
                                Đây là dự án cá nhân được mình tự tay xây dựng
                                và phát triển độc lập, không thuộc về bất kỳ
                                công ty hay tổ chức nào. Mục tiêu ban đầu chỉ
                                đơn giản là tạo ra một công cụ thực sự hữu ích
                                cho những ai hay nạp game và muốn nắm rõ tình
                                hình chi tiêu của bản thân hơn một chút.
                            </p>
                        </div>
                    </div>
                    <div className="footer-copyright">
                        © {new Date().getFullYear()} TopUpTracker. All rights
                        reserved.
                    </div>
                </div>
            </footer>
        </>
    );
}
