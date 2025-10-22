import './ScoreCardOperations.css';
export function ScoreCardOperations(props) {
    console.log("score card operations component", props);
    const {incrementScore} = props;

    return (
    <div className="flex-center">
        <button className="scoreButton" onClick={() => incrementScore(1)}>
            +1
        </button>
        
        <button className="scoreButton" onClick={() => incrementScore(+5)}>
            +5
        </button>
    </div>
    );
}