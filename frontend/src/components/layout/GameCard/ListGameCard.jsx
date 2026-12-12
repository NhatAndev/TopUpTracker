import GameCard from "./GameCard.jsx";
import "./GameCard.css";

export default function ListGameCard({ listGame, navigate }) {
    return (
        <>
            <div
                style={{
                    background: "rgb(17, 17, 27)",
                    width: "320px",
                    borderRadius: "10px",
                    padding: "8px 12px",
                    margin: "10px 0 10px 0"
                }}
            >
                <h3
                    className="game-list-title"
                    style={{ color: "#fff", margin: 0 }}
                >
                    Các game hiện hành
                </h3>
            </div>
            <div className="game-list-container">
                {listGame &&
                    listGame.map((game) => (
                        <GameCard
                            key={game.gameId}
                            game={game}
                            navigate={navigate}
                        />
                    ))}
            </div>
        </>
    );
}
