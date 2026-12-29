export default function Loading() {
    return (
        <>
            <div className="loading-container">
                <div className="loading-overplay">
                    <img
                        src="/loading.gif"
                        width={"190px"}
                        height={"200px"}
                        loading="lazy"
                    />
                    <h3 className="loading m-0">Đang tải trang</h3>
                </div>
            </div>
        </>
    );
}
