import { useState } from 'react';
import { Platform, TextInput, View } from 'react-native';

import { SearchIcon } from '@/src/components/icons';
import { colors } from '@/src/theme';

interface SearchFieldProps {
  placeholder: string;
  value?: string;
  onChangeText?: (value: string) => void;
  className?: string;
}

export function SearchField({
  placeholder,
  value,
  onChangeText,
  className = '',
}: SearchFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={`flex-row items-center gap-2.5 rounded-2xl border bg-card px-4 py-3.5 ${
        focused ? 'border-brand' : 'border-line'
      } ${className}`}
    >
      <SearchIcon size={17} color={focused ? colors.brand : colors.muted} />
      <TextInput
        className="flex-1 p-0 font-sans text-sm text-ink"
        // Android gives inputs their own font padding and top-aligns the value,
        // which pushes the text off the icon's centre line. iOS/web don't.
        style={
          Platform.OS === 'android'
            ? { includeFontPadding: false, textAlignVertical: 'center', height: 20 }
            : undefined
        }
        underlineColorAndroid="transparent"
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        returnKeyType="search"
      />
    </View>
  );
}
