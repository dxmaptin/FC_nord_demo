import './MatchCard.css';

const MatchCard = ({ match }) => {
    return (
        <div className="match-card">
            <div className="match-card-image" style={{ backgroundImage: `url(${match.image})` }}>
                <div className="match-category">{match.category}</div>
            </div>
            <div className="match-card-content">
                <div className="match-date-time">
                    <span>{match.date}</span> • <span>{match.time}</span>
                </div>
                <h3 className="match-opponent">vs {match.opponent}</h3>
                <p className="match-venue">{match.venue}</p>
                <div className="match-footer">
                    <span className="match-price">{match.price} DKK</span>
                    <button className="btn-buy">Buy Ticket</button>
                </div>
            </div>
        </div>
    );
};

export default MatchCard;
