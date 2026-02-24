import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { createFilterOptions } from '@mui/material/Autocomplete';
import { useState } from 'react';

export default function CountrySelect() {
  const [value, setValue] = useState<CountryType | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [open, setOpen] = useState(false);

  const filterOptions = createFilterOptions({
    stringify: (option: CountryType) =>
      `${option.label} ${option.phone} ${option.code}`,
  });

  return (
    
    <Autocomplete
      sx={{ 
        width: { xs: '100%', sm: 400 },
        maxWidth: 400,
        '& .MuiAutocomplete-paper': {
          width: '100%', 
        }
      }}
      options={countries}
      filterOptions={filterOptions}

      value={value}
      inputValue={inputValue}
      open={open}

      onOpen={() => {
        if (!value) setOpen(true);
      }}

      onClose={() => setOpen(false)}

      onChange={(_, newValue) => {
        if (!newValue) return;

        setValue(newValue);
        setInputValue(`+${newValue.phone}`);
        setOpen(false);
      }}

      onInputChange={(_, newInputValue, reason) => {
  // Если пользователь нажал крестик
  if (reason === 'clear') {
    setValue(null);
    setInputValue('');
    setOpen(false);
    return;
  }

  if (!value) {
    // до выбора страны — обычный ввод
    setInputValue(newInputValue);
    return;
  }

  const prefix = `+${value.phone}`;

  // ❌ запрещаем стирание кода страны
  if (!newInputValue.startsWith(prefix)) {
    setInputValue(prefix);
    return;
  }

  // ✅ оставляем только цифры после кода
  const rest = newInputValue.slice(prefix.length);
  const digitsOnly = rest.replace(/\D/g, '');

  setInputValue(prefix + digitsOnly);
  setOpen(false);
}}


      getOptionLabel={(option) => `+${option.phone}`}

      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        return (
          <Box key={key} component="li" {...optionProps}>
            <img
              loading="lazy"
              width="20"
              src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
              alt=""
            />
            {option.label} (+{option.phone})
          </Box>
        );
      }}

      renderInput={(params) => (
        <TextField
          {...params}
          label="Номер телефона"
          inputProps={{
            ...params.inputProps,
            autoComplete: 'off',
            inputMode: 'numeric', // 📱 мобильная клавиатура
          }}
          sx={{
            '& fieldset': { borderRadius: '14px' },
          }}
        />
      )}
    />
  );
}

interface CountryType {
  code: string;
  label: string;
  phone: string;
}

const countries: readonly CountryType[] = [
  { code: 'RU', label: 'Russian Federation', phone: '7' },
  { code: 'UA', label: 'Ukraine', phone: '380' },
  { code: 'BY', label: 'Belarus', phone: '375' },
  { code: 'KZ', label: 'Kazakhstan', phone: '7' },
  { code: 'AM', label: 'Armenia', phone: '374' },
  { code: 'AZ', label: 'Azerbaijan', phone: '994' },
  { code: 'GE', label: 'Georgia', phone: '995' },
  { code: 'UZ', label: 'Uzbekistan', phone: '998' },
  { code: 'KG', label: 'Kyrgyzstan', phone: '996' },
  { code: 'TJ', label: 'Tajikistan', phone: '992' },
  { code: 'TM', label: 'Turkmenistan', phone: '993' },
  { code: 'MD', label: 'Moldova', phone: '373' },
  { code: 'AE', label: 'United Arab Emirates', phone: '971' },
];
