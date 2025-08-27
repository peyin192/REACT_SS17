import React, { useState } from 'react';

export default function Ex07() {
  const [city, setCity] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };

  return (
    <div>
      <label htmlFor="city-select">Thành phố:</label>
      <br />
      <select id="city-select" value={city} onChange={handleChange}>
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hà Nam">Hà Nam</option>
        <option value="Ninh Bình">Ninh Bình</option>
        <option value="Thanh Hóa">Thanh Hóa</option>
        <option value="Nghệ An">Nghệ An</option>
      </select>

      {city && <p>Thành phố: {city}</p>}
    </div>
  );
}
