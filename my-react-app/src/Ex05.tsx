import React, { useState } from 'react';

export default function Ex05() {
  const [text, setText] = useState('');

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={text || 'Đang nhập tiêu đề'}
        onChange={onChange}
      />
      <p>{text || 'Đang nhập tiêu đề'}</p>
    </div>
  );
}
