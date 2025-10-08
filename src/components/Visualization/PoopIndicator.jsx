/* eslint-disable react/prop-types */
import "./Visualization.css";

const PoopIndicator = ({ count }) => {
    if (count <= 0) return null;

    return (
        <div className="poop-indicators">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="poop-dot"></div>
            ))}
        </div>
    );
};

export default PoopIndicator;
