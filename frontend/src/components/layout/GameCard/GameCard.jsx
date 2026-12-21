export default function GameCard({ game, navigate }) {
    return (
        <>
            <div className="container">
                <div
                    className="game-card cursor"
                    onClick={() => navigate(`/games/${game.slug}`)}
                >
                    <img
                        className="game-img"
                        src={`/assets/game/game_img/${game.gameImage}`}
                        loading="lazy"
                    />
                    <div className="p-2">
                        <p
                            style={{ fontSize: "14px" }}
                            className="cursor mb-1 game-name fw-bold text-white"
                        >
                            {game.gameName}
                        </p>
                        <div className="btn-game-card">
                            <p className="text-white m-0 fw-bold">
                                CHỌN ĐỂ NẠP
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
