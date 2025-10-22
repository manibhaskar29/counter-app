import './ScoreCard.css';
export function ScoreCard(props) {
    const {score} = props;
    return (
    <div className="scoreboardContainer flex-center">
        <h1 className='score'>{score}</h1>
    </div>
    );
}