import React, { useState } from 'react';

export default function Checkbox() {
  const hobbies = ['Đi chơi', 'Code', 'Bơi lội', 'Nhảy dây'];
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    if (checked) {
      setSelectedHobbies([...selectedHobbies, value]);
    } else {
      setSelectedHobbies(selectedHobbies.filter(item => item !== value));
    }
  };

  return (
    <div>
      <p>Sở thích: {JSON.stringify(selectedHobbies)}</p>
      {hobbies.map((hobby, index) => (
        <div key={index}>
          <input
            type="checkbox"
            id={`hobby-${index}`}
            value={hobby}
            checked={selectedHobbies.includes(hobby)}
            onChange={handleCheckboxChange}
          />
          <label htmlFor={`hobby-${index}`}>{hobby}</label>
        </div>
      ))}
    </div>
  );
}
// có dùng chat 