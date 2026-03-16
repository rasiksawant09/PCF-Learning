import * as React from 'react';
import { Input } from '@fluentui/react-components';

export interface IHelloWorldProps {
  name?: string;
  updateValue?: (value: string) => void;
}

export const HelloWorld = (props: IHelloWorldProps): React.ReactElement => {
  const [value, setValue] = React.useState(props.name ?? "");

  const handleChange = (_event: React.ChangeEvent<HTMLInputElement>, data: { value: string }) => {
    setValue(data.value);
    props.updateValue?.(data.value);
  };

  return (
    <Input
      value={value}
      onChange={handleChange}
    />
  );
}

