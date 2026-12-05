export default function Loading() {
    return (
        <>
            <div className="loading-container">
                <div className="loading-overplay">
                    <img
                        src="/logo_web.webp"
                        width={"100px"}
                        height={"40px"}
                        loading="lazy"
                    />
                    <h3 className="loading m-0">Đang tải trang</h3>
                </div>
            </div>
        </>
    );
}
