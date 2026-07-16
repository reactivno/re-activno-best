import React from 'react';
import { Bitrix24Form } from 'react-bitrix24-form';

interface BitrixFormProps {
  src: string;
  data: string;
}

const BitrixForm: React.FC<BitrixFormProps> = ({ src, data }) => {
  return (
    <Bitrix24Form
      src={src}
      data={data}
    />
  );
};

export default BitrixForm;