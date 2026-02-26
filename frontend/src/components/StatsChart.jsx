import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const StatsChart = ({ categoryStats }) => {
    const labels = Object.keys(categoryStats);
    const dataValues = Object.values(categoryStats);

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Expenses by Category',
                data: dataValues,
                backgroundColor: [
                    'rgba(99, 102, 241, 0.7)',
                    'rgba(239, 68, 68, 0.7)',
                    'rgba(34, 197, 94, 0.7)',
                    'rgba(234, 179, 8, 0.7)',
                    'rgba(168, 85, 247, 0.7)',
                    'rgba(236, 72, 153, 0.7)',
                    'rgba(20, 184, 166, 0.7)',
                    'rgba(249, 115, 22, 0.7)',
                    'rgba(100, 116, 139, 0.7)',
                ],
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#f8fafc',
                    padding: 20,
                    font: {
                        size: 12
                    }
                }
            }
        },
        maintainAspectRatio: false
    };

    return (
        <div className="chart-container" style={{ height: '300px' }}>
            {labels.length > 0 ? (
                <Doughnut data={data} options={options} />
            ) : (
                <p className="text-muted" style={{ textAlign: 'center', paddingTop: '100px' }}>Add expenses to see statistics</p>
            )}
        </div>
    );
};

export default StatsChart;
