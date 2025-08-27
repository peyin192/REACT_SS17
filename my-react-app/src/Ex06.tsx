import React, { useState } from 'react';

export default function Ex06() {
  const [text, setText] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  return (
    <div>
      <textarea
        rows={5}
        cols={50}
        value={text}
        onChange={handleChange}
        placeholder="Nhập nội dung ở đây..."
      />
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}
