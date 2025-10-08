/* eslint-disable react/prop-types */
import "./Visualization.css";

const ShowerIndicator = ({ hasShower }) => {
    if (!hasShower) return null;

    return <div className="shower-indicator"></div>;
};

export default ShowerIndicator;
