import GameCard from "./GameCard.jsx";
import "./GameCard.css";

export default function ListGameCard({ listGame, navigate }) {
    return (
        <>
            <div className="game-list-title">
                <h3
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
