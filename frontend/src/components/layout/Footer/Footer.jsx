export default function Footer() {
    return (
        <>
            <footer className="mt-4">
                <div className="footer-container">
                    <div className="footer-content ">
                        <div className="footer-link text-white ms-2">
                            <h3 className="pb-1 pt-2 mb-0" style={{color: "#5d98df", fontWeight: "bold"}}>LIÊN KẾT</h3>
                            <p className="line"></p>
                            <a className="link" href="https://www.facebook.com/ngchimto" target="_blank">
                                Link FB chính
                            </a>
                            <br />
                            <a className="link" href="https://www.facebook.com/profile.php?id=61595535009977" target="_blank">
                                Link FB phụ
                            </a>
                        </div>
                        <div className="footer-introduce text-white me-5 ms-2">
                            <h3 className="pb-1 pt-2 mb-0" style={{color: "#5d98df", fontWeight: "bold"}}>VỀ TOPUPTRACKER</h3>
                            <p className="line"></p>
                            <p className="mb-2">
                                Nền tảng hỗ trợ theo dõi và quản lý lịch sử nạp
                                game. Lưu lại các gói nạp, theo dõi giao dịch và
                                kiểm soát chi tiêu của bạn một cách thuận tiện.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
