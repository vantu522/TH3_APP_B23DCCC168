import { useState } from 'react';
import { StyleSheet, TextInput, View, Text } from 'react-native';

export default function HomeScreen() {
  const [content, setContent] = useState('');

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      
      <Text
        style={{
          fontSize: 20,
          fontWeight: 'bold',
          color: '#3B82F6', // blue-500
        }}
      >
        Nhập nội dung:
      </Text>

      <Text style={{ marginTop: 10 }}>
        Nội dung thay đổi: {content.trim() ? content : 'Chưa có nội dung gì'}
      </Text>

      <TextInput
        placeholder="Nhập nội dung"
        value={content}
        onChangeText={setContent}
        style={{
          borderWidth: 1,
          borderColor: '#D1D5DB', // gray-300
          borderRadius: 6,
          padding: 8,
          marginTop: 16,
          width: '75%',
          height: 40,
        }}
      />
    </View>
  );
}
