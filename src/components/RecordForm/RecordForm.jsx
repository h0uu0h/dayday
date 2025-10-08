/* eslint-disable react/prop-types */
import { useState } from "react";
import "./RecordForm.css";

const RecordForm = ({ onAddRecord }) => {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split("T")[0],
        poopCount: 0,
        shower: false,
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddRecord({
            ...formData,
            poopCount: parseInt(formData.poopCount, 10),
        });

        // 重置表单
        setFormData({
            date: new Date().toISOString().split("T")[0],
            poopCount: 0,
            shower: false,
        });
    };

    return (
        <div className="record-form">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="date">日期:</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="poopCount">拉屎次数:</label>
                    <input
                        type="number"
                        id="poopCount"
                        name="poopCount"
                        min="0"
                        max="10"
                        value={formData.poopCount}
                        onChange={handleInputChange}
                    />
                </div>

                <div className="form-group checkbox-group">
                    <label htmlFor="shower">
                        <input
                            type="checkbox"
                            id="shower"
                            name="shower"
                            checked={formData.shower}
                            onChange={handleInputChange}
                        />
                        今天洗澡了
                    </label>
                </div>

                <button type="submit" className="submit-button">
                    保存记录
                </button>
            </form>
        </div>
    );
};

export default RecordForm;
