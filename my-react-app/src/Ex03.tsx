import { useState } from 'react';

interface TextStyle {
  color: string;
}

export default function Ex03() {
  const [style, setStyle] = useState<TextStyle>({ color: 'black' });

  const handleChangeColor = () => {
    setStyle({ color: 'red' });
  };

  return (
    <div>
      <h2 style={style}>Tiêu đề văn bản</h2>
      <button onClick={handleChangeColor}>Thay đổi màu</button>
    </div>
  );
}
