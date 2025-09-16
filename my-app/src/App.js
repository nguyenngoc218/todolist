import React, { useState } from 'react';
import Button from './Button'; 

function App() {
  const [selectedColor, setSelectedColor] = useState('white');
  
  // Mảng các đối tượng chứa cả màu và tên của màu
  const colorOptions = [
    { name: 'Đỏ', value: 'red' },
    { name: 'Xanh Lá', value: 'green' },
    { name: 'Xanh Dương', value: 'blue' },
  ];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      {/* Ô hiển thị màu */}
      <div 
        style={{
          width: '150px',
          height: '150px',
          border: '2px solid #333',
          marginBottom: '20px',
          backgroundColor: selectedColor
        }}
      ></div>

      {/* Container chứa các nút bấm */}
      <div style={{ display: 'flex', gap: '20px' }}>
        {colorOptions.map((option) => (
          <Button
            key={option.value}
            label={option.name} 
            onClick={() => setSelectedColor(option.value)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;