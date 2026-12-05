import GameCard from "./GameCard.jsx";
import "./GameCard.css";

export default function ListGameCard({ listGame, navigate }) {
    return (
        <>
            <div className="container">
                <h3 className="game-list-title text-white">
                    Các game hiện hành
                </h3>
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
            </div>
        </>
    );
}
